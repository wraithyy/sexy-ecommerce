# LUXE - Premium E-Commerce MVP

Modern, responsive e-commerce storefront built with vanilla HTML/CSS/JS. No build step required — deploy directly to GitHub Pages.

## Features

- Dark-themed modern UI with gradient accents and smooth animations
- Responsive design (mobile, tablet, desktop)
- Product grid with category/price filters and sorting
- Product detail modal with quantity picker
- Shopping cart (localStorage) with sidebar drawer
- Mock checkout flow with order confirmation
- 10 sample products across 4 categories

## Quick Start

Open `index.html` in your browser — no server or build tools needed.

For local development with live reload:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve .
```

## Deploy to GitHub Pages

### Option 1: Deploy from root (recommended)

1. Create a GitHub repository:

```bash
gh auth login
gh repo create sexy-ecommerce --public --source=. --remote=origin --push
```

2. Go to **Settings > Pages** in your GitHub repo.
3. Under "Build and deployment", select:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
4. Click Save. Your site will be live at `https://<username>.github.io/sexy-ecommerce/`

### Option 2: Manual (without gh CLI)

1. Create a new repository on [github.com/new](https://github.com/new) named `sexy-ecommerce`.
2. Push your code:

```bash
git remote add origin https://github.com/<username>/sexy-ecommerce.git
git branch -M main
git push -u origin main
```

3. Enable GitHub Pages in Settings > Pages (branch: main, folder: root).

## Project Structure

```
sexy-ecommerce/
  index.html    — Main page (SPA)
  style.css     — All styles (dark theme, responsive)
  data.js       — Product & category data
  app.js        — Application logic (filters, cart, checkout)
  README.md     — This file
```

## Tech Stack

- HTML5, CSS3 (Grid, Flexbox, custom properties)
- Vanilla JavaScript (ES6+)
- Google Fonts (Inter + Playfair Display)
- Unsplash images (product photos)
- localStorage (cart persistence)

## License

MIT
