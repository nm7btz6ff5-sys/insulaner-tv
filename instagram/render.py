"""Rendert Insta-Storys (1080x1920) aus insulaner-player/inhalte.js.
Aufruf: python3 instagram/render.py "<Titel der Folie>" <ausgabe.png>
Titel z. B. "Weihnachtsbrunch", "Feierabend im Wohnzimmer" oder "Mittagstisch" (Folie vom Typ mittagstisch)."""
import asyncio, sys, pathlib
from playwright.async_api import async_playwright
titel, out = sys.argv[1], sys.argv[2]
html = (pathlib.Path(__file__).parent / 'story.html').resolve().as_uri()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(html); await pg.wait_for_timeout(800)
        i = await pg.evaluate("t => { for (var i=0;i<INHALTE.length;i++){ var f=INHALTE[i]; if (f.aktiv!==false && (f.titel===t || (t==='Mittagstisch' && f.typ==='mittagstisch'))) return i; } return -1; }", titel)
        if i < 0: print('NICHT GEFUNDEN:', titel); sys.exit(2)
        await pg.evaluate(f'zeige({i})'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=out); await b.close(); print('ok', out)
asyncio.run(main())
