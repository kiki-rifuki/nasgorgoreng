# Promo M3 Studio

Single-file promo image editor for making square and custom-size product promos in the browser. Text, badges, lines, watermark, product photos and simple background removal are all handled on the device.

## Run

Open `index.html` in a modern browser. No build step or server is needed.

`html2canvas.min.js` (version 1.4.1) is saved next to `index.html` because export needs it. Keep both files together.

## Features

- Upload up to 3 product photos and pick a theme color from them
- Remove a solid background with adjustable tolerance, auto or custom color
- Edit title, tagline, original/quality/variant/weight labels and size lines
- Add random decorations, shuffle layouts and switch between minimal and random modes
- Watermark text/logo saved in `localStorage`; UI dark mode is also saved
- Canvas sizes 1:1, 16:9, 4:3 or custom (200–3000 px, max ratio 4:1)
- Export PNG or JPG

## Notes

- Photos are resized to at most 2000 px before use and stay in the browser; they are not uploaded or saved between sessions.
- The watermark text, opacity and resized logo are saved in `localStorage`.
- No backend, accounts or analytics.

## Test

Open `test.html` in a browser to run the small self-check for title escaping and tiny-image background removal.
