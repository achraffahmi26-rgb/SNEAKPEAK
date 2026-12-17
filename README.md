# SNEAKPEAK — Run The City

A sneaker e-commerce storefront for Casablanca: limited drops, runners
and street icons, with a working cart and pay-on-delivery checkout.

> Built by **Achraf Fahmi**. Front-end only — no backend, no build step.

<p align="center"><img src="docs/screenshots/01-home.png" alt="Home" width="760"></p>

🎬 [Demo video](docs/demo.mp4) (13 s)

## Screenshots

_Captures of the site running locally._

| Home | Collection |
| --- | --- |
| <img src="docs/screenshots/01-home.png" alt="Home" width="430"> | <img src="docs/screenshots/02-collection.png" alt="Collection" width="430"> |
| **Product** | **Cart** |
| <img src="docs/screenshots/03-product.png" alt="Product" width="430"> | <img src="docs/screenshots/04-cart.png" alt="Cart" width="430"> |
| **Contact** | **Mobile** |
| <img src="docs/screenshots/05-contact.png" alt="Contact" width="430"> | <img src="docs/screenshots/06-mobile.png" alt="Mobile" width="240"> |

## Features

- **Home** — animated promo ticker, bold hero with live stats, category
  tiles, lookbook gallery and perks section.
- **Collection** — 12 products with photos, category filters
  (Running / Street / Limited), live search and price sorting.
- **Product page** — photo gallery with thumbnails, EU size picker (40–45).
- **Cart** — quantities, item removal, totals in MAD, persisted in
  `localStorage`, checkout with pay on delivery.
- **Contact** — contact page with form feedback.
- **Responsive** — dedicated mobile layout.

## Tech

Vanilla **HTML / CSS / JavaScript** — no framework and no build step.
Single-page views with hash routing; identity in electric orange, volt
and black (`style.css`).

## Run

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly in a browser also works.

## Structure

```text
SNEAKPEAK/
├── index.html        # all views: home, collection, product, cart, contact
├── style.css         # electric orange / volt / black identity
├── app.js            # catalog, filters, product and cart logic
├── images/           # 12 sneaker photos
└── docs/
    ├── demo.mp4          # Demo video (13 s)
    └── screenshots/      # captures of the running site
```

_Product photos from Unsplash. Prices in MAD._
