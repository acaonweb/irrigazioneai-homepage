# irrigazioneai.acaonweb.it

Static website presenting [Irrigazione AI](https://github.com/acaonweb/irrigazione-ai), the irrigation integration for Home Assistant.

- `index.html` – single page, Italian and English (language picked from the browser, switchable in the menu, or with `?lang=en` / `?lang=it`)
- `assets/css/site.css`, `assets/js/site.js` – styles and scroll effects, no dependencies
- `assets/img/` – real card renders and screenshots
- `CNAME` – custom domain for GitHub Pages

## Publishing

GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / root*.
DNS: a `CNAME` record `irrigazioneai` → `acaonweb.github.io`.

## Updating the screenshots

The card images (`card-*-it.webp`, `card-*-en.webp`) are rendered from the real card code of the integration. Replace them with files of the same name to update the page.
