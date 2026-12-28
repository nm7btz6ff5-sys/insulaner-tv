// Insulaner: Website (Wix-Speisekarten) mit den TV-Folien abgleichen.
// Quelle: insulaner-player/inhalte.js
//
// 1) Mittagstisch: die Mittagstisch-Folie, die heute gilt → Wix-Karte "Mittagstisch"
//    (Zeitraum, Gerichte, Tagessuppe).
// 2) Specials: jede Folie mit  website: "<Menü-ID>"  →
//    - die Wix-Karte wird ein-/ausgeblendet wie die Folie (von / bis / aktiv),
//    - Gerichte und Preise werden übernommen (nicht bei  websiteNurAnzeigen: true).
//
// Läuft per GitHub Actions (.github/workflows/website-mittagstisch.yml).
// Umgebungsvariablen:
//   WIX_API_KEY   Wix-API-Schlüssel (GitHub-Secret, niemals hier eintragen)
//   WIX_SITE_ID   ID der Wix-Website
//   PROBELAUF     "true" = nur anzeigen, nichts ändern
//   HEUTE         optional JJJJ-MM-TT, sonst heutiges Datum in Berlin

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MITTAG_MENU = "aa5340e7-4fbc-4e3a-8a01-68604952b247";
const MITTAG_SEKTION_GERICHTE = "5e52ceed-1a1f-4a10-8e00-05f3b7aad0a7";
const MITTAG_SEKTION_SUPPE = "6e010dc4-34ad-44ce-a412-a9226b1585a2";
const BASE = "https://www.wixapis.com/restaurants";

const KEY = (process.env.WIX_API_KEY || "").trim();
const SITE = process.env.WIX_SITE_ID;
const PROBELAUF = process.env.PROBELAUF === "true";
const HEUTE = process.env.HEUTE || new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

if (!KEY || !SITE) {
  console.error("WIX_API_KEY oder WIX_SITE_ID fehlt.");
  process.exit(1);
}

// ---------- TV-Folien ----------
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(ROOT, "insulaner-player", "inhalte.js"), "utf8");
const INHALTE = new Function(src + "; return INHALTE;")();
const giltHeute = (f) => f.aktiv !== false && (!f.von || f.von <= HEUTE) && (!f.bis || f.bis >= HEUTE);

// "6,50 €" → "6.50"; "kostenlos" → Preis 0, Text wandert in die Beschreibung
function eintrag(g) {
  const roh = String(g.preis || "").trim();
  const zahl = roh.replace(/[^\d,.]/g, "").replace(",", ".");
  if (zahl) return { name: g.name, beschreibung: g.beschreibung || "", preis: zahl };
  return { name: g.name, beschreibung: g.beschreibung || roh, preis: "0" };
}

// ---------- Wix ----------
async function wix(method, url, body) {
  const res = await fetch(BASE + url, {
    method,
    headers: { Authorization: KEY, "wix-site-id": SITE, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status}: ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : {};
}

let aenderungen = 0;
const notiere = (s) => { aenderungen++; console.log("  " + (PROBELAUF ? "[Probelauf] " : "") + s); };

// Gerichte einer Sektion an die Soll-Liste angleichen (Reihenfolge = Position)
async function sektionAbgleichen(sektionId, soll) {
  const { section } = await wix("GET", `/menus-section/v1/sections/${sektionId}`);
  const ids = section.itemIds || [];
  let items = [];
  if (ids.length) {
    const q = ids.map((id) => "itemIds=" + id).join("&");
    const { items: liste = [] } = await wix("GET", `/menus-item/v1/items?${q}`);
    const byId = Object.fromEntries(liste.map((x) => [x.id, x]));
    items = ids.map((id) => byId[id]).filter(Boolean);
  }
  const neueIds = ids.slice();
  for (let i = 0; i < Math.max(soll.length, items.length); i++) {
    const s = soll[i];
    const it = items[i];
    if (s && it) {
      const a = {};
      if (it.name !== s.name) a.name = s.name;
      if ((it.description || "") !== s.beschreibung) a.description = s.beschreibung;
      if ((it.priceInfo ? Number(it.priceInfo.price) : null) !== Number(s.preis)) a.priceInfo = { price: s.preis };
      if (it.visible === false) a.visible = true;
      if (Object.keys(a).length) {
        notiere(`${it.name} ${it.priceInfo?.price ?? ""} → ${s.name} ${s.preis}${a.description !== undefined ? ` („${s.beschreibung}“)` : ""}`);
        if (!PROBELAUF) await wix("PATCH", `/menus-item/v1/items/${it.id}`, { item: { id: it.id, revision: it.revision, priceInfo: { price: s.preis }, ...a } }); // Wix verlangt den Preis bei jeder Änderung
      }
    } else if (s && !it) {
      notiere(`Neues Gericht: ${s.name} ${s.preis}`);
      if (!PROBELAUF) {
        const { item } = await wix("POST", `/menus-item/v1/items`, { item: { name: s.name, description: s.beschreibung, priceInfo: { price: s.preis }, visible: true, modifierGroups: [] } });
        neueIds.push(item.id);
      }
    } else if (!s && it && it.visible !== false) {
      notiere(`Ausblenden: ${it.name}`);
      if (!PROBELAUF) await wix("PATCH", `/menus-item/v1/items/${it.id}`, { item: { id: it.id, revision: it.revision, ...(it.priceInfo ? { priceInfo: { price: it.priceInfo.price } } : {}), visible: false } });
    }
  }
  // Abschnitt ohne Gerichte (z. B. Woche ohne Tagessuppe) samt Überschrift ausblenden, sonst einblenden
  const sichtbar = soll.length > 0;
  const s = {};
  if (neueIds.length !== ids.length) s.itemIds = neueIds;
  if ((section.visible !== false) !== sichtbar) {
    notiere(`Abschnitt „${section.name}“ ${sichtbar ? "einblenden" : "ausblenden"}`);
    s.visible = sichtbar;
  }
  if (!PROBELAUF && Object.keys(s).length) {
    await wix("PATCH", `/menus-section/v1/sections/${section.id}`, { section: { id: section.id, revision: section.revision, ...s } });
  }
}

// ---------- 1) Mittagstisch ----------
async function mittagstisch() {
  const folie = INHALTE.filter((f) => f.typ === "mittagstisch" && giltHeute(f)).pop();
  if (!folie) {
    console.log("Mittagstisch: keine gültige Folie für heute – Website bleibt unverändert.");
    return;
  }
  const beschreibung = `${folie.zeitraum} · ${folie.zeiten || "Mo – Fr · 12:00 – 15:00 Uhr"}`;
  console.log(`Mittagstisch: ${beschreibung}`);
  const { menu } = await wix("GET", `/menus-menu/v1/menus/${MITTAG_MENU}`);
  if (menu.description !== beschreibung) {
    notiere(`Zeitraum: „${menu.description}“ → „${beschreibung}“`);
    if (!PROBELAUF) await wix("PATCH", `/menus-menu/v1/menus/${menu.id}`, { menu: { id: menu.id, revision: menu.revision, description: beschreibung } });
  }
  await sektionAbgleichen(MITTAG_SEKTION_GERICHTE, (folie.gerichte || []).map(eintrag));
  await sektionAbgleichen(MITTAG_SEKTION_SUPPE, folie.suppe ? [eintrag(folie.suppe)] : []);
}

// ---------- 2) Specials ----------
async function specials() {
  const gruppen = new Map();
  for (const f of INHALTE) {
    if (!f.website) continue;
    if (!gruppen.has(f.website)) gruppen.set(f.website, []);
    gruppen.get(f.website).push(f);
  }
  for (const [menuId, folien] of gruppen) {
    const sichtbar = folien.some(giltHeute);
    const { menu } = await wix("GET", `/menus-menu/v1/menus/${menuId}`);
    console.log(`Special „${menu.name}“: soll ${sichtbar ? "sichtbar" : "ausgeblendet"} sein`);
    if (menu.visible !== sichtbar) {
      notiere(`„${menu.name}“ ${sichtbar ? "einblenden" : "ausblenden"}`);
      if (!PROBELAUF) await wix("PATCH", `/menus-menu/v1/menus/${menu.id}`, { menu: { id: menu.id, revision: menu.revision, visible: sichtbar } });
    }
    const inhalt = folien.find((f) => !f.websiteNurAnzeigen && Array.isArray(f.gerichte));
    if (inhalt && (menu.sectionIds || []).length) {
      await sektionAbgleichen(menu.sectionIds[0], inhalt.gerichte.map(eintrag));
    }
  }
}

async function main() {
  console.log(`Heute: ${HEUTE}${PROBELAUF ? " · PROBELAUF (es wird nichts geändert)" : ""}`);
  let fehler = 0;
  for (const [name, schritt] of [["Mittagstisch", mittagstisch], ["Specials", specials]]) {
    try {
      await schritt();
    } catch (e) {
      fehler++;
      console.error(`Fehler bei ${name}: ${e.message}`);
    }
  }
  console.log(aenderungen ? `${aenderungen} Änderung(en) ${PROBELAUF ? "würden gemacht" : "gemacht"}.` : "Website ist schon aktuell.");
  if (fehler) process.exit(1);
}

main();
