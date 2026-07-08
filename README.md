# Elnar & Anar — Wedding Invitation Website

A premium, single-page wedding invitation built with plain HTML, CSS, and vanilla JavaScript — no frameworks or build step required.

## Structure
```
index.html     Markup for every section
styles.css     Design tokens, layout, and animations
script.js      Cover-opening interaction, live countdown, scroll reveal, RSVP stub
assets/
  floral-corner.svg   Original gold line-art floral decoration
```

## Running it
Just open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

## Customizing

- **Story & copy** — edit the placeholder text inside the `#story` section of `index.html`.
- **Photos** — the gallery currently uses placeholder images from picsum.photos. Replace the `src` attributes in the `#gallery` section with your own images (drop files into `assets/` and point to them, e.g. `assets/photo-1.jpg`).
- **Countdown target** — set in `script.js` under `initCountdown()`, the `WEDDING_DATE` constant.
- **Map** — the embed in `#location` already targets "102 Mendekesh Satybaldiev Street" + "Sultan Banquet Hall". Swap the query string in the `iframe` `src` and the "Get Directions" link if the venue changes.
- **RSVP backend** — the form in `#rsvp` is fully marked up (`name` attributes ready) but intentionally not wired to any server. See the `TODO` comment in `script.js` (`initRsvpForm`) for a drop-in `fetch()` example.
- **Colors & type** — all design tokens (colors, fonts, spacing, radii) live at the top of `styles.css` under `:root`.

## Notes
- Fonts (Playfair Display, Cormorant Garamond, Jost) load from Google Fonts — an internet connection is required for them to render as intended; otherwise the site falls back to system serif/sans fonts gracefully.
- Respects `prefers-reduced-motion`.
- Fully responsive from small phones up through desktop.
