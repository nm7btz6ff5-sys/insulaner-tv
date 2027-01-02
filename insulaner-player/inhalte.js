/*
  INSULANER WEB-PLAYER – INHALTE
  ==============================
  Nur diese Datei musst du bearbeiten. Die Folien laufen von oben nach unten
  und fangen danach wieder von vorn an. Änderungen erscheinen auf dem Fernseher
  spätestens nach 10 Minuten, ohne dass du dort etwas anfassen musst.

  Folientypen:

  1) Eigenes Bild (z. B. dein Plakat) – Datei in den Ordner "medien" legen:
     { typ: "bild", datei: "medien/weihnachtsbrunch.jpg" },

  2) Video (MP4, am besten 1080p) – läuft einmal komplett, ohne Ton:
     { typ: "video", datei: "medien/silvester.mp4" },

  3) Aktion – Textfolie im Insulaner-Design, ohne Grafikprogramm:
     { typ: "aktion", label: "...", titel: "...", datum: "...", text: "..." },

  4) Mittagstisch – drei Gerichte plus Tagessuppe:
     { typ: "mittagstisch", zeitraum: "...", gerichte: [...], suppe: {...} },

  5) Angebot – Überschrift links, Stichpunkte rechts, rote Box darunter:
     { typ: "angebot", label: "...", titel: "...", text: "...", punkte: ["...", "..."],
       box: { titel: "...", text: "..." }, kontakt: "..." },

  6) Karte – wie Mittagstisch, aber mit eigener Überschrift (z. B. Winteraktion):
     { typ: "karte", label: "...", titel: "...", zeitraum: "...", text: "...", gerichte: [...],
       box: { label: "...", name: "...", text: "..." } },   // zeitraum und box sind optional

  7) QR-Codes – große Codes zum Abscannen:
     { typ: "qr", label: "...", titel: "...", qr: [ { bild: "medien/qr-....svg", name: "...", adresse: "..." } ] },

  Optional bei jeder Folie:
     von: "2026-12-01"   -> erst ab diesem Tag zeigen
     bis: "2026-12-26"   -> nach diesem Tag automatisch ausblenden
     aktiv: false        -> Folie vorübergehend ausschalten
     fest: { tag: "2026-12-07", von: "12:00", bis: "15:00" }
                         -> an diesem Tag läuft in dieser Zeit nur diese Folie (ohne tag: jeden Tag)
                            mit nur: true erscheint die Folie außerhalb des Zeitfensters gar nicht
     website: "<Menü-ID>" -> Special ist mit der Website-Karte verknüpft: wird dort zum selben
                            Datum ein-/ausgeblendet, Gerichte und Preise werden übernommen

  Wichtig: Jede Folie endet mit einem Komma, Texte stehen in "Anführungszeichen".
*/

// Wie lange jede Folie stehen bleibt (in Sekunden). 180 = 3 Minuten.
// Einzelne Folie anders? Bei der Folie z. B. sekunden: 30 eintragen.
// Technisch: wird bei Änderungen am Player erhöht, damit der Fernseher neu lädt
var PLAYER_VERSION = "2026-12-28-2";

var STANDARD_SEKUNDEN = 180;

var INHALTE = [

  {
    typ: "aktion",
    label: "Schön, dass du da bist",
    titel: "Willkommen",
    datum: "Mach es dir gemütlich.",
    text: "Frag gern nach unseren Specials."
  },

  // Feierabend-Aktion Mo–Fr 16–18 Uhr – läuft dauerhaft (kein "bis")
  {
    typ: "karte",
    label: "Mo – Fr · 16:00 – 18:00 Uhr",
    titel: "Feierabend im Wohnzimmer",
    website: "e95edaf4-9d5c-450c-9a4e-74bde3cadcf8",
    text: "Jacke aus, Füße hoch – dein Feierabend fängt hier an.",
    gerichte: [
      { name: "Bier + Frikadelle", beschreibung: "Kölsch, Bitburger 0,3 l oder alkoholfreies Bier · hausgemachte Frikadelle mit Senf", preis: "6,50 €" },
      { name: "Wein + Chips", beschreibung: "Glas Wein 0,2 l – weiß, rot oder rosé · Kartoffelchips mit drei Dips", preis: "11,90 €" }
    ]
  },

  // Winteraktion
  {
    typ: "karte",
    label: "Nur im Winter",
    titel: "Winteraktion",
    website: "298d9ea6-8ee1-4148-a127-7cf31f5ae05f",
    text: "Warm werden im Wohnzimmer.",
    gerichte: [
      { name: "Grünkohleintopf", beschreibung: "Mit knusprigem Ciabatta", preis: "9,90 €" },
      { name: "Glühwein rot", beschreibung: "", preis: "3,90 €" },
      { name: "TH König Zwickel", beschreibung: "Frisch vom Fass · 0,3 l", preis: "3,80 €" }
    ],
    bis: "2027-02-28"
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
    qr: [
      { bild: "medien/qr-instagram.svg", name: "Instagram", adresse: "@insulaneraachen" },
      { bild: "medien/qr-website.svg", name: "Website", adresse: "insulaner-aachen.com" }
    ]
  },

  // Weihnachtsbrunch 26.12.
  {
    typ: "karte",
    label: "2. Weihnachtstag",
    titel: "Weihnachtsbrunch",
    website: "32c012cd-54c0-420a-8d4c-e14e9a3b0935",
    zeitraum: "Sa, 26.12. · 10:00 – 13:00 Uhr",
    text: "Buffet mit feinen kalten & süßen Spezialitäten. Warm: Mini-Schnitzel mit Rahmchampignons, Rosmarin-Drillingen und Wintergemüse – auch vegetarisch. Inklusive Filterkaffee, Tee, Säfte, Wasser & Apfel-Zimt-Punsch.",
    gerichte: [
      { name: "Erwachsene", beschreibung: "ab 13 Jahre", preis: "34,90 €" },
      { name: "Kinder 8–12 Jahre", beschreibung: "", preis: "19,90 €" },
      { name: "Kinder 4–7 Jahre", beschreibung: "", preis: "12,90 €" },
      { name: "Kinder bis 3 Jahre", beschreibung: "", preis: "kostenlos" }
    ],
    box: { label: "Jetzt Tisch reservieren", name: "0241 16025222", text: "oder über insulaner-aachen.com" },
    bis: "2026-12-26",
    fest: { tag: "2026-12-26", von: "00:00", bis: "13:00" }
  },

  // Silvestermenü 31.12. – Preise
  {
    typ: "karte",
    label: "Genussvoll ins neue Jahr",
    titel: "Silvestermenü",
    website: "549fb0ea-b244-47c9-b6ee-c934a1dfa1fd",   // Website: nur ein-/ausblenden, Inhalt dort ist ausführlicher
    websiteNurAnzeigen: true,
    zeitraum: "Do, 31.12. · ab 17:00 Uhr",
    text: "4 Gänge, Hauptgang und Dessert nach Wahl. Inklusive 1 Glas Sekt oder alkoholfreie Alternative.",
    gerichte: [
      { name: "4-Gänge-Menü", beschreibung: "pro Person", preis: "64,90 €" },
      { name: "Weinbegleitung", beschreibung: "passende Weine · p. P.", preis: "19,90 €" },
      { name: "Alkoholfreie Begleitung", beschreibung: "kreative Drinks · p. P.", preis: "14,90 €" }
    ],
    box: { label: "Reservierung erforderlich", name: "0241 16025222", text: "oder über insulaner-aachen.com" },
    bis: "2026-12-31",
    fest: { tag: "2026-12-26" }   // am 26.12. ganztägig
  },

  // Silvestermenü 31.12. – die Gänge
  {
    typ: "karte",
    label: "Silvester · 31.12.",
    titel: "Das Menü",
    website: "549fb0ea-b244-47c9-b6ee-c934a1dfa1fd",   // Website: nur ein-/ausblenden, Inhalt dort ist ausführlicher
    websiteNurAnzeigen: true,
    text: "Vegane und vegetarische Gerichte sind markiert. Bitte sag uns vorab Bescheid bei Allergien.",
    gerichte: [
      { name: "Winterlicher Insulaner-Salat", beschreibung: "Vorspeise · geschmorte Champignons, Apfel, geröstete Nüsse, Balsamico-Feigen-Vinaigrette · vegan", preis: "" },
      { name: "Kartoffel-Pastinaken-Cremesuppe", beschreibung: "Suppe · Kräuteröl, Lauchzwiebeln, Ciabatta-Croûtons · vegan", preis: "" },
      { name: "Hauptgang nach Wahl", beschreibung: "Omas Rheinischer Sauerbraten · Gebratene Hähnchenbrust · Mediterranes Kartoffelgratin (vegetarisch) · Knuspriges veganes Schnitzel", preis: "" },
      { name: "Dessert nach Wahl", beschreibung: "Kleiner Kaiserschmarrn mit Apfelkompott & Vanilleeis · Veganes Schokoladenmousse mit Sauerkirschragout", preis: "" }
    ],
    bis: "2026-12-31",
    fest: { tag: "2026-12-26" }   // am 26.12. ganztägig
  },

  // Öffnungszeiten an den Feiertagen
  {
    typ: "karte",
    label: "Öffnungszeiten",
    titel: "Feiertage",
    text: "Wir wünschen dir schöne Feiertage!",
    gerichte: [
      { name: "Heiligabend", beschreibung: "Do, 24.12.", preis: "Geschlossen" },
      { name: "1. Weihnachtstag", beschreibung: "Fr, 25.12.", preis: "Geschlossen" },
      { name: "2. Weihnachtstag", beschreibung: "Sa, 26.12.", preis: "ab 10:00 Uhr" },
      { name: "Silvester", beschreibung: "Do, 31.12.", preis: "ab 16:00 Uhr" },
      { name: "Neujahr", beschreibung: "Fr, 01.01.", preis: "Geschlossen" }
    ],
    bis: "2027-01-01"
  },

  // Mittagstisch – jede Woche Gerichte, Zeitraum und "bis" anpassen
  {
    typ: "mittagstisch",
    zeitraum: "30.11. – 04.12.",
    zeiten: "Mo – Fr · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Spaghetti Carbonara", beschreibung: "", preis: "9,90 €" },
      { name: "Grilled Veggie Baguette", beschreibung: "", preis: "8,90 €" },
      { name: "Mittagsschnitzel", beschreibung: "Mit Pommes, Salat und Sauce Hollandaise", preis: "10,90 €" }
    ],
    suppe: { name: "Möhrencremesuppe", beschreibung: "Mit knusprigem Ciabatta", preis: "5,90 €" },
    bis: "2026-12-04"
  },

  // Mittagstisch 07.12. – 11.12. (erscheint ab Samstag, 05.12.)
  {
    typ: "mittagstisch",
    zeitraum: "07.12. – 11.12.",
    zeiten: "Mo – Fr · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Französisches Marktbrot", beschreibung: "Mit Salat und Dressing nach Wahl", preis: "8,90 €" },
      { name: "Hähnchencurry", beschreibung: "Mit Basmatireis", preis: "9,90 €" },
      { name: "Speckrahmschnitzel", beschreibung: "Mit Pommes und kleinem Salat", preis: "10,90 €" }
    ],
    suppe: { name: "Maronensuppe", beschreibung: "Mit knusprigem Ciabatta", preis: "5,90 €" },
    von: "2026-12-05",
    bis: "2026-12-11",
    fest: { tag: "2026-12-07", von: "12:00", bis: "15:00" }
  },

  // Mittagstisch 14.12. – 18.12. (erscheint ab Samstag, 12.12.)
  {
    typ: "mittagstisch",
    zeitraum: "14.12. – 18.12.",
    zeiten: "Mo – Fr · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Brathering", beschreibung: "Kalt serviert, mit Bratkartoffeln und Salat", preis: "10,90 €" },
      { name: "Vegetarische Reispfanne", beschreibung: "", preis: "8,90 €" },
      { name: "Paprikarahmschnitzel", beschreibung: "Mit Pommes und kleinem Salat", preis: "10,90 €" }
    ],
    suppe: { name: "Zucchinicremesuppe", beschreibung: "Mit knusprigem Ciabatta", preis: "5,90 €" },
    von: "2026-12-12",
    bis: "2026-12-18"
  },

  // Mittagstisch 21.12. – 23.12. (nur Mo – Mi, erscheint ab Samstag, 19.12.)
  {
    typ: "mittagstisch",
    zeitraum: "21.12. – 23.12.",
    zeiten: "Mo – Mi · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Brathering", beschreibung: "Kalt serviert, mit Bratkartoffeln und Salat", preis: "10,90 €" },
      { name: "Vegetarische Reispfanne", beschreibung: "", preis: "8,90 €" },
      { name: "Paprikarahmschnitzel", beschreibung: "Mit Pommes und kleinem Salat", preis: "10,90 €" }
    ],
    suppe: { name: "Zucchinicremesuppe", beschreibung: "Mit knusprigem Ciabatta", preis: "5,90 €" },
    von: "2026-12-19",
    bis: "2026-12-23"
  },

  // Mittagstisch 28.12. – 30.12. (nur Mo – Mi)
  {
    typ: "mittagstisch",
    zeitraum: "28.12. – 30.12.",
    zeiten: "Mo – Mi · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Thunfisch-Wrap", beschreibung: "Mit Pommes und Sauerrahm", preis: "9,90 €" },
      { name: "Knödelteller", beschreibung: "Semmelknödel in Champignonrahmsoße, dazu ein kleiner Salat", preis: "9,90 €" },
      { name: "Champignonrahmschnitzel", beschreibung: "Mit Pommes und kleinem Salat", preis: "10,90 €" }
    ],
    suppe: { name: "Selleriecremesuppe", beschreibung: "Mit knusprigem Ciabatta", preis: "5,90 €" },
    von: "2026-12-28",
    bis: "2026-12-30"
  },

  // Mittagstisch 04.01. – 08.01. (erscheint ab Samstag, 02.01.)
  {
    typ: "mittagstisch",
    zeitraum: "04.01. – 08.01.",
    zeiten: "Mo – Fr · 12:00 – 15:00 Uhr",
    gerichte: [
      { name: "Tomate-Mozzarella-Baguette", beschreibung: "Mit Salat und Dressing nach Wahl", preis: "8,90 €" },
      { name: "Spaghetti aglio e olio", beschreibung: "", preis: "8,90 €" },
      { name: "Paprikarahmschnitzel", beschreibung: "Mit Pommes und kleinem Salat", preis: "10,90 €" }
    ],
    suppe: { name: "Kartoffel-Pastinaken-Suppe", beschreibung: "Mit knusprigem Ciabatta", preis: "6,40 €" },
    von: "2027-01-02",
    bis: "2027-01-08"
  },

  // Hochzeit Katja & Daniel – heute 11:30–17:00 Uhr nur diese Folie
  {
    typ: "bild",
    datei: "medien/hochzeit-katja-daniel.png",
    von: "2026-12-18",
    bis: "2026-12-18",
    fest: { tag: "2026-12-18", von: "11:30", bis: "17:00", nur: true }
  },

  // Guten Rutsch 2027 – läuft allein: 31.12. ganztägig und 01.01. bis 10:00 Uhr, danach normaler Ablauf
  {
    typ: "bild",
    datei: "medien/guten-rutsch-2027.png",
    von: "2026-12-31",
    bis: "2026-12-31",
    fest: { tag: "2026-12-31", nur: true }
  },
  {
    typ: "bild",
    datei: "medien/guten-rutsch-2027.png",
    von: "2027-01-01",
    bis: "2027-01-01",
    fest: { tag: "2027-01-01", von: "00:00", bis: "10:00", nur: true }
  },

  // Werbung auf unserem Fernseher – für andere Unternehmen
  {
    typ: "angebot",
    label: "Hier ist Platz für",
    titel: "Deine Werbung",
    text: "Zeig dein Geschäft oder deine Veranstaltung auf unserem Bildschirm – mitten im Frankenberger Viertel.",
    punkte: ["Lokale Geschäfte", "Dienstleister", "Veranstaltungen", "Vereine"],
    box: { titel: "Melde dich bei uns", text: "Sprich uns direkt an oder schreib uns über Instagram oder die Website. Wir finden gemeinsam das passende Format." },
    qr: [
      { bild: "medien/qr-instagram.svg", name: "Instagram", adresse: "@insulaneraachen" },
      { bild: "medien/qr-website.svg", name: "Website", adresse: "insulaner-aachen.com" }
    ]
  },

  // QR-Codes Instagram & Website
  {
    typ: "qr",
    label: "Bleib in Kontakt",
    titel: "Folg uns",
    qr: [
      { bild: "medien/qr-instagram.svg", name: "Instagram", adresse: "@insulaneraachen" },
      { bild: "medien/qr-website.svg", name: "Website", adresse: "insulaner-aachen.com" }
    ]
  },

  // Beispiel Plakat – Datei in "medien" legen, dann aktiv: false löschen
  { typ: "bild", datei: "medien/weihnachtsbrunch.jpg", aktiv: false },

  // Beispiel Video
  { typ: "video", datei: "medien/silvester.mp4", aktiv: false }

];
