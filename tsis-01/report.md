# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Kuralay Ashimkhan
**Group:** Software Engineering (Monday, 16:00–19:00)
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Google Gemini (free plan) |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, Vanilla JavaScript (no CSS/JS frameworks) |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree (`https://kuralay-portfolio.infinityfreeapp.com`) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Course instructors, classmates, and potential game-design or software engineering collaborators/recruiters. |
| User goals | Learn about my KBTU education and interests, view my Unity 2D project (*Medivoria*), switch effortlessly between Kazakh, Russian, and English, and reach me safely. |
| Scope | Single-page 5-tab static personal portfolio (`Home`, `About`, `My Works`, `Skills`, `Contact`) with trilingual support, responsive desktop/mobile layout, client-side form validation, and HTTPS deployment on InfinityFree. |
| Constraints | Zero budget (free InfinityFree subdomain and free AI tokens only); pure HTML/CSS/JS; `site/` under 25 MB; deadline Friday 11 Dec 2026, 23:59 (Almaty); no private identifiers published. |
| Risks | Late SSL activation on InfinityFree; inconsistent Kazakh/Russian/English translations; horizontal overflow on narrow mobile screens; unverified AI claims or copyright issues on decorative assets. |
| Exclusions | Backend database or server-side mail relay, user authentication/login, analytics/tracking cookies, e-commerce, and private academic/personal records. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site shall provide five navigable sections: `Home`, `About`, `My Works`, `Skills`, and `Contact`, synced with URL hash fragments (`#home`–`#contact`). |
| FR-02 | The site shall provide a language switcher (`ҚАЗ`, `РУС`, `ENG`) visible in the header across every tab. |
| FR-03 | Switching the language shall translate all visible UI labels, navigation items, section content, image `alt` texts, page `<title>`, and validation messages without changing the active tab. |
| FR-04 | The `About` section shall present my KBTU SITE education, creative focus, future plans, privacy statement, and two personal piano photographs. |
| FR-05 | The `My Works` section shall showcase the Unity 2D game *Medivoria* with its gameplay specifications (10 levels, 16×9 board, 36 custom tiles) and two visual previews. |
| FR-06 | The `Skills` section shall group technical and creative competencies (`Game Development`, `Engineering & Math`, `Music & Literature`) cleanly without arbitrary percentage bars. |
| FR-07 | The `Contact` section shall display safe contact links (`k_ashimkhan@kbtu.kz`, `github.com/lenzrma`) and an interactive contact form with client-side validation. |
| FR-08 | The footer shall include a minimal ambient audio player widget (*Frédéric Chopin — Nocturne Op. 48 No. 1*) with play/pause toggle and quick contact links. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall adapt cleanly from `1460px` desktop down to `375px` mobile viewports with zero horizontal overflow (`scrollWidth <= innerWidth`). |
| NFR-02 | Usability | A first-time visitor shall be able to switch languages or reach any of the 5 sections in at most 1 click from the persistent header/navigation bar. |
| NFR-03 | Accessibility | Every `<img>` shall include a descriptive localized `alt` attribute, `<html lang>` shall update dynamically (`kk`, `ru`, `en`), and all interactive controls shall have visible keyboard focus outlines. |
| NFR-04 | Privacy | Zero analytics, tracking cookies, student IDs, phone numbers, home addresses, or academic grades shall be stored or exposed in `site/`. |
| NFR-05 | Security | The deployed site shall be served over HTTPS on InfinityFree, external links shall use `rel="noopener noreferrer"`, and the repository shall contain zero credentials or `.env` files. |
| NFR-06 | Performance | Total `site/` size shall remain under `25 MB` (target `< 10 MB` with compressed images) and render all core static assets without a build step. |
| NFR-07 | Maintainability | All localized strings shall be isolated in `lang/kk.js`, `lang/ru.js`, and `lang/en.js` so content updates do not require duplicating HTML markup. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to switch between Kazakh, Russian, and English on any tab so that I can read the portfolio in my preferred language without losing my place. |
| US-02 | As a mobile user, I want the sidebar, tabs, and galleries to stack cleanly on narrow screens so that I can browse without horizontal scrolling. |
| US-03 | As a reviewer, I want to inspect the *Medivoria* project details and screenshots in `My Works` so that I can understand Kuralay's game-design work. |
| US-04 | As a visitor, I want to read Kuralay's education, skills, and piano background so that I can evaluate her technical and creative profile. |
| US-05 | As a visitor, I want clear localized validation feedback on the Contact form so that I know how to fix missing or invalid fields before reaching out. |
| US-06 | As a privacy-conscious visitor, I want to read a clear privacy notice and see only safe contact links so that I know no personal data is harvested. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The visitor is viewing the `#works` tab in English (`<html lang="en">`) | The visitor clicks the `ҚАЗ` language button | All UI labels, *Medivoria* specs, `<title>`, and `<html lang="kk">` update immediately while `#works` remains active. |
| AC-02 | US-02 | The site is opened at `375×812` mobile viewport width | The visitor navigates across all 5 tabs | Every section fits within `375px` width with zero horizontal scrollbar and readable typography. |
| AC-03 | US-03 | The visitor is on the site | The visitor clicks the `My Works` tab | The *Medivoria* card displays its Spring 2026 badge, 4 factual specification bullets, stack summary, and 2 screenshots. |
| AC-04 | US-04 | The visitor opens `About` and `Skills` | The visitor reviews the cards | `About` shows KBTU Computer Technology & Software, creative focus, plans, privacy statement, and 2 piano photos; `Skills` lists 3 categories without percentage bars. |
| AC-05 | US-05 | The visitor is on `#contact` with an empty or invalid form | The visitor clicks `Send Message` | Inline error messages appear in the currently active language; valid input displays the localized confirmation message. |
| AC-06 | US-06 | The deployed site is loaded over HTTPS | The visitor inspects `About` and `Contact` | The privacy statement confirms zero tracking, and only `k_ashimkhan@kbtu.kz` and `github.com/lenzrma` are exposed (no phone, ID, or address). |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Core 5-tab semantic layout, 2000s dark-violet CSS theme, and responsive grid | FR-01, NFR-01, NFR-02, US-02 | must | 1 | done |
| Trilingual engine (`lang/kk.js`, `lang/ru.js`, `lang/en.js`) keeping active tab | FR-02, FR-03, NFR-03, NFR-07, US-01 | must | 1 | done |
| Authentic content population (*Medivoria*, KBTU, skills without %, piano gallery, privacy) | FR-04, FR-05, FR-06, NFR-04, US-03, US-04, US-06 | must | 2 | done |
| Contact form validation in 3 languages & ambient player widget | FR-07, FR-08, US-05 | should | 2 | done |
| Automated checks, user testing, InfinityFree HTTPS deployment, and evidence screenshots | NFR-05, NFR-06, US-06 | must | 2 | done |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-10 | `94dbdef` | | Initialized `tsis-01` branch/PR; defined baseline, 8 FR, 7 NFR, 6 US/AC, backlog, content inventory, and privacy classifications (§1–§3). |
| CP2 Design | 2026-12-10 | `20ac6d7` | | Added `design/` desktop & mobile wireframes, Mermaid sequence & component diagrams, architecture, trade-offs, and component licences (§4). |
| CP3 Prototype | 2026-12-10 | `fc90451` | | Committed first AI output unchanged (`tsis-01: first AI output, unchanged`), then refined typography, 2000s framing, personal photos, and `site/README.md` + `site/AGENTS.md` (§5). |
| CP4 Quality | 2026-12-10 | `b3f3742` | | Completed 3-language review, 12+ executed tests, W3C validation, manual classmate test, security review, agentic code review, and 6 AI exchanges (§6–§8). |
| CP5 Launch | 2026-12-10 | `b3f3742` | | Deployed over HTTPS on InfinityFree (`https://kuralay-portfolio.infinityfreeapp.com`), captured 5 live screenshots, fixed HEIF->JPEG portrait issue, tagged `tsis-01-release`, wrote reflection (§9–§10). |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Topbar, Hero tagline, Sidebar (`About Me`, `My Interests`), Navigation & Footer labels | yes | yes | yes | Written by Kuralay Ashimkhan (assisted by Gemini) | Author-owned |
| `Home` welcome text, quote & intro | yes | yes | yes | Written by Kuralay Ashimkhan (assisted by Gemini) | Author-owned |
| `About` education, creative focus, future plans & privacy statement | yes | yes | yes | Written by Kuralay Ashimkhan | Author-owned |
| `My Works` (*Medivoria* description & specs) | yes | yes | yes | Written by Kuralay Ashimkhan | Author-owned |
| `Skills` & `Contact` form labels/validation messages | yes | yes | yes | Written by Kuralay Ashimkhan (assisted by Gemini) | Author-owned |
| Portrait photo (`me.jpg`) & 2 Piano photos (`piano-1.jpg`, `piano-2.jpg`) | n/a | n/a | n/a | Personal photographs owned by Kuralay Ashimkhan | Owner permission (self) |
| 2 *Medivoria* game screenshots (`medivoria-1.jpg`, `medivoria-2.jpg`) | n/a | n/a | n/a | Screenshots of author's Unity project *Medivoria* | Author-owned |
| Moon & castle banner (`banner-castle.jpg`) | n/a | n/a | n/a | AI-generated artwork (Google Gemini) | Generated for personal use |
| Angel statue & butterflies (`welcome-angel.png`) | n/a | n/a | n/a | User-provided edited PNG asset | Personal non-commercial use |
| Fonts (`Cinzel`, `Playfair Display`, `Cormorant Garamond`, `Noto Serif`) | yes | yes | yes | Google Fonts | SIL Open Font License 1.1 |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| First name (`Kuralay`), university (`KBTU SITE`), major (`Computer Technology and Software`), 3rd year | public | Core academic context expected on a university portfolio without exposing sensitive IDs. |
| University email (`k_ashimkhan@kbtu.kz`) & GitHub (`lenzrma`) | public | Safe professional/academic contact channels containing no student ID or phone number. |
| Previous high school | omitted | Chosen not to publish secondary school details publicly for personal privacy. |
| Student ID, phone number, home address, grades, and identity documents | omitted | Strictly excluded per course privacy boundaries; never stored or published anywhere in `site/` or URL. |
| Personal portrait and piano photographs | public | Self-owned photographs uploaded intentionally by the author, with no third parties shown. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Accidentally publishing a student ID in the subdomain/text, a phone number, or home address. | Excluded all private identifiers (`omitted` in §3.2), used only `k_ashimkhan@kbtu.kz` and `github.com/lenzrma`, and verified with `check_tsis.py` (`W3`). |
| Copyright | Using unverified Pinterest/web illustrations, copyrighted MP3 audio, or unlicensed fonts. | Replaced reference illustrations with AI-generated / user-supplied assets, used Web Audio API synthesis instead of MP3 files, and used SIL OFL Google Fonts. |
| False claims | Leaving AI-invented awards, fake freelance projects, or inflated skill percentages. | Removed all skill percentage bars, removed unverified hobbies, and documented only real coursework (*Medivoria* in Unity). |
| Bias in generated text | AI-generated bio sounding overly generic, exaggerated, or mismatched across languages. | Reviewed and edited Kazakh, Russian, and English texts manually to match my real voice and factual background. |
| Account security | Committing InfinityFree FTP/cPanel passwords or `.env` secrets into Git. | Static site uses zero backend credentials; `.gitignore` / manual checks ensure no secrets or `.env` files are committed. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
Visitors can reach me via my university email (`k_ashimkhan@kbtu.kz`), my public GitHub profile (`https://github.com/lenzrma`), or the client-side validated Contact form on `#contact`. Neither my phone number, home address, nor student ID is exposed, and the static form collects or transmits zero data to external servers or trackers.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html (Single-Page Trilingual Portfolio: ?lang=kk|ru|en)
├── #home    — Welcome, quote, short bio, angel illustration
├── #about   — KBTU education, creative focus, plans, privacy statement, 2 piano photos
├── #works   — Medivoria Unity 2D showcase + 2 screenshots
├── #skills  — Game Development, Engineering & Math, Music & Literature (no percentages)
└── #contact — University email, GitHub link, client-side validated contact form
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.png` |
| Mobile | `design/wireframe-mobile.png` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/sequence.mmd` |
| Structure | component | `design/component.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single semantic HTML5 shell (`index.html`) with persistent topbar, left profile sidebar, hero banner, 5-tab navigation bar, dynamic `<main>` tab panels, and footer player bar styled via `styles.css`. |
| Navigation | Client-side tab controller in `app.js` toggles `hidden` / `.is-active` states and syncs `window.location.hash` (`#home`, `#about`, `#works`, `#skills`, `#contact`) via `history.replaceState`. |
| Language switching | Separated dictionary modules (`lang/kk.js`, `lang/ru.js`, `lang/en.js`) register translations on `window.SITE_TRANSLATIONS`. Clicking `ҚАЗ`, `РУС`, or `ENG` updates DOM text, `<html lang>`, `<title>`, and validation messages in-place while keeping the active tab. |
| Storage | Client-side `localStorage` (`kuralay_lang`) persists the visitor's chosen language across reloads; no server-side database or cookies are used. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Pure HTML5 / CSS3 / Vanilla JS without frameworks | React + Vite + Tailwind CSS | Zero build step (`npm` not needed) and instant InfinityFree upload; slightly more manual DOM updates in `app.js`, which stays clean for 5 tabs. |
| 2 | Separated `lang/*.js` script files instead of `fetch('lang/*.json')` | Asynchronous JSON `fetch()` | Works both over `https://` on InfinityFree and locally via `file://` without CORS blocks; slightly larger initial script parse (~10 KB total, negligible). |
| 3 | Single-page hash-routed tabs instead of 15 separate HTML files (`5 pages × 3 languages`) | Multi-page static HTML per language | Eliminates markup duplication and guarantees language switching keeps the visitor on the exact same page; relies on JS enabled in the browser. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Google Fonts (`Cinzel`, `Playfair Display`, `Cormorant Garamond`, `Noto Serif`) | `site/index.html` & `site/styles.css` | SIL Open Font License 1.1 |
| Inline SVG corner/star ornaments | `site/index.html` | Author-written (no external icon pack) |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `fc90451`

The exact initial prompt:

```text
Create a responsive, trilingual (Kazakh, Russian, English) personal portfolio website in pure HTML5, CSS3, and vanilla JavaScript based on my requirements and design wireframes. Use a dark 2000s-inspired purple aesthetic with ornate framed cards, left profile sidebar (KBTU student, Game designer, My Interests), hero banner, 5 navigation tabs (Home, About, My Works featuring Medivoria, Skills, Contact with validation), and a footer player bar. Keep translations separated in lang/kk.js, lang/ru.js, and lang/en.js so switching languages preserves the active tab.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Removed unused SVG placeholder files (`avatar-frame.svg`, `medivoria-1.svg`, `medivoria-2.svg`, `piano-1.svg`, `piano-2.svg`) after replacing them with real JPGs; removed `Status: Online` block, neon glow shadows, and cross icons (`✟`) per design review. |
| Placeholder text | Removed `"dreamer"`, `"Piano lover"`, `"Made of dreams & pixels"`, and `"Visual Arts / Dark Aesthetics"` defaults; replaced placeholder skill percentages (`85%`–`92%`) with honest percentage-free skill lists. |
| Fabricated claims | Inspected `About`, `My Works`, and `Skills` line-by-line; ensured only real KBTU coursework (*Medivoria* 10 levels, 16×9 board, 36 elements) and real skills (Unity, OOP, Differential Equations) remain. |
| Exposed secrets | Audited all HTML/JS/CSS files for API keys, tokens, `.env`, or student IDs; none found. |
| Unnecessary packages | No `package.json`, `node_modules/`, or CSS/JS frameworks used; zero unnecessary packages found. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Page `<title>` | metadata | Құралайдың портфолиосы — Геймдизайнер және ҚБТУ студенті | Портфолио Куралай — Геймдизайнер и студентка КБТУ | Kuralay's Portfolio — Game Designer & KBTU Student |
| Nav: Home | navigation | Басты бет | Главная | Home |
| Nav: About | navigation | Мен туралы | Обо мне | About |
| Nav: My Works | navigation | Жұмыстарым | Мои работы | My Works |
| Nav: Contact | navigation | Байланыс | Контакты | Contact |
| Submit button | button | Жіберу | Отправить | Send Message |
| Invalid email error | validation | Жарамды email мекенжайын енгізіңіз. | Пожалуйста, введите корректный email-адрес. | Please enter a valid email address. |
| Home quote | content | «Шындық пен қиялдың арасында мен өз әлемдерімді жасаймын.» | «Где-то между реальностью и воображением я создаю собственные миры.» | "Somewhere between reality and imagination, I create my own worlds." |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Initial dictionaries were drafted with Gemini and manually reviewed line-by-line by me for natural Kazakh (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) and Russian phrasing, fixing terminology for *Medivoria*, *Differential Equations*, and *Fiction Literature*. |
| How the switch keeps the visitor on the same page | `setLanguage(lang)` updates DOM text nodes in place without reloading or resetting `window.location.hash`, so the active `#home`–`#contact` panel stays open. |
| `lang` attribute per language | `document.documentElement.setAttribute("lang", lang)` sets `<html lang="kk">`, `<html lang="ru">`, or `<html lang="en">` dynamically on every switch. |
| UTF-8 and Kazakh letters checked on the deployed site | Verified `<meta charset="UTF-8">` and inspected `ҚАЗ` mode live on `https://kuralay-portfolio.infinityfreeapp.com`; all Kazakh-specific Cyrillic glyphs (`Қ, ұ, ғ, ө, ә, і, ң, ү`) rendered cleanly with `Noto Serif` / `Cormorant Garamond`. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02, FR-03, NFR-03, NFR-07 | T-02, T-03 | PASS |
| AC-02 | NFR-01 | T-04, T-12 | PASS |
| AC-03 | FR-05 | T-01, T-05 | PASS |
| AC-04 | FR-04, FR-06 | T-01, T-08 | PASS |
| AC-05 | FR-07 | T-06, T-07 | PASS |
| AC-06 | NFR-04, NFR-05 | T-09, T-10, T-11 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click all 5 tabs (`Home`, `About`, `My Works`, `Skills`, `Contact`) and `→ Learn more...` CTA. | Active panel switches and URL hash updates (`#home`–`#contact`). | All 5 tabs and CTA switched panels smoothly and updated hash. | PASS | Safari / macOS, `https://` |
| T-02 | language switching | Open `#works`, click `ҚАЗ`, `РУС`, `ENG` sequentially. | All text, metadata, and `<html lang>` update while `#works` stays active. | Text and `<html lang>` updated immediately without leaving `#works`. | PASS | Safari / macOS, `https://` |
| T-03 | language switching | Switch to `ҚАЗ` and reload page. | `localStorage` restores `kk` on reload. | Page reloaded in Kazakh (`ҚАЗ` button active). | PASS | Safari / macOS, `https://` |
| T-04 | responsive layout | Open Safari Responsive Design Mode at `375px` width and scroll through all tabs. | Single-column stack, zero horizontal overflow. | Sidebar, nav grid, cards, and images stacked cleanly with no horizontal scroll. | PASS | Safari Responsive `375px` |
| T-05 | links | Click `Email` and `GitHub` links in Contact & Footer. | `mailto:k_ashimkhan@kbtu.kz` opens Mail; GitHub opens `github.com/lenzrma` in new tab. | Mail client prompted on email click; GitHub opened in new tab with `rel="noopener noreferrer"`. | PASS | Safari / macOS, `https://` |
| T-06 | forms | On `#contact`, submit valid name (`kuralaaayyyy`), email, and message (`>= 10` chars). | Green confirmation message appears in active language and form resets. | Displayed `Message validated! This static site does not store form data — you can send it directly to k_ashimkhan@kbtu.kz.` | PASS | Safari / macOS, `https://` |
| T-07 | error handling | Submit empty form and short message (`< 10` chars) in `ENG` and `РУС`. | Localized inline errors appear under invalid fields without page reload. | Red inline validation errors displayed in active language under each invalid field. | PASS | Safari / macOS, `https://` |
| T-08 | accessibility | Navigate tabs and language buttons using `Tab` / `Enter`; inspect `alt` tags. | Visible focus outlines and descriptive `alt` on every `<img>`. | All controls reachable via keyboard with visible violet focus outlines; all images have `alt`. | PASS | Safari / macOS |
| T-09 | deployed-site | Initial load of `https://kuralay-portfolio.infinityfreeapp.com` with Safari Network inspector open. | All assets return HTTP `200` over HTTPS. | `avatar.jpg` initially returned `403` / `404` because source photo was HEIF renamed to `.jpg` and not yet updated on server. | FAIL | Safari / InfinityFree HTTPS |
| T-10 | deployed-site | Re-exported portrait as true JPEG (`me.jpg`, `371.92 KB`), uploaded to `/htdocs/assets/`, updated `index.html`, and hard-reloaded. | Portrait renders cleanly with HTTP `200` over HTTPS. | Portrait `me.jpg`, `piano-1.jpg`, `piano-2.jpg`, `medivoria-1.jpg`, `medivoria-2.jpg`, and `banner-castle.jpg` all loaded over HTTPS. | PASS | Safari / InfinityFree HTTPS |
| T-11 | browser compatibility | Open live URL on desktop Safari and mobile viewport / second browser. | Consistent fonts, layout, and JS interactivity. | Fonts (`Cinzel`, `Playfair Display`, `Cormorant Garamond`) and JS tabs/languages worked identically. | PASS | Safari macOS & Mobile |
| T-12 | responsive layout | Inspect desktop `1440px` wide layout across all tabs. | Wide horizontal shell (`min(96vw, 1460px)`) with full castle spire visible. | Wide layout rendered cleanly without clipping the castle spire. | PASS | Safari `1440px` macOS |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| W3C Markup Validation Service (`validator.w3.org`, URL mode) | Live URL `https://kuralay-portfolio.infinityfreeapp.com/` | Blocked by InfinityFree anti-bot protection (`500 Server closed connection without sending any data back`). |
| W3C Markup Validation Service (`validator.w3.org`, File Upload mode) | Uploaded `site/index.html` HTML5 syntax & semantics | `Document checking completed.` — **0 Errors**, **6 Warnings** (`Empty heading` on JS-populated `<h3>` elements), **16 Info** notices (`Trailing slash on void elements`). |

```text
Document checking completed.
0 Errors
6 Warnings: Empty heading (lines 151, 167, 171, 175, 179, 246 — dynamically populated by app.js)
16 Info: Trailing slash on void elements has no effect (meta, link, img, input)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Family member (brother) | Opened https://kuralay-portfolio.infinityfreeapp.com on mobile, switched tabs and languages (kk/ru/en), and checked readability | All pages, images, and translations loaded cleanly over HTTPS and looked good | None needed |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | PASS | Live site served over `https://kuralay-portfolio.infinityfreeapp.com` using InfinityFree's system-wide SSL certificate. |
| Input validation | PASS | Contact form validates name (`>= 2` chars), email regex, and message (`>= 10` chars) client-side in `app.js` without executing user input as HTML (`textContent` used throughout). |
| Secret handling | PASS | Zero API keys, `.env` files, FTP passwords, or student IDs exist in `site/` or Git (`check_tsis.py` `W2`, `W3`). |
| Authentication (`none`, or the threat model) | `none` | Public portfolio with no private pages or user accounts; all private details are omitted (§3.2). |
| Graceful failure | PASS | Empty/invalid form inputs display localized inline guidance; `app.js` guards Web Audio API (`AudioContext`) availability before initializing the ambient player. |
| Backup of source files | PASS | Full source code and assets are version-controlled in Git (`se-practice`, branch `tsis-01`, tag `tsis-01-release`) independently of InfinityFree hosting. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Provided the full TSIS #01 handout, `README.md`, 3-language requirement (`kk`, `ru`, `en`), and privacy rules (no student ID, phone, or fabricated projects). |
| Repository map | Shared the `tsis-01/` folder structure (`site/`, `design/`, `evidence/`, `tests/`), exact filenames, and InfinityFree hosting constraints. |
| Constraints | Specified pure HTML/CSS/JS (no frameworks), 2000s dark-violet aesthetic without neon, no crosses, percentage-free skills, and `< 25 MB` total size. |
| Relevant files | Attached visual reference mockups, transparent angel PNG (`95D819ED...PNG`), InfinityFree File Manager / Safari DevTools screenshots, and W3C Validator output. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review my static trilingual portfolio in site/ (index.html, styles.css, app.js, lang/en.js, lang/ru.js, lang/kk.js) against my TSIS-01 requirements (FR-01..FR-08, NFR-01..NFR-07), security, accessibility, and maintainability. Check for any privacy leaks, XSS risks, accessibility gaps, W3C issues, or redundant code, and give concrete findings I can verify.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Isolate all trilingual text in `lang/kk.js`, `lang/ru.js`, `lang/en.js` instead of `fetch('lang/*.json')` or duplicating HTML files. | accepted | Prevents CORS failures when opening `index.html` locally via `file://` and eliminates 3× HTML duplication (`NFR-07`). | `site/lang/{kk,ru,en}.js`, `site/app.js` |
| 2 | Re-export the portrait photo from macOS Preview as a true JPEG (`me.jpg`, `371 KB`) instead of a renamed HEIF file. | corrected | Accepted after fixing the initial `profile.jpg` rename (which was still `810 KB` HEIF); exporting as true JPEG resolved the `403/404` on InfinityFree. | `T-09` -> `T-10`, live HTTPS screenshot |
| 3 | Replace arbitrary percentage skill bars (`85%`–`92%`) with clean percentage-free skill lists. | accepted | Prevents fabricated self-ratings and keeps all claims truthful per §2 boundaries. | `site/index.html` `#panel-skills`, `site/app.js` |
| 4 | Add `rel="noopener noreferrer"` on external GitHub links and use `textContent` instead of `innerHTML` for user-facing strings. | accepted | Prevents reverse-tabnabbing and DOM XSS while keeping `app.js` clean. | `site/index.html`, `site/app.js` |
| 5 | Add English fallback text inside the 6 empty `<h3>` tags to eliminate W3C `Empty heading` warnings. | rejected | Kept `index.html` untouched for now and documented the 6 W3C warnings honestly in §7.3, since `app.js` populates all 6 headings immediately on `DOMContentLoaded` with 0 errors. | §7.3 W3C Validator output |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://kuralay-portfolio.infinityfreeapp.com` |
| Final commit | `b3f3742` |
| Release tag | `tsis-01-release` |
| Launch date | `2026-12-10` |
| Hosting limitations | InfinityFree free tier blocks automated bot requests (e.g., W3C Validator URL mode returns `500 Server closed connection`) and restricts uploads strictly to `/htdocs/`. |
| Known limitations | Contact form is static client-side validation only (no backend email relay); 6 W3C `Empty heading` warnings remain on initial raw HTML before `app.js` hydration. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Tested `ҚАЗ`, `РУС`, and `ENG` live on `https://kuralay-portfolio.infinityfreeapp.com`; all tabs, metadata, and validation messages translated cleanly. |
| Every navigation path | PASS | All 5 tabs (`Home`, `About`, `My Works`, `Skills`, `Contact`) and `→ Learn more...` CTA work and update `#hash` routes. |
| Every asset (images, fonts, styles) | PASS | `styles.css`, Google Fonts, `banner-castle.jpg`, `welcome-angel.png`, `me.jpg`, `piano-1.jpg`, `piano-2.jpg`, `medivoria-1.jpg`, and `medivoria-2.jpg` all load over HTTPS. |
| Every form | PASS | Contact form validates empty/invalid fields in all 3 languages and displays localized confirmation on valid input. |
| Mobile layout | PASS | Verified in Safari Responsive Design Mode at `375px` width with zero horizontal overflow. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Developing my personal portfolio website was an opportunity to combine technical skills with my own creative vision. From the beginning, I wanted to create something more individual than a typical minimalist portfolio. I chose a dark gothic aesthetic inspired by early 2000s personal websites, using deep purple and black tones, decorative elements, vintage typography, and a nostalgic visual atmosphere. My goal was to make the website reflect my creative personality while maintaining a clear and functional structure.

For the technical implementation, I deliberately chose pure HTML, CSS, and JavaScript without using any frameworks. I wanted to understand the underlying structure of a website rather than depend on ready-made solutions. This approach also allowed me to control the layout, styling, navigation, and responsive behaviour more precisely.

AI tools helped me significantly during the initial development stage. They quickly generated the basic website structure and implemented multilingual functionality in Kazakh, Russian, and English. However, the first design did not fully match my vision. I had to refine it through several iterations, providing specific instructions and corrections. I removed excessive neon effects and decorative crosses, replaced the initial typography with Cinzel and Playfair Display, expanded the overall layout, and corrected several texts. This experience showed me that AI can accelerate development, but achieving a coherent visual identity still requires human judgment, attention to detail, and clear direction.

Another important part of the process was deciding what information to include. Although I initially considered adding more personal details, I removed certain elements to maintain honesty and protect my privacy. For example, I excluded estimated skill percentages, school information, and unnecessary personal tags. I also reconsidered how to present my real projects, including Medivoria, my piano background, and my KBTU education, choosing not to include materials that did not contribute meaningfully to the portfolio.

Publishing the website on InfinityFree introduced an unexpected technical challenge. My profile photograph initially failed to display because macOS had saved it in HEIF format while giving it a .jpg extension. I resolved this by re-exporting the image as a genuine JPEG file named `me.jpg` and updating the reference in `index.html`.

I also validated the website using the W3C Markup Validation Service. The result showed zero errors and six warnings related to empty `<h3>` elements. This helped me understand the importance of checking code quality rather than relying exclusively on visual appearance.

Overall, this project taught me about real deployment through HTTPS, documentation, and testing on mobile devices. Most importantly, I learned how to translate a personal creative concept into a working website. If I continued developing it, I would add server-side form submission and a dedicated project gallery to make the portfolio more interactive and professional.