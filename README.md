# Khaasiyat Cafe · खासियत कैफे

Landing page for **Khaasiyat Cafe**, Vijay Nagar, Indore — rated 4.9★ on Google.
Built with **React 19**, **Vite** and **Tailwind CSS v4**. Fully responsive from 320px phones to large desktops.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # serve the production build
```

To test on a phone on the same Wi-Fi: `npm run dev -- --host`, then open the `Network:` URL on the phone.

## Editing content

Almost everything lives in **[`src/data/content.js`](src/data/content.js)**:

| What | Export |
|---|---|
| Address, phone, hours, WhatsApp, Instagram, rating | `cafe` |
| Full menu (categories, items, prices, ★ specials) | `menu` |
| Customer Favorites cards | `favorites` |
| Google reviews | `testimonials` |
| Hero slideshow (mobile) / hero image (desktop) | `heroSlides`, `heroImage` |
| Gallery photos | `gallery` |

Real cafe photos are in `public/images/` (WebP). Items still using `img('…')` are Unsplash placeholders — replace them with real photos when available.

## Sections

Navbar · Hero (photo slideshow on mobile) · Highlights · Customer Favorites · Full Menu (tabbed, `?menu=chinese#menu` deep links) · Our Story · Gallery · Google Reviews · Visit Us (Google Map) · Reserve a Table (via WhatsApp) · Footer · Mobile quick-action dock

## Project structure

```
src/
  App.jsx               page layout
  index.css             theme (colours, fonts, animations)
  data/content.js       all text, prices, photos
  components/           one file per section
public/images/          optimised cafe photos
```
