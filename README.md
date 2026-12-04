# FORME

A responsive skincare storefront with Arabic as the default language, an English switch, shekel (ILS) prices and a Palestine +970 phone prefix.

## Run the website

Install Node.js 20 or newer, open this folder in a terminal, and run:

```sh
npm start
```

Open http://localhost:4173. No dependency installation is needed to run the website. On Windows you can also double-click `start-store.cmd`.

## Included

- Responsive Arabic/English layouts and persistent language selection.
- Four concept products with shareable product pages and three-view photo galleries.
- Product filters, price sorting, Arabic/English search and photo zoom.
- Quantity controls, a saved bag and a two-question routine finder.
- Demo checkout, numeric-only postal codes and an order confirmation receipt.
- Ingredient and usage sections. Final ingredient lists require verification.
- Customer review sections and forms have been removed.

## Files

- `dist/`: complete static website; upload this folder's contents to a static web host.
- `dist/app.js`: catalogue, prices, routing and shopping interactions.
- `dist/language.js`: Arabic translations and language switching.
- `dist/assets/`: FORME concept product imagery.
- `server.mjs`: local preview server.
- `tests/`: browser regression checks.
- `ASSET-PROMPTS.txt`: generated image briefs.

## Validation

```sh
npm run build
npm ci
```

With the preview server running in another terminal:

```sh
npm test
npm run test:products
```

Browser checks use the default Windows Chrome path. Set `CHROME_PATH` to your Chrome executable on other systems or installations.

## Hosting and ownership

The website is buildless: deploy the contents of `dist/` as static files. Product links use `?product=...`, so no server-side route rewrites are required. Hosting-account configuration, credentials and the original creator's hosted-site identity are intentionally excluded from this handover.

## Publish the preview with GitHub Pages

After merging pull request #1, the repository owner can enable the preview:

1. Open [this repository's Pages settings](https://github.com/jamcina33-lgtm/FORME/settings/pages).
2. Under **Source**, choose **Deploy from a branch**.
3. Choose **main** and **/(root)**, then click **Save**.
4. Wait for GitHub to finish publishing, then click **Visit site** on that settings page.

No build workflow or package installation is needed. The root entry redirects to the website in `dist/`, preserving product links and section links. `.nojekyll` keeps the files as plain static assets. Future changes merged into `main` publish automatically after Pages is enabled.

## Before accepting real orders

This project is a storefront prototype. Payments, order storage, inventory, shipping, authentication and email/SMS delivery are not connected. Checkout does not collect payment details. Customer checkout inputs are not sent to a server or persisted. Bag contents and language preference are stored in the current browser.

Connect a commerce backend and payment provider, and replace illustrative catalogue data, prices, ingredient information and policies with verified business information before taking real orders. Prices are illustrative ILS amounts, not currency conversions. Address examples are `ABC ABC`.

## Imagery and fonts

Product photos were generated for this concept using the built-in image generation tool. Prompt notes are included in `ASSET-PROMPTS.txt`. Fonts load from Google Fonts with local fallbacks.
