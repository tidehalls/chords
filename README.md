# Ebb and Fret

A 10-minute daily guitar course: 29 goal-based lessons that unlock daily drills, with chord changes, scales, jam backing and songs. It listens through the microphone for clean notes, chord changes and strum timing.

Plain HTML, CSS and JavaScript with no build step.

- `index.html`: the app
- `course.js`: lessons, goals, scales, jams, drills and songs
- `technique.js`: animated technique visuals and tips
- `sw.js`: offline support. Loads the newest version when online and the saved copy when not
- `manifest.webmanifest`, `icon-*.png`: home screen install

## Install on iPhone

Open the site in Safari, then tap Share > Add to Home Screen.

## Run locally

`python3 -m http.server`, then open http://localhost:8000

Progress is stored only on the device. The microphone is used only during chord, scale and timing exercises, and no audio is recorded or sent anywhere.
