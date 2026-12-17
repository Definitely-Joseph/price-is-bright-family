# NYC to North Charleston route map

Live at https://definitely-joseph.github.io/price-is-bright-family/roadtrip/

`index.html` is the whole planner in one page. It loads the map library (MapLibre) from unpkg, map tiles from OpenFreeMap, satellite imagery from Esri and the forecast from Open-Meteo, so it needs no API keys.

## Other files

- `sw.js` keeps the page working with weak or no signal. It saves the page, the map library, the map tiles you've looked at and the Wikipedia photos you've seen.
- `manifest.webmanifest` and the `icon-*.png` files let people add the page to their phone's home screen.
- `preview.png` is the image shown when the link is shared in a text or chat.
- `ao.json` holds the Atlas Obscura places in the states the drive passes through (New York City only for New York) plus Georgia and Florida: names, towns, map points, links and how far each one is from the route (what a side trip adds, where you'd leave the route, the drive there), taken in December 2026, plus a one-line description of each place written for this map (not Atlas Obscura's text). Places Atlas Obscura marks as closed are listed but kept off the map. The full write-ups stay on atlasobscura.com. If this file is missing, the page just leaves that layer out.
- `ao-img.json` holds the addresses of each place's thumbnail. The pictures load from Atlas Obscura's own image server and are never copied here. If this file is missing, the list shows icons instead.
- `finds.json` holds our own finds: places along the drive that Atlas Obscura doesn't list (landmarks, museums, historic sites, parks and views, December holiday events and roadside oddities), checked in December 2026. Each has a name, town, map point, kind, a link to read more (Wikipedia, Roadside America or the place's own site), a one-line description written for this map, the same side-trip numbers as the Atlas Obscura places, and, when there is one, the address of its free-license Wikipedia photo (loaded from Wikimedia, never copied here). The page lists them with the Atlas Obscura places under Places to explore. If this file is missing, the page shows the Atlas Obscura places alone.

## Sharing a plan

Everything you change (route, departure time, stops, activities, your own stops) is kept in the page link. Use **Share this plan** in the Share tab to send it. The page also remembers your last plan on your device, and **Reset to the original plan** puts the defaults back.

## Updating

Replace `index.html` in this folder. GitHub Pages updates within a couple of minutes. Because the page checks the network first, people see the new version the next time they open it with a signal.
