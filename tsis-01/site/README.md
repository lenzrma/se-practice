# Kuralay's Personal Portfolio (`tsis-01/site/`)

A responsive, trilingual (**Kazakh**, **Russian**, **English**) personal portfolio website built with pure **HTML5, CSS3, and vanilla JavaScript** in a dark 2000s-inspired aesthetic.

## Stack
- **Markup:** Semantic HTML5 (`index.html`), UTF-8, dynamic `<html lang="kk|ru|en">`
- **Styling:** Pure CSS3 (`styles.css`) with CSS Grid, Flexbox, responsive breakpoints (`900px`, `520px`), and zero external CSS frameworks
- **Logic:** Vanilla ES6 JavaScript (`app.js`) handling hash-based tab routing (`#home`, `#about`, `#works`, `#skills`, `#contact`), language switching without page reload, client-side contact form validation, and an optional Web Audio API ambient chime
- **Internationalization:** Separated translation objects in `lang/kk.js`, `lang/ru.js`, and `lang/en.js`

## Run Locally
Because translations are loaded as JS modules on `window.SITE_TRANSLATIONS`, you can either:
1. Open `index.html` directly in any modern browser, **or**
2. Run a local static server from inside `site/`:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

## Deploy to InfinityFree
No build step is required. Upload the entire contents of `site/` (`index.html`, `styles.css`, `app.js`, `lang/`, and `assets/`) directly into the `htdocs/` directory on InfinityFree via the File Manager or FTP, and enable the free SSL certificate for HTTPS.

## Licences & Attribution
- **Fonts:** `Cinzel`, `Playfair Display`, `Cormorant Garamond`, and `Noto Serif` via Google Fonts (SIL Open Font License 1.1).
- **Personal Photographs & Game Screenshots:** Owned by the author (Kuralay Ashimkhan).
- **Decorative Artwork (`banner-castle.jpg`, `welcome-angel.png`):** AI-generated / author-edited assets for personal non-commercial use.
- **Code:** Written for KBTU SITE AI-Driven Software Engineering TSIS #01.
