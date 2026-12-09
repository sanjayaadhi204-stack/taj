# DANGER

Open-world action game prototype: drive, fight gangs, clear missions across rising levels.
Modes: Story, Gang War, Survival. Keyboard and mouse. Built with Three.js.

**Controls:** WASD move · Shift sprint · Mouse aim · Click shoot · 1/2/3 weapons · F enter/exit car · Space handbrake

## Play in the browser (installable PWA)
1. Push this repo to GitHub, then Settings → Pages → Source: **GitHub Actions**.
2. Open the Pages URL; use the browser's *Install app* option.

## Download installers (Windows, macOS, Linux)
```bash
git tag v0.1.0 && git push origin v0.1.0
```
GitHub Actions builds `.exe`, `.dmg` and `.AppImage` and attaches them to the release.

## Run locally
```bash
npm install && npm start
```
Before publishing, replace `YOUR NAME` and `com.example.danger` in `package.json`.
Unsigned installers show an OS warning until you add code-signing certificates.
