# Family Scam Desk

Static early-access page for GitHub Pages: [mariorodro.github.io/family-scam-desk](https://mariorodro.github.io/family-scam-desk/).

Family Scam Desk is not built yet. This page explains the plan and links to the early-access form.

Asset URLs are rooted at `/family-scam-desk/` so the 404 page can load them from any missing path on the project site.

## Preview

```bash
mkdir -p /tmp/pages
ln -s "$PWD" /tmp/pages/family-scam-desk
python3 -m http.server 8765 --directory /tmp/pages
```

Open http://127.0.0.1:8765/family-scam-desk/

After merge, publish with GitHub Pages from the `main` branch root. No build step.
