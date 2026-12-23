# StockPilot

An installable, offline-ready inventory app for small businesses. No build step, paid service, account, or external font is required.

## Publish with GitHub Pages

1. Create a new GitHub repository and push the **contents of this folder** to its `main` branch. Do not push the enclosing `outputs` folder.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions**.
3. Open **Actions** and let the **Publish StockPilot to GitHub Pages** workflow finish. Its run ends with your live site URL. Later pushes to `main` publish automatically.

For GitHub Desktop, choose **File → Add local repository**, select this `stockpilot` folder, and publish it to your GitHub account. In the new repository’s **Settings → Pages**, select **GitHub Actions** once. A command line option, from inside this folder:

```bash
git init -b main
git add .
git commit -m "Publish StockPilot inventory app"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your new repository URL. The Pages workflow publishes the repository root; do not move the application into a `docs` or `public` subfolder.

## Run locally

You can open `index.html` to try the app. For service-worker offline caching and installation to work, use `localhost` or the HTTPS address GitHub Pages gives you. From a terminal in this folder, `python -m http.server 8000` starts a local server; open `http://localhost:8000`. After the hosted page has loaded once, install StockPilot with your browser’s install option. It also works in the browser without installing.

## Included

- Product registration, categories, SKUs, barcodes, suppliers, purchase costs and reorder levels
- Stock-in, sales, returns, write-offs and adjustments, with an auditable movement log and stock validation
- On-device low-stock indicators, daily and period sales charts, gross profit estimates, and inventory value at cost
- Product-list CSV export and versioned full-data JSON backups with restore
- IndexedDB persistence, responsive design, web app manifest, and service worker cache
- Automatic static hosting from GitHub Pages on pushes to `main`

## Data and limitations

Product, supplier and sales data live in IndexedDB on **one browser and one device**. It is not sent to GitHub or a server. To move a shop to another browser, download a JSON backup in **Settings** and restore it there. Export backups regularly.

Offline mode keeps the app available and saves stock changes locally. It does not sync between devices or merge simultaneous edits. Barcode values can be recorded and searched; camera-based barcode scanning is not implemented. Sales and gross profit reports calculate from the prices and costs recorded in this browser.
