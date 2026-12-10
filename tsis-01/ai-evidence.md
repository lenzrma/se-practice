# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | TSIS #01 Handout, `TSIS_01.zip`, visual layout reference, and personal constraints (KBTU SITE, *Medivoria*, no fabricated projects, pure HTML/CSS/JS). |

### Prompt

```text
хочу чистый HTML/CSS/JS. мне нужно сделать это быстро и чисто по требованиями. и брат что то требованиям насчет наполнения ?? объязательно должно быть про кбту и про айтишку ??? если у меня нет проектов ???
```

### Response

```text
Чистый HTML/CSS/JS — лучший вариант, если нужно сделать быстро и без лишней возни: не нужна сборка (npm run build), нет node_modules, а файлы из site/ сразу заливаются на InfinityFree.
- Выдумывать проекты нельзя. В правилах прямо сказано: «Truthful, and only what you are comfortable publishing».
- Если проектов нет — это нормально. В README.md (§2) формулировка гибкая: «projects or evidence of skills» и «completed subjects or a learning portfolio».
- Про КБТУ и специальность: в §2 перечислено, что сайт представляет твоё обучение в КБТУ и специальность, предыдущую школу, интересы, достижения/навыки, хобби, планы на будущее, безопасный контакт и короткое privacy statement.
```

### My evaluation

This planning exchange clarified the difference between mandatory privacy boundaries and flexible portfolio content. It prevented me from inventing fake projects and confirmed that pure HTML/CSS/JS is ideal for InfinityFree without a build pipeline.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | Visual reference screenshot, *Medivoria* Unity 2D project details, KBTU major (`Computer Technology and Software`), email `k_ashimkhan@kbtu.kz`, GitHub `lenzrma`, skills (`Unity`, `OOP`, `Differential Equations`), and 3-language requirement (`kk`, `ru`, `en`). |

### Prompt

```text
Medivoria — это 2D-игра в жанре тайл-матчинг головоломки (по механике «пао-пао» / соедини одинаковые элементы) в сеттинге средневекового фэнтези, которую ты сделала на движке Unity весной 2026 года для университетского курса. [...] k_ashimkhan@kbtu.kz. Computer technology and software, 3 курс , гитхаб: lenzrma. Навыки: Unity , OOP , умею решать дифуры. Наверное стоит сгенерировать в lovable ???? На как туда вставить мои фотки ??
```

### Response

```text
Я собрал готовый сайт на чистом HTML/CSS/JS в твоём готическом стиле, с тремя языками (ҚАЗ / РУС / ENG), проектом Medivoria и формой контактов.
[... generated site/index.html, site/styles.css, site/app.js, site/lang/en.js, site/lang/ru.js, site/lang/kk.js ...]
```

### My evaluation

The assistant generated the complete trilingual structure cleanly with separated `lang/*.js` dictionaries so switching languages keeps the active `#tab`. I inspected the output locally in Safari and noticed several visual and content details that needed adjustment (neon borders, skill percentages, font choice, and extra tags), which led to Exchange 3.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | Local browser screenshot of the first prototype + reference image + explicit aesthetic & content corrections. |

### Prompt

```text
- мне хочется растянуть сайт в горизонтали. я хочу чтобы ты убрал ✦ Made of dreams & pixels ✦. и в качестве любимой песни поставил nocturne op48 no1. из My Interests убрал Visual Arts - Dark Aesthetics и добавил художественную литературу. хочу чтобы из About Me убрал piano lover. я хочу чтобы ты убрал dreamer из шапки профиля. [...] не добавлял неоны. [...] убери кресты из иконок. [...] со skills убери нах проценты.
```

### Response

```text
Внёс все правки по дизайну и наполнению — обновлённая версия уже в архиве:
- Ширина и стиль 2000-х без неона: растянул основной макет до 1460px (96vw), убрал неоновое свечение, добавил глубокие тени и кружевные уголки.
- Сайдбар и футер: убрал Piano lover из About Me, заменил интересы на Game Development, Classical Music и Fiction Literature (на всех 3 языках), поставил в плеер Frédéric Chopin — Nocturne Op. 48 No. 1.
- Skills: убрал все проценты из Skills, добавил слоты под 2 фото за пианино в About и скриншоты Medivoria в My Works.
```

### My evaluation

Refactoring removed all exaggerated skill percentages and aligned the UI with a clean 2000s dark-violet aesthetic. Afterward, I also switched the display font in `index.html` and `styles.css` to `Cinzel` and `Playfair Display` for a more classical look and inserted my real photographs.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | Live URL `https://kuralay-portfolio.infinityfreeapp.com`, Safari Network/Console DevTools screenshots (`403` / `404`), and macOS Preview file inspector screenshot showing `HEIF`. |

### Prompt

```text
попробовала перейти по ссылке. почему моя фотография не отображается [attached Safari screenshot on HTTPS] [attached Safari screenshot on HTTPS]
```

### Response

```text
Во всём виноват формат — справа в свойствах написано «Тип документа: Изображение HEIF»! Из-за этого локально Mac его открывал, а по сети как .jpg браузер блокировал.
1. В Просмотре нажми Файл → Экспортировать… → выбери Формат: JPEG, назови me.jpg и сохрани.
2. Загрузи me.jpg в /htdocs/assets/ и в index.html пропиши src="assets/me.jpg" (не забудь нажать Save).
```

### My evaluation

This debugging exchange solved a real production deployment failure that only appeared on InfinityFree (`file://` on macOS sniffed HEIF, whereas HTTPS served `image/jpeg`). Re-exporting from Preview as a true JPEG (`371.92 KB`) and updating `/htdocs/index.html` via File Manager fixed the broken portrait immediately.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | W3C Markup Validation Service (`validator.w3.org`) URL error (`500`) and File Upload results on `site/index.html`. |

### Prompt

```text
index.html warning's [attached W3C Validator screenshots showing 0 errors, 6 Empty heading warnings, 16 Info notices]
```

### Response

```text
Отличный результат: красных ошибок (Error) — 0!
Жёлтые Warning: Empty heading (6 штук) появились потому, что эти заголовки <h3> в index.html изначально пустые — текст в них подставляет app.js при загрузке страницы.
Ты можешь либо оставить как есть и честно записать в §7.3 (0 errors, 6 Empty heading warnings, 16 Info notices), либо закрыть все 6 предупреждений за 20 секунд.
```

### My evaluation

Running the W3C Validator via File Upload (after InfinityFree blocked URL crawling with `500`) gave verifiable proof of `0 Errors` and explained the 6 `Empty heading` warnings caused by dynamic JS i18n population. I decided to keep the raw HTML as-is and document the exact validator output in §7.3.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Google Gemini (model not displayed) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | Final `site/` codebase (`index.html`, `styles.css`, `app.js`, `lang/*.js`), FR-01..FR-08, NFR-01..NFR-07, security, accessibility, and maintainability criteria. |

### Prompt

```text
Review my static trilingual portfolio in site/ (index.html, styles.css, app.js, lang/en.js, lang/ru.js, lang/kk.js) against my TSIS-01 requirements (FR-01..FR-08, NFR-01..NFR-07), security, accessibility, and maintainability. Check for any privacy leaks, XSS risks, accessibility gaps, W3C issues, or redundant code, and give concrete findings I can verify.
```

### Response

```text
Code Review Findings:
1. [Maintainability / Accepted] Keeping translations in lang/kk.js, lang/ru.js, and lang/en.js avoids CORS issues on file:// and prevents 3x HTML duplication (NFR-07).
2. [Security / Accepted] app.js uses textContent rather than innerHTML for localized strings and form validation messages, and external links use rel="noopener noreferrer" (NFR-05).
3. [Truthfulness / Accepted] Removing percentage bars from Skills and unused SVG placeholders from assets/ keeps the codebase clean and honest.
4. [Deployment / Corrected] Portrait image failed over HTTPS when stored as renamed HEIF; re-exporting as true JPEG (me.jpg) resolved the 403/404.
5. [HTML5 / Rejected] Adding English fallback text inside 6 empty <h3> tags would clear W3C Empty heading warnings, though JS already populates them on DOMContentLoaded.
```

### My evaluation

I verified each review item against the deployed site and W3C Validator output. I accepted the security, i18n, and truthfulness improvements, corrected the image format during deployment, and intentionally rejected modifying the 6 `<h3>` tags after confirming `0 Errors` in W3C.
