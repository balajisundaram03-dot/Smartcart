SMARTCART - PHONE-ONLY STARTER
================================

This is a free, installable web app (PWA) starter. It is not yet a native APK.
It saves your shopping list and store selections on your phone.

WHAT WORKS
- Add products by typing their names.
- Save a personal shopping list locally.
- Open store-specific search pages for Amazon, Flipkart, Zepto, Blinkit,
  Swiggy Instamart, BigBasket, JioMart and DMart Ready.
- On Android, a store URL may open its app if that app claims the link;
  otherwise it opens in Chrome.

WHAT DOES NOT WORK YET
- It does not scrape or verify live prices, stock, coupons or delivery fees.
- It cannot universally add items to carts. Stores control their own carts.
- Search links may change as store websites change.
- Product results and final payable amount must be checked in the store.

PUBLISH FREE USING GITHUB PAGES (PHONE + CHROME)
1. In Chrome, go to https://github.com and sign in or create a free account.
2. Create a new public repository named: smartcart
3. Open the repository and choose Add file > Upload files.
4. Upload the CONTENTS of this folder (index.html, style.css, app.js,
   manifest.webmanifest, sw.js, icon.svg, README.txt). Do not upload the
   outer folder as a nested folder.
5. Commit the files to the main branch.
6. Open repository Settings > Pages.
7. Under Build and deployment, choose Deploy from a branch.
8. Select Branch: main and folder: /(root), then Save.
9. Wait for GitHub Pages to publish. Your address will look like:
   https://YOUR-USERNAME.github.io/smartcart/
10. Open that address in Chrome on Android. Chrome menu (three dots) >
    Add to Home screen > Install (wording may vary).

PRIVACY
- Shopping list and store choices are saved in this browser's local storage.
- No account, analytics, server database or paid API is used by this starter.
- GitHub Pages hosts the app files publicly. Do not put private information
  or passwords in the repository.

NEXT DEVELOPMENT
After the basic app is installed and tested, we can add manual price entry,
unit-price comparison, basket optimisation and supported product deep links.
