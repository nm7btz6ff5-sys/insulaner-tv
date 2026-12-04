// Insulaner: Mittagstisch auf der Website (Wix) mit der TV-Folie abgleichen.
// Quelle: insulaner-player/inhalte.js (die Mittagstisch-Folie, die heute gilt).
// Läuft per GitHub Actions (.github/workflows/website-mittagstisch.yml).
//
// Umgebungsvariablen:
//   WIX_API_KEY   Wix-API-Schlüssel (GitHub-Secret, niemals hier eintragen)
//   WIX_SITE_ID   ID der Wix-Website
//   PROBELAUF     "true" = nur anzeigen, nichts ändern
//   HEUTE         optional JJJJ-MM-TT, sonst heutiges Datum in Berlin

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MENU_ID = "aa5340e7-4fbc-4e3a-8a01-68604952b247";
const SEKTION_GERICHTE = "5e52ceed-1a1f-4a10-8e00-05f3b7aad0a7";
const SEKTION_SUPPE = "6e010dc4-34ad-44ce-a412-a9226b1585a2";
const BASE = "https://www.wixapis.com/restaurants";

const KEY = (process.env.WIX_API_KEY || "").trim();
// Nur Form prüfen, den Schlüssel nie ausgeben
console.log(`Schlüssel: ${KEY.length} Zeichen, Form ${KEY.startsWith("IST.") ? "API-Schlüssel (IST.)" : "unbekannt"}`);
const SITE = process.env.WIX_SITE_ID;
const PROBELAUF = process.env.PROBELAUF === "true";
const HEUTE = process.env.HEUTE || new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

if (!KEY || !SITE) {
  console.error("WIX_API_KEY oder WIX_SITE_ID fehlt.");
  process.exit(1);
}

// ---------- Mittagstisch aus den TV-Folien ----------
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(path.join(ROOT, "insulaner-player", "inhalte.js"), "utf8");
const INHALTE = new Function(src + "; return INHALTE;")();
const gilt = (f) => f.typ === "mittagstisch" && f.aktiv !== false && (!f.von || f.von <= HEUTE) && (!f.bis || f.bis >= HEUTE);
const folie = INHALTE.filter(gilt).pop();
if (!folie) {
  console.log(`Kein gültiger Mittagstisch in den TV-Folien für ${HEUTE}. Website bleibt unverändert.`);
  process.exit(0);
}
const preis = (p) => String(p || "").replace(/[^\d,.]/g, "").replace(",", ".");
const eintrag = (g) => ({ name: g.name, beschreibung: g.beschreibung || "", preis: preis(g.preis) });
const SOLL = {
  beschreibung: `${folie.zeitraum} · ${folie.zeiten || "Mo – Fr · 12:00 – 15:00 Uhr"}`,
  gerichte: (folie.gerichte || []).map(eintrag),
  suppe: folie.suppe ? [eintrag(folie.suppe)] : [],
};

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

const log = [];
const notiere = (s) => { log.push(s); console.log((PROBELAUF ? "[Probelauf] " : "") + s); };

async function main() {
  console.log(`Heute: ${HEUTE} · Soll: ${SOLL.beschreibung}`);

  const { menu } = await wix("GET", `/menus-menu/v1/menus/${MENU_ID}`);
  if (menu.description !== SOLL.beschreibung) {
    notiere(`Zeitraum: "${menu.description}" → "${SOLL.beschreibung}"`);
    if (!PROBELAUF) await wix("PATCH", `/menus-menu/v1/menus/${menu.id}`, { menu: { id: menu.id, revision: menu.revision, description: SOLL.beschreibung } });
  }

  for (const [sektionId, soll] of [[SEKTION_GERICHTE, SOLL.gerichte], [SEKTION_SUPPE, SOLL.suppe]]) {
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
          notiere(`${it.name} ${it.priceInfo?.price ?? ""} → ${s.name} ${s.preis}`);
          if (!PROBELAUF) await wix("PATCH", `/menus-item/v1/items/${it.id}`, { item: { id: it.id, revision: it.revision, ...a } });
        }
      } else if (s && !it) {
        notiere(`Neues Gericht: ${s.name} ${s.preis}`);
        if (!PROBELAUF) {
          const { item } = await wix("POST", `/menus-item/v1/items`, { item: { name: s.name, description: s.beschreibung, priceInfo: { price: s.preis }, visible: true } });
          neueIds.push(item.id);
        }
      } else if (!s && it && it.visible !== false) {
        notiere(`Ausblenden: ${it.name}`);
        if (!PROBELAUF) await wix("PATCH", `/menus-item/v1/items/${it.id}`, { item: { id: it.id, revision: it.revision, visible: false } });
      }
    }
    if (!PROBELAUF && neueIds.length !== ids.length) {
      await wix("PATCH", `/menus-section/v1/sections/${section.id}`, { section: { id: section.id, revision: section.revision, itemIds: neueIds } });
    }
  }

  console.log(log.length ? `${log.length} Änderung(en) ${PROBELAUF ? "würden gemacht" : "gemacht"}.` : "Website-Mittagstisch ist schon aktuell.");
}

main().catch((e) => {
  console.error("Fehler:", e.message);
  process.exit(1);
});
