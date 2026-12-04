# CLAUDE.md

Guidance for Claude (or any LLM) maintaining the SSyn Lab website.

## What this is

- Jekyll site published by GitHub Pages from the `main` branch, root folder. GitHub Pages runs Jekyll 3.10 with the `github-pages` gem, so only whitelisted plugins work. This site uses `jekyll-redirect-from`, `jekyll-seo-tag` and `jekyll-sitemap`. Do not add other plugins or a build step.
- Keep `theme: null` in `_config.yml`. Without it GitHub Pages adds its default theme, whose stylesheet has the same address as this site's (`/assets/css/style.css`) and can replace it.
- Owner: Prof. Jongoh Shin, Department of Biological Sciences, Chonnam National University. Domain: www.ssynlab.net.
- The site is live at https://www.ssynlab.net since 2026-12-04. The `CNAME` file in the root (one line, `www.ssynlab.net`) is what tells GitHub Pages the domain: never delete or change it, and keep `baseurl: ""` in `_config.yml`. DNS is managed by the owner at Cafe24 (records and their limits are in README.md, "공개와 도메인"); you cannot change DNS from here.
- All content is in plain files: `_posts/` (news), `_data/*.yml` (publications, people, teaching, gallery, patents, nav), and the page files in the root. See README.md for the map.

## Before you finish any change

1. Build: `JEKYLL_NO_BUNDLER_REQUIRE=true jekyll build` (or `bundle exec jekyll build`). It must finish with no errors.
2. Check that every local link and image you added exists under `_site/`.
3. Commit with a short message that says what changed (e.g. "Add news: KSBB 2026 fall meeting").

## Design rules (the owner cares about these)

- Simple and modern, Apple-like. One accent color only, the logo navy `#172C68`, plus the grays defined in `assets/css/style.css`. Do not add colors, gradients, shadows or emoji. Two exceptions, both decided by the owner on 2026-12-04: drawings may use the two lighter shades of the navy (`--blue`, `--blue-2`), and the home page hero is dark with a gradient and glowing particles. Nothing else is.
- Drawings, not text boxes: Research figures are built from icons, and the icons move a little, in the spirit of the home page animation. See "Drawings" below.
- Four type sizes only: 56 px page titles, 32 px section titles, 21 px leads and card titles, 17 px everything else. Never smaller text. (The home headline is 52 px, and 32 px on phones, so that each sentence fits on a line.)
- Prefer tables for lists of facts.
- Spacing is kept fairly tight so that more fits on a screen: the owner asked on 2026-12-04 for less space under the menu bar (48 px above a page title, 36 px on phones) and between the blocks of every page (sections 72 px, short bands 64 px, 48 px on phones; table rows 12 px). Do not go back to the earlier, airier values (104 px, 96 px), and give a new block the same spacing as its neighbours.
- The whole site is in English: pages, data files, news titles and news text. The owner asked on 2026-12-04 for all Korean to be removed, so do not add Korean text, including Korean names beside English ones. Korean remains only in `redirect_from` (old WordPress addresses, which must keep working), in README.md, the owner's manual, which is not published, and in the handbook page (see "Handbook" below), which is written for students in Korea. When the owner gives you Korean text for a news post, translate it.
- People photos are 3:4 portraits shown as rectangles with slightly rounded corners (12 px, 8 px for the small photos on phones; the owner first asked for almost square corners, then on 2026-12-04 for a little rounding), head and shoulders fully visible. Do not crop tight to the face and do not use circles (owner's feedback, 2026-12-04). They are shown small, about 160 px wide for members and 184 px for the PI; the owner asked for them to be made clearly smaller, so do not enlarge them. A thin gray line (1 px, `--line-2`) frames each photo, because most are ID photos with a white background (the owner's idea, 2026-12-04); keep it thin and gray, not navy and not thicker.
- Do not publish personal phone numbers, student ID numbers or home addresses. Ask before adding a photo of a person who is not already on the site.

## Screen sizes

Every page must work from 320 px wide to desktop with no sideways scrolling of the page. Check a change at phone width (375 px) as well as desktop.

- Up to 900 px: the menu collapses behind a "Menu" button (`_includes/header.html`; without JavaScript the links simply wrap). The seven menu links do not fit beside the logo below that width, so if you add a menu item, check the header at 901 px and raise this breakpoint if the links wrap.
- Up to 640 px: side padding drops to 16 px.
- Tables: give a table `class="stack"` when it has three or more columns or a label column. On phones each row then becomes a block and the header row is hidden, so every cell must make sense without its column title. Add `class="main"` to the cell that names the row (it turns bold on phones). Two-column tables can stay as they are.
- Page spacing that should shrink on phones uses classes, not inline styles: `pb` (bottom of a page's last block; other sizes with `style="--pb: 80px"`), `block-top` (a new block inside a section), `section short` (64 px bands).
- Up to 900 px the home hero also puts the animation above the text and the Research figures stack from top to bottom. See "Research figures" below.

## Common tasks

**Add a news post.** Create `_posts/YYYY-MM-DD-short-english-slug.md` where the date is the event start date. Front matter:

```yaml
---
title: "[2026.11.20~22] Presented at the 2026 KMB Fall Meeting"   # shown on the post page; in English, date first
date: 2026-11-20
event_date: "Nov 20 to 22, 2026"                   # shown in the News table and on the home page
summary: "KMB Fall Meeting, Busan"                 # one English line for the News table
type: "Talk"                                       # Talk, Invited talk, Poster, Lab presentations, Award, Seminar, ...
image: /assets/img/news/kmb-fall-2026/1.jpg        # optional, used for link previews
---
```

Body in Markdown. Images go in `assets/img/news/<slug>/1.jpg, 2.jpg, ...`, resized to at most 1600 px on the long side, JPEG quality about 82, EXIF removed (phone photos carry GPS data). Reference them as `![]({{ '/assets/img/news/<slug>/1.jpg' | relative_url }})`. ASCII file names only.

**Add a publication.** Run `python3 scripts/add_publication.py <DOI>` and insert the printed entry at the correct place in `_data/publications.yml` (newest first). Then mark the PI as `<b>J. Shin</b>` (only the PI; there is another J. Shin in the 2025 KSBB Journal paper), `#` for equal contribution, `*` for corresponding author, and italicize species names in the title with `<i></i>`. Always take journal, volume, pages and year from Crossref, never from memory. Keep at most four `selected: true` entries; they appear on the home page.

**Publications year bars.** Above the list on `publications.html` there is a strip of bars, one per year, each as tall as that year's number of papers (the owner asked on 2026-12-04 for something interactive that takes little room; it replaced the row of year links). The bars and the sentence "40 papers since 2015." are worked out from `_data/publications.yml` when the site is built, so there is nothing to maintain when a paper or a new year is added. `assets/js/publications.js` adds the behaviour: pointing at a bar shows that year's count in the sentence, pressing a bar shows only that year's papers ("Show all years" brings the rest back), the total counts up once when the page opens, and the bar of the year being read is marked while the strip is stuck to the top. The strip is sticky only on screens at least 900 px wide and 700 px tall; up to 760 px wide only the first and last year are written under the bars. Without JavaScript each bar is a plain link to its year. Keep the bars gray with navy for the active one, and do not add a second chart or more controls to this page.

**People.** Edit `_data/people.yml`. Under each member the page shows name, role and "Since ...", plus an optional `note` (for example a fellowship program). Do not list research teams or lab duties such as "lab manager": the owner asked for them to be removed on 2026-12-04. Photos go in `assets/img/people/` as 3:4 portrait JPGs, 600 x 800, EXIF removed, with some space above the hair; start from the original photo rather than a face crop. When someone graduates, move them to `alumni` with `degree` and `next`.

**Lab life.** `lab-life.html` (`/lab-life/`, in the main menu next to Teaching since 2026-12-04, at the owner's request) shows the photos listed in `_data/gallery.yml`, in the order listed. Keep the newest first (owner's request, 2026-12-04): add a new photo at the top of the file, and leave photos without a date at the end. Each entry has `file`, `alt`, and an optional `date` and `title` that appear under the photo (the owner asked for a short date and title on 2026-12-04). Write the date as text ("Apr 2026") and keep the title to one short English line; only give a date you can confirm from the event or the photo. Photos go in `assets/img/gallery/`, at most 1600 px on the long side, EXIF removed.

**Teaching.** Edit `_data/teaching.yml`: each course has `name`, `level` and an optional `note` (course code, sections). Course names are in English; when the owner gives a Korean name, translate it and say that the English name is your translation.

**Research text.** Under each figure in `research.html` there is one short paragraph that states the concept of that area in two sentences or so. The owner asked on 2026-12-04 for the detailed version to be cut: do not list specific methods, model names (Evo 2, AlphaGenome), equipment or organisms there; the figures and the key papers carry the detail.

**Research figures** in `research.html` are drawings with ordinary text labels, laid out with flex and grid (classes `.fx`, `.flow`, `.tile`, `.group`, `.mini`, `.arr`, `.ov`; they are explained above "Research figures" in `assets/css/style.css`). There are no coordinates to maintain. Up to 900 px wide the pieces stack from top to bottom in the order they are written, so write each figure in reading order. Figure 1 follows the lab's own overview figure: three foundations, the engineered cell with sensor, transducer and actuator layers, five applications.

**Drawings (icons).** All drawings come from one file, `_includes/icon.html`, and are placed with `{% include icon.html name="systems" %}`. To add one, add a `{%- when "name" -%}` block there: a 96 x 96 drawing made of plain SVG shapes that use the classes listed at the top of that file (looks: `l`, `w`, `a`, `sa`, `thin`, `q`; motion: `d1` to `d8` for travelling dots, `m-spin`, `m-pulse`, `m-bob`, `m-slide`, `m-scan`, `m-draw`, `m-rise`). Keep the style of the set: thin navy lines, pale blue fills, blue only for the parts that move, one to three moving parts per drawing, slow loops. Every drawing must still read as a still image, because motion is switched off for visitors who ask for reduced motion and paused while a drawing is off screen (script at the end of `_layouts/default.html`). A `clipPath` id must be unique on a page.

**Home page animation.** The dark band at the top of `index.html` is drawn by `assets/js/hero.js` on a canvas: particles gather into four shapes in turn (a microbe, a ring of genome-scale data, a neural network, a DNA helix), matching the buttons Microbe, Measure, Learn, Build. The shapes are defined in `target()` in that file; timing is `HOLD`, particle count is `COUNT`. It stops when off screen, when paused with the button and for reduced motion, and without JavaScript the right-hand column is hidden. The headline is two short English sentences, each in its own `<span>` so that each stays on one line; keep it short.

**Join page.** "Visit us" shows an embedded Google map (an `<iframe>` in `join.html`; the search words in its address are the building's Korean name, percent-encoded) with text links to Google Maps, Naver Map and KakaoMap beside it. To move the pin, change the search words in all four addresses.

**Handbook.** `handbook.html` (`/handbook/`) is the guide for prospective students that the Join page links to. It is the one Korean page: the owner wrote it for students in Korea, and it says so at the top. Its text was copied on 2026-12-04 from the owner's Craft document (address in the comment at the top of the file); keep the owner's wording and change it only when asked. `lang: ko` in its front matter sets the page language and loads the Korean font. Its figures were not copied: the review paper is linked by DOI and the page points to Research for the drawings.

**Logo.** `assets/img/logo.png` is cropped close to the artwork, so the header height in `style.css` (44 px, 40 px on phones) is the height of the drawing itself. If the logo is replaced, crop the empty margin off the new file too and update `width` and `height` in `_includes/header.html`.

## Redirects

Old WordPress URLs are kept alive with `redirect_from` in each post and page. Do not remove them. If you rename a page or post, add its old URL to `redirect_from`.
