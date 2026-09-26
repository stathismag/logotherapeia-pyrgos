# Λογοθεραπεία Πύργου

Ιστοσελίδα του **Κέντρου Λογοθεραπείας & Ειδικής Αγωγής – Κωνσταντίνα Χρ. Κανδρή** στον Πύργο Ηλείας.

Built with [Astro](https://astro.build) on top of the [Odyssey theme](https://github.com/treefarmstudio/odyssey-theme).

## Pages

| Path | Content |
| --- | --- |
| `/` | Home: hero, services, vision & values, contact call-to-action |
| `/services` | All services and how the process works |
| `/about` | Therapist profile, studies, certifications |
| `/contact` | Contact details and appointment form (Netlify Forms) |

## Editing content

- **Contact details** (phone, email, address, hours, social links): `src/config/settings.js` → `contact`. Empty fields are not shown on the site.
- **Services**: `src/config/services.js`
- **Menu / footer**: `src/config/nav.js`, `src/config/footer.js`
- **Therapist photo**: add the image under `public/assets/images/` and set `photo` in `src/pages/about.astro`.
- **Domain**: `site` in `astro.config.mjs` and `url` in `src/config/settings.js`.
- **Colors / fonts**: `src/styles/theme.css` (`:root`).

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

The site is set up for [Netlify](https://www.netlify.com) (`netlify.toml`): connect the repository, and Netlify builds it with `npm run build` and publishes `dist/`. The contact form uses Netlify Forms. Submissions appear in the Netlify dashboard under **Forms**.
