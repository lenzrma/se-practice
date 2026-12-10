# AGENTS.md — Instructions for AI Assistants (`tsis-01/site/`)

## Scope
This directory contains the released static source code of Kuralay Ashimkhan's personal portfolio website for KBTU SITE *AI-Driven Software Engineering* (TSIS #01).
- **Sections:** Home (`#home`), About (`#about`), My Works (`#works` — featuring the Unity 2D project *Medivoria*), Skills (`#skills`), and Contact (`#contact`).
- **Languages:** Complete Kazakh (`kk`), Russian (`ru`), and English (`en`) versions.

## Commands
- **Local preview:** `python -m http.server 8000` (from `tsis-01/site/`)
- **TSIS checks (from `tsis-01/`):**
  - `python tests/check_tsis.py`
  - `python tests/validate_submission.py`

## Conventions
1. **No build tools or frameworks:** Keep pure HTML5, CSS3, and vanilla JS; never commit `node_modules/`, `.env`, or nested `.git/`.
2. **Separated i18n:** Store all UI strings, validation messages, and metadata in `lang/kk.js`, `lang/ru.js`, and `lang/en.js` — never duplicate HTML pages per language.
3. **Privacy boundaries:** Never include a student ID, phone number, home address, grades, or credentials anywhere in `site/`.
4. **Accessibility & encoding:** Keep `<meta charset="UTF-8">`, update `<html lang="...">` dynamically on switch, provide meaningful `alt` attributes on every `<img>`, and preserve keyboard focus visibility.
5. **Size limit:** Keep total `site/` size under 25 MB by compressing photographs.

## Acceptance Criteria Summary
- Switching between `kk`, `ru`, and `en` updates all visible text, metadata, and form validation errors while keeping the user on the active tab.
- All 5 tabs render cleanly on desktop (`1280px+`) and mobile (`375px`) with zero horizontal overflow.
- Contact form validates name (`>= 2` chars), email format, and message (`>= 10` chars) with localized feedback.
