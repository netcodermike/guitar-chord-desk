# Guitar Chord Desk

Explore major, minor, dominant seventh, major seventh, and minor seventh chords with open and movable voicings, note labels, synthesized playback, and text export.

![Guitar Chord Desk showing a seventh-chord voicing](docs/demo.webp)

## Run locally

Install Node.js 24 and npm. From the repository directory, run:

```sh
npm ci
npm start
```

The first command installs the locked dependencies. The second opens the desktop window and may download the pinned Electron runtime on first launch. All artwork is processed locally. The app requires no account or API key.

## Use the app

Choose any chromatic root, a chord quality, and a voicing. Lowest position uses a common open form when available. E and A shapes transpose their underlying form up the neck. Choose a downstroke, upstroke, or slower arpeggio for playback. Export fret numbers from low E to high E as text, including from the browser edition.

The app uses standard E–A–D–G–B–E tuning. Pitch labels use a single spelling per chromatic pitch. Audio is synthesized.

## Project layout

- `main.cjs` creates the Electron window and handles native export dialogs.
- `preload.cjs` exposes the small set of desktop operations available to the renderer.
- `app.js` manages shared controls, canvas input, and export encoding.
- `tool.js` contains this app's drawing and editing logic.

## Verify

```sh
npm test
node --test tool.test.js
```

The test starts an offscreen Electron window, changes a real editor control, verifies the resulting artwork, and checks the encoded export. On a headless Linux host with Xvfb, use `xvfb-run -a npm test`.
