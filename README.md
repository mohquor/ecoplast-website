# EcoPlast Website

A static, responsive website for **EcoPlast**, a proposed plastic manufacturing project in Algiers, Algeria (disposable PP cutlery and PET/PP cups for the food-service sector). It accompanies the EcoPlast Business Plan presentation and uses the same palette: charcoal `#252B35`, deep green `#176B50`, light green `#DDEBE2`, light grey `#F3F5F4`, white.

Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, npm or build step.

## Important notes
- EcoPlast is presented as a **proposed project**, not an operating factory.
- The contact form is a **front-end demo**: it validates entries and shows a success message, but nothing is sent or stored.
- No phone number, street address, email address or product certification is invented. Add real details only when they exist.
- Images are **original illustrations** (SVG, plus `hero.jpg`), not photographs. To use real photos, see "Replacing images".

## File structure
```
ecoplast-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── logo.svg
    ├── favicon.svg
    ├── logo-light.svg
    ├── hero.jpg
    ├── products/        cutlery.svg, cups.svg
    └── manufacturing/   01-raw-material.svg ... 05-packaging-distribution.svg
```

## Run locally
Open `index.html` in any modern browser. Or serve the folder:
```
python -m http.server 8000
```
then visit http://localhost:8000.

## Upload to GitHub
1. Create a new repository on github.com (for example `ecoplast-website`), public.
2. Click **Add file → Upload files** and drag in the *contents* of this folder (so `index.html` is at the repository root), then **Commit changes**.
3. Or with Git:
```
git init
git add .
git commit -m "EcoPlast website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ecoplast-website.git
git push -u origin main
```

## Enable GitHub Pages
1. Open the repository, then **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Choose branch `main` and folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/ecoplast-website/`.

## Replacing images
Replace the files in `assets/` with your own photos (keep each under about 300 KB) and update the `src` paths in `index.html`; `hero.jpg` is set in `style.css` (`.hero`). Use photos you have the right to use, such as Unsplash or Pexels, and credit them if the licence asks.
