# Chords

A guided daily practice session for beginner guitar chords: tune up, check each chord, count switches between pairs, then play a progression with a metronome.

Plain HTML, CSS and JavaScript with no build step.

- `index.html`: the whole app
- `sw.js`: offline support. Loads the newest version when online and the saved copy when not
- `manifest.webmanifest`, `icon-*.png`: home screen install

## Install on iPhone

Open the site in Safari, then tap Share > Add to Home Screen.

## Run locally

`python3 -m http.server`, then open http://localhost:8000

Progress is stored only on the device. The microphone is used only during chord checks, and no audio is recorded or sent anywhere.
