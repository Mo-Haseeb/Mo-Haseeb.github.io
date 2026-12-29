# Mohamed Haseeb — Personal Portfolio & Interactive Resume

Static GitHub Pages site for **Mohamed Haseeb** (Senior Observability Consultant), designed to be linked directly from a resume at:

```
https://mo-haseeb.github.io/
```

## Features

- Responsive light/dark editorial slate-navy theme (persisted in `localStorage`)
- Interactive **Experience Timeline** covering Riverbed, Vodafone, Orange Egypt, and Raya
- Filterable and searchable **Technical Skills Matrix** (30 skills with 5-dot proficiency indicators)
- **Certifications & Verified Credentials** grid linking directly to Cribl, Cisco, Credly/AWS, Coursera, and KodeKloud
- **Education, Languages & Selected GitHub Repositories**
- Built-in **Print / Save PDF** stylesheet (`@media print`) for clean A4 resume export
- Privacy-conscious defaults (date of birth and marital status omitted from public web display)

## Structure

- `index.html` — Semantic markup and SEO/Open Graph metadata
- `styles.css` — Design tokens, layout, dark mode, responsive & print styles
- `script.js` — Skill/certification data, search, filtering, theme toggle, clipboard toast, and scrollspy
- `favicon.svg` — Monogram favicon
- `.nojekyll` — Serves static files directly on GitHub Pages

## Updating Content

Edit roles and profile copy in `index.html`, and update skills or certifications in the `SKILLS` and `CERTIFICATIONS` arrays inside `script.js`.
