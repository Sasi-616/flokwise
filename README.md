# Flokwise website

Source of [flokwise.in](https://flokwise.in). Cloudflare builds and publishes `main`.

| Folder | What it holds |
| --- | --- |
| `src/` | Marketing site (Astro): home, features, pricing, blog, contact and more |
| `app/` | React app: sign-up, login, demo, product, compare, status and legal pages |
| `public/_redirects` | Old addresses |

```
npm install
npm run dev        # marketing site
npm run dev:app    # React app
npm run build      # both, into dist/
```

The site is static. Website forms open the visitor's email app, because there is no server to receive them.

## Credits

Based on the Automark template by Themefisher, distributed by ThemeWagon. MIT licence, see `LICENSE`.
