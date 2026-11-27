# Ruaha TV — Frontend

A responsive, static frontend for a Swahili-language news and television website.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or serve the folder with a local static server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Included

- Responsive desktop, tablet and mobile layouts
- Ruaha TV brand header and category navigation
- Breaking-news strip
- Lead story and latest-news cards
- Category filters and client-side search
- Mobile navigation menu
- Tanzania-localized date display (`Africa/Dar_es_Salaam`)
- Ruaha TV Live presentation area (ready for a real stream embed/link)
- Accessibility basics and reduced-motion support

## Before publishing

1. Replace the sample headlines, summaries and dates with verified editorial content.
2. Replace the sample Unsplash image URLs in `assets/styles.css` with Ruaha TV-owned or properly licensed images.
3. Add the official livestream URL or approved video embed inside the `#matangazo` section.
4. Replace the sample contact email with Ruaha TV's verified contact details.
5. Connect the page to the actual CMS/API when it is available. This package is frontend-only and does not publish or fetch live news.

## Files

- `index.html` — page structure and sample content
- `assets/styles.css` — visual design and responsive styles
- `assets/app.js` — navigation, filtering, search and localized date
