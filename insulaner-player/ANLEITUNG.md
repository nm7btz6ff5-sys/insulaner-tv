# Insulaner Web-Player – so kommt er auf den Fernseher

## 1. Einmalig online stellen (GitHub Pages, kostenlos)
1. Auf github.com einloggen → oben rechts „+“ → „New repository“.
2. Name: `insulaner-tv`, „Public“ auswählen → „Create repository“.
3. „uploading an existing file“ anklicken und den kompletten Inhalt dieses Ordners
   hineinziehen (index.html, inhalte.js, logo.png, Ordner fonts und medien) → „Commit changes“.
4. Im Repository: Settings → Pages → Source „Deploy from a branch“, Branch „main“, Ordner „/ (root)“ → Save.
5. Nach 1–2 Minuten läuft der Player unter: https://DEIN-GITHUB-NAME.github.io/insulaner-tv/
   (Die genaue Adresse steht danach oben auf der Pages-Seite.)

## 2. Am Fernseher
1. Im VIDAA-Menü den Browser öffnen und die Adresse eingeben, als Lesezeichen speichern.
2. OK drücken = Vollbild. Pfeil links/rechts = Folie wechseln.
3. In den TV-Einstellungen Auto-Standby / „Ausschalten ohne Signal“ / Energiesparmodus deaktivieren,
   sonst geht der Fernseher nach ein paar Stunden aus.

## 3. Inhalte ändern
- Auf GitHub die Datei `inhalte.js` öffnen → Stift-Symbol → Text ändern → „Commit changes“.
  Geht auch vom Handy aus.
- Neue Bilder/Videos: Ordner `medien` öffnen → „Add file“ → „Upload files“, danach in `inhalte.js` eintragen.
- Der Fernseher holt sich Änderungen alle 10 Minuten selbst.
- Folien mit `bis: "2026-12-26"` verschwinden nach dem Datum automatisch.
