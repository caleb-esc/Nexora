# Nexora

A lightweight browser built around the Nexora start page, with **NexAI** (Groq-powered) built in.

## Run in development

```bash
npm install electron@latest --save-dev
npx electron .
```

## Package as a macOS app (arm64)

```bash
npm install --save-dev @electron/packager
npx electron-packager . Nexora --platform=darwin --arch=arm64 --out=dist
```

## Structure

```
package.json           app manifest (main: src/main.js)
src/main.js            Electron main process, nexora:// protocol, tabs, menu, downloads
src/chrome/            browser UI (tab strip + toolbar)
src/home/index.html    Nexora start page (dashboard, notes, music, models, art, gallery, NexAI)
```

Notes:
- The Groq API key used by NexAI lives in `src/home/index.html` (search for `API_KEY`).
- Tabs save data under the `persist:nexora` session partition; the start page uses `nexora://home/`.
