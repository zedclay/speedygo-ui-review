# SpeedyGo — UI/UX Review

<!-- portfolio-preview:start -->
![SpeedyGo — multi-app food delivery platform portfolio illustration](docs/portfolio/cover.jpg)

**UI/UX review portal** · HTML · CSS · JavaScript · Vite

Review portal for Customer, Merchant and Driver interface prototypes. SpeedyGo is a multi-application delivery platform in development. The cover is an illustrative project overview, not a production-status claim.

**Explore the platform:** [Operations dashboard](https://github.com/zedclay/speedygo_admin_web) · [Merchant application](https://github.com/zedclay/speedygo_merchant_app) · [Driver application](https://github.com/zedclay/speedygo_driver_app) · [Customer application](https://github.com/zedclay/speedygo_customer_app) · [Backend services](https://github.com/zedclay/speedygo_backend)
<!-- portfolio-preview:end -->

<!-- interface-gallery:start -->
## Interface gallery

*Original SpeedyGo UI/UX design screens with illustrative/sample data; not a production deployment claim.*

### Customer mobile experience

| Discovery & home | Merchant menu | Order tracking |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/customer/stitch_speedygo_customer_app_design_system/accueil_speedygo/screen.png" alt="Discovery & home" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/customer/stitch_speedygo_customer_app_design_system/d_tails_du_marchand_speedygo/screen.png" alt="Merchant menu" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/customer/stitch_speedygo_customer_app_design_system/suivi_de_livraison_speedygo/screen.png" alt="Order tracking" width="215"> |

### Merchant mobile experience

| Operations dashboard | Active orders | Product catalogue |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/merchant/stitch_speedygo_merchant_mobile_app/merchant_operational_dashboard_french/screen.png" alt="Operations dashboard" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/merchant/stitch_speedygo_merchant_mobile_app/active_orders_list_french/screen.png" alt="Active orders" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/merchant/stitch_speedygo_merchant_mobile_app/liste_des_produits_standardis_e/screen.png" alt="Product catalogue" width="215"> |

### Driver mobile experience

| Online availability | Pickup arrival | Driver earnings |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/driver/stitch_speedygo_driver_mobile_app/accueil_en_ligne/screen.png" alt="Online availability" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/driver/stitch_speedygo_driver_mobile_app/arriv_chez_le_marchand/screen.png" alt="Pickup arrival" width="215"> | <img src="https://raw.githubusercontent.com/zedclay/speedygo-ui-review/9904b9f438e38cd94928a106ed89c2894e49fab4/driver/stitch_speedygo_driver_mobile_app/gains_et_totaux_op_rationnels/screen.png" alt="Driver earnings" width="215"> |

<!-- interface-gallery:end -->


Client-facing portal for reviewing the exported **Customer**, **Merchant**, and **Driver** mobile UI screens before development.

Original HTML screens are loaded as-is inside a mobile viewport. They are not redesigned or converted.

## Quick start

```bash
npm install
npm run scan
npm run dev
```

Open the URL shown in the terminal (default: [http://localhost:5173/review/](http://localhost:5173/review/)).

## Scripts

| Command | Description |
| --- | --- |
| `npm run scan` | Discover HTML screens, apply product-journey order, regenerate manifests + `SCREEN_AUDIT.md` |
| `npm run dev` | Scan, then start the Vite dev server |
| `npm run build` | Scan, then build a static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Screen order

Client navigation uses an explicit product / user-journey order — not alphabetical filenames.

Edit:

`scripts/screen-order.config.js`

Then run:

```bash
npm run scan
```

This regenerates:

- `review/screens.generated.js`
- `review/screen-order.generated.js`
- `SCREEN_AUDIT.md`

**Restart Flow** always opens the first journey screen (Customer/Merchant/Driver Splash).

## Project structure

```
customer/                 Original Customer app screens (untouched)
merchant/                 Original Merchant app screens (untouched)
driver/                   Original Driver app screens (untouched)
review/
  index.html              App selector (home)
  review.html             Screen review interface
  styles.css
  app.js
  home.js
  screens.generated.js    Generated screen manifest
scripts/
  generate-screens.js     Screen scanner
config.js                 Client feedback URL config
SCREEN_AUDIT.md           Developer-only inventory report
```

## Deep links

Share a specific screen:

```
/review/review.html?app=customer&screen=customer-accueil-speedygo
/review/review.html?app=merchant&screen=merchant-active-orders-list-french
/review/review.html?app=driver&screen=driver-navigation-vers-le-client
```

Optional fullscreen preview:

```
/review/review.html?app=driver&screen=driver-accueil-en-ligne&preview=1
```

## Feedback button

Edit `config.js`:

```js
window.SPEEDYGO_REVIEW_CONFIG = {
  feedbackUrl: "mailto:design@example.com",
};
```

If `feedbackUrl` is empty, **Send Feedback** stays hidden.

## Deploy — Vercel

1. Push this repository to GitHub (or import the folder in the Vercel dashboard).
2. In Vercel: **Add New Project** → import the repo.
3. Framework preset: Vite (or Other).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

The build copies `customer/`, `merchant/`, `driver/` (excluding ZIP archives) and `config.js` into `dist/`.

CLI alternative:

```bash
npm i -g vercel
npm run build
vercel --prod
```

## Deploy — Netlify

1. Push this repository to GitHub (or use Netlify CLI).
2. In Netlify: **Add new site** → import from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

`netlify.toml` already defines these settings.

CLI alternative:

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Notes

- `SCREEN_AUDIT.md` is for the development team and is not linked in the portal.
- Prototype controls always stay outside the mobile viewport.
- Re-run `npm run scan` after adding or renaming screen HTML files.
