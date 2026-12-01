/*
  INSULANER WEB-PLAYER – INHALTE
  ==============================
  Nur diese Datei musst du bearbeiten. Die Folien laufen von oben nach unten
  und fangen danach wieder von vorn an. Änderungen erscheinen auf dem Fernseher
  spätestens nach 10 Minuten, ohne dass du dort etwas anfassen musst.

  Folientypen:

  1) Eigenes Bild (z. B. dein Plakat) – Datei in den Ordner "medien" legen:
     { typ: "bild", datei: "medien/weihnachtsbrunch.jpg", sekunden: 12 },

  2) Video (MP4, am besten 1080p) – läuft einmal komplett, ohne Ton:
     { typ: "video", datei: "medien/silvester.mp4" },

  3) Aktion – Textfolie im Insulaner-Design, ohne Grafikprogramm:
     { typ: "aktion", label: "...", titel: "...", datum: "...", text: "...", sekunden: 12 },

  4) Mittagstisch – drei Gerichte plus Tagessuppe:
     { typ: "mittagstisch", zeitraum: "...", gerichte: [...], suppe: {...}, sekunden: 15 },

  5) Angebot – Überschrift links, Stichpunkte rechts, rote Box darunter:
     { typ: "angebot", label: "...", titel: "...", text: "...", punkte: ["...", "..."],
       box: { titel: "...", text: "..." }, kontakt: "...", sekunden: 15 },

  Optional bei jeder Folie:
     von: "2026-12-01"   -> erst ab diesem Tag zeigen
     bis: "2026-12-26"   -> nach diesem Tag automatisch ausblenden
     aktiv: false        -> Folie vorübergehend ausschalten

  Wichtig: Jede Folie endet mit einem Komma, Texte stehen in "Anführungszeichen".
*/

var INHALTE = [

  {
    typ: "aktion",
    label: "2. Weihnachtstag",
    titel: "Weihnachtsbrunch",
    datum: "Sa, 26.12. · 10:00 – 13:00 Uhr",
    text: "Ausschlafen, rüberkommen, zusammen frühstücken.",
    bis: "2026-12-26",
    sekunden: 12
  },

  {
    typ: "aktion",
    label: "Silvester",
    titel: "Silvestermenü",
    datum: "Do, 31.12. · ab 17:00 Uhr",
    text: "Vier Gänge, auf Wunsch mit passender Getränkebegleitung.",
    bis: "2026-12-31",
    sekunden: 12
  },

  // Feiern & Veranstaltungen – läuft dauerhaft (kein "bis")
  // Tipp: bei kontakt deine Telefonnummer oder Mail ergänzen, z. B. "Anfragen: 0241 123456 · feiern@insulaner.de"
  {
    typ: "angebot",
    label: "Jetzt buchbar",
    titel: "Feiern im Insulaner",
    text: "Dein Anlass, unser Wohnzimmer. Wir kümmern uns um Essen, Getränke und alles drumherum.",
    punkte: ["Firmenfeiern", "Geburtstage", "Hochzeiten", "Geschlossene Gesellschaften", "Veranstaltungen"],
    box: { titel: "Ganz oder teilweise", text: "Buch den ganzen Insulaner oder einen Teil davon – ganz wie es zu deiner Feier passt." },
    kontakt: "Sprich uns einfach an – wir planen deine Feier mit dir.",
    sekunden: 15
  },

  // Beispiel Plakat – Datei in "medien" legen, dann aktiv: false löschen
  { typ: "bild", datei: "medien/weihnachtsbrunch.jpg", sekunden: 12, aktiv: false },

  // Beispiel Video
  { typ: "video", datei: "medien/silvester.mp4", aktiv: false },

  // Beispiel Mittagstisch – Gerichte eintragen, dann aktiv: false löschen
  {
    typ: "mittagstisch",
    zeitraum: "07.12. – 11.12.",
    zeiten: "Mo – Fr · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Gericht 1", beschreibung: "Kurze Beschreibung mit Beilagen", preis: "9,90 €" },
      { name: "Gericht 2", beschreibung: "Kurze Beschreibung mit Beilagen", preis: "9,90 €" },
      { name: "Gericht 3", beschreibung: "Kurze Beschreibung mit Beilagen", preis: "9,90 €" }
    ],
    suppe: { name: "Tagessuppe", beschreibung: "Wechselt täglich", preis: "5,50 €" },
    sekunden: 15,
    aktiv: false
  },

  {
    typ: "aktion",
    label: "Schön, dass du da bist",
    titel: "Willkommen",
    datum: "Mach es dir gemütlich.",
    text: "Frag gern nach unseren Specials.",
    sekunden: 8
  }

];
