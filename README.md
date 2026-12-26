# ARXPROMAN

Independent home of **ARXPROMAN** — `One Ocean. Many Rivers.`

A self-contained, zero-build static site: English + Persian (RTL), two worlds
(ARX Earth / ARXProman Sky), self-hosted fonts and procedural WebGL.

No human figure and no fictional product appears anywhere on the site.
`sky/arxproman.mp4` is kept as the untouched source film (SHA exact); the site
plays `sky/arxproman-clean.mp4`, a human-free visual with the original audio
stream copied byte-for-byte. Every
visible statement refers to source, contract, tests or a measured property of
this repository. ARXProman Sky renders the real 16-module topology wired to
`contract.js` v1.0.0; ARX Earth renders the engineering grid and measured checks.
Nothing is classified and nothing loads from external CDNs.

- No upstream fork, no framework, no CDN, no external API, no secrets.
- Hosted on GitHub Pages: https://arxproman.github.io/ARXPROMAN/
- Only identity published: `arx`, `arxproman` and https://github.com/arxproman

## Run locally
```bash
python3 -m http.server 4421
# open http://127.0.0.1:4421/index.html
```

## Verify
```bash
node contract.test.mjs
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs node contract.test.mjs
```

## Controls
- `Alt+L` language (EN / فا)
- `Alt+W` world (ARX Earth / ARXProman Sky)
- `Alt+E` Lite mode (reduces WebGL and effects)

## Assets
- `architecture.png` — generated system topology of the 16 real modules.
- `gridtech.jpg` — generated non-human engineering backdrop.

## Credits
See `credits.json` and `ArxCredits` for free tools and future collaborators.
