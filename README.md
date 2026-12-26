# ARXPROMAN

Independent home of **ARXPROMAN** — `One Ocean. Many Rivers.`

A self-contained, zero-build static site: English + Persian (RTL), two worlds
(ARX Earth / ARXProman Sky), self-hosted fonts, procedural WebGL and the
unmodified ARXPROMAN brand film in the sky world.

ARX Earth makes no product claims: every visible statement refers to source,
contract, tests or a measured property of this repository. ARXProman Sky is the
owner's exact film. Nothing here is classified or loaded from external CDNs.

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
- `Alt+E` Lite mode (pauses film and heavy effects)
- `♪` in the header toggles the original film audio

## Credits
See `credits.json` and `ArxCredits` for free tools and future collaborators.
