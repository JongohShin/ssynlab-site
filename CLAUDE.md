# CLAUDE.md

Guidance for Claude (or any LLM or coding agent) maintaining the SSyn Lab website.

Read this file first, then `HISTORY.md`: what was changed, when and why, and what is still open. `README.md` is the owner's manual, in Korean. `AGENTS.md` only sends other agents here. Keep them current after every change (see "Keeping the records").

## What this is

- Jekyll site published by GitHub Pages from the `main` branch, root folder. GitHub Pages runs Jekyll 3.10 with the `github-pages` gem, so only whitelisted plugins work. This site uses `jekyll-redirect-from`, `jekyll-seo-tag` and `jekyll-sitemap`. Do not add other plugins or a build step.
- Keep `theme: null` in `_config.yml`. Without it GitHub Pages adds its default theme, whose stylesheet has the same address as this site's (`/assets/css/style.css`) and can replace it.
- Owner: Prof. Jongoh Shin, Department of Biological Sciences, Chonnam National University. Domain: www.ssynlab.net.
- The site is live at https://www.ssynlab.net since 2026-12-04. The `CNAME` file in the root (one line, `www.ssynlab.net`) is what tells GitHub Pages the domain: never delete or change it, and keep `baseurl: ""` in `_config.yml`. DNS is managed by the owner at Cafe24 (records and their limits are in README.md, "공개와 도메인"); you cannot change DNS from here.
- All content is in plain files: `_posts/` (news), `_data/*.yml` (publications, people, teaching, gallery, patents, nav), and the page files in the root. See README.md for the map.
- The working copy is the `ssynlab-site` folder in the owner's Dropbox (`__Homepage/ssynlab-site`). It is a git repository whose `origin` is https://github.com/JongohShin/ssynlab-site (public, branch `main`). The parent folder `__Homepage` is not part of the repository: it holds the logo sources and the backups (`wordpress_backup_20261105.zip`, the WordPress original; `ssynlab-site_20261204_before-redesign.zip`, the site before the redesign).

## Working with the owner

- The owner writes in Korean: answer in Korean, in plain words (they are a biologist, not a web developer). The site itself stays in English (see "Design rules").
- The usual round. The owner asks for a change in a sentence or two. You make it in this folder, check it in the local preview at desktop and phone width, show the result (a screenshot; before and after when that helps) and say in a few lines what you chose and why. You end by asking whether to publish ("이대로 사이트에 올릴까요?"). The owner answers "올려줘". Then you commit, push and check the live site.
- Do not commit or push before the owner says so. A go-ahead covers the change it was given for, not the next one.
- When a request leaves a choice open (which photos, how much smaller), take the sensible reading, apply it the same way on every page it concerns, and say what you picked so that the owner can correct it. They often answer with a small adjustment ("조금만 더").
- Only the owner does these: passwords, logins, approvals and one-time codes; DNS changes at Cafe24; settings of the GitHub account. Give the exact steps instead.
- The repository is public. Keep private files out of this folder. Commits use the GitHub noreply address set in this folder's git config, so that the owner's personal email stays out of the public history: do not change `user.email`.

## Build, preview, publish

Tools on the owner's Mac (installed 2026-12-04 with their OK): Ruby 3.3 from Homebrew at `/opt/homebrew/opt/ruby@3.3` (it is not on the PATH, and the system Ruby 2.6 is too old), the `github-pages` gems, the GitHub CLI `gh` signed in as `JongohShin`, and Python 3 with Pillow and PyYAML. Node.js is not installed.

1. Build: `/opt/homebrew/opt/ruby@3.3/bin/bundle exec jekyll build --destination <a temporary folder outside Dropbox>`. It must finish with no errors. Always send the output outside this folder, because the folder is synced by Dropbox and a `_site/` here would be uploaded.
2. Preview: the same command with `serve --port 4000` instead of `build`, then http://localhost:4000/. In the Claude desktop app this is the `ssynlab-site` entry in `../.claude/launch.json`. The server picks up edits by itself, except edits to `_config.yml`, which need a restart.
3. Check the change at desktop width and at 375 px, and that no page scrolls sideways at 320 px. Check that every local link and image you added exists in the build output.
4. Publish, only when the owner says so: `git add` the files you changed, commit with a short English message that says what changed (for example "Add news: KSBB 2026 fall meeting"), then `git push origin main`. GitHub Pages rebuilds in about a minute; `gh api repos/JongohShin/ssynlab-site/pages/builds/latest --jq '.commit[0:7] + " " + .status'` shows your commit and `built` when it is done.
5. Check the live site after the build. GitHub Pages lets browsers keep a page for 10 minutes, so fetch with a throwaway query (`curl -s "https://www.ssynlab.net/people/?t=$RANDOM"`), and tell the owner to reload with Cmd+Shift+R if they still see the old version. The live HTML differs a little from a local build in the SEO meta tags (GitHub Pages runs an older jekyll-seo-tag), so compare the content, not the whole file.
6. Record the change (next section).

Things that have cost time before:

- When the preview pane of the desktop app is not on screen, the page runs as a background page: CSS animations, `requestAnimationFrame` and smooth scrolling stall, and lazy images do not load. Measure the end state with a script instead of trusting a screenshot, and tell the owner plainly when you could not watch a motion.
- Jekyll copies any file it does not recognise to the website as it is. A new note file in this folder must be added to `exclude` in `_config.yml`.

## Keeping the records

The owner asked on 2026-12-04 that the rules and the history be kept in this folder, so that a later session or another agent can look after the site without the conversation that came before. After every change:

- `HISTORY.md`: add an entry at the top of the log with the date, what changed, why (in the owner's words when they gave a reason) and the commit. Put anything still undecided or waiting on the owner under "Open items", and take items out of there when they are settled.
- `CLAUDE.md` (this file): when the owner decides something that should hold from now on, such as a design preference or a thing not to do, change the rule here in place. Do not leave the old rule standing beside the new one.
- `README.md`: the owner's manual, in Korean. Update it when the way to do an everyday task changes (adding news, people, papers) or when the domain or publishing setup changes.

`README.md`, `CLAUDE.md`, `AGENTS.md` and `HISTORY.md` are listed under `exclude` in `_config.yml`, so they are not part of the website. They are visible in the public GitHub repository, so write nothing private in them.

## Design rules (the owner cares about these)

- Simple and modern, Apple-like. One accent color only, the logo navy `#172C68`, plus the grays defined in `assets/css/style.css`. Do not add colors, gradients, shadows or emoji. Two exceptions, both decided by the owner on 2026-12-04: drawings may use the two lighter shades of the navy (`--blue`, `--blue-2`), and the home page hero is dark with a gradient and glowing particles. Nothing else is.
- Drawings, not text boxes: Research figures are built from icons, and the icons move a little, in the spirit of the home page animation. See "Drawings" below.
- The drawings move for every visitor: the home animation, the icons, the arrows in the Research figures and the Publications year bars do not look at the device's "reduce motion" setting (`prefers-reduced-motion`). The owner decided this on 2026-12-05, after the site stood still in Edge on a Windows PC: on Windows that setting ("Animation effects") is often off for speed, and there the site looked broken. Do not add code that stops a drawing for that setting. In return the home animation always shows its pause button, and new motion must stay small and slow. Only page scrolling and hover fades still follow the setting.
- Four type sizes only: 56 px page titles, 32 px section titles, 21 px leads and card titles, 17 px everything else. Never smaller text. (The home headline is 52 px, and 32 px on phones, so that each sentence fits on a line.)
- Prefer tables for lists of facts.
- Spacing is kept fairly tight so that more fits on a screen: the owner asked on 2026-12-04 for less space under the menu bar (48 px above a page title, 36 px on phones) and between the blocks of every page (sections 72 px, short bands 64 px, 48 px on phones; table rows 12 px). Do not go back to the earlier, airier values (104 px, 96 px), and give a new block the same spacing as its neighbours.
- The whole site is in English: pages, data files, news titles and news text. The owner asked on 2026-12-04 for all Korean to be removed, so do not add Korean text, including Korean names beside English ones. Korean remains only in `redirect_from` (old WordPress addresses, which must keep working), in README.md, the owner's manual, which is not published, in the handbook page (see "Handbook" below), which is written for students in Korea, and in the "How to apply" block at the top of the Join page (see "Join page"), which the owner asked on 2026-12-05 to have in Korean. When the owner gives you Korean text for a news post, translate it.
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

Body in Markdown. Images go in `assets/img/news/<slug>/1.jpg, 2.jpg, ...`, resized to at most 1600 px on the long side, JPEG quality about 82, EXIF removed (phone photos carry GPS data). Reference them as `![]({{ '/assets/img/news/<slug>/1.jpg' | relative_url }})`. ASCII file names only. Two portrait photos can sit side by side: put two `<img src="{{ '...' | relative_url }}" alt="...">` in a `<div class="pair">` (see the ASBA 2026 post); otherwise each photo is full width.

**Add a publication.** Run `python3 scripts/add_publication.py <DOI>` and insert the printed entry at the correct place in `_data/publications.yml` (newest first). Then mark the PI as `<b>J. Shin</b>` (only the PI; there is another J. Shin in the 2025 KSBB Journal paper), `#` for equal contribution, `*` for corresponding author, and italicize species names in the title with `<i></i>`. Always take journal, volume, pages and year from Crossref, never from memory. Keep about five `selected: true` entries; they appear on the home page, newest first, and should include at least one from before 2023 (the owner asked for this on 2026-12-29).

**Publications year bars.** Above the list on `publications.html` there is a strip of bars, one per year, each as tall as that year's number of papers (the owner asked on 2026-12-04 for something interactive that takes little room; it replaced the row of year links). The bars and the sentence "40 papers since 2015." are worked out from `_data/publications.yml` when the site is built, so there is nothing to maintain when a paper or a new year is added. `assets/js/publications.js` adds the behaviour: pointing at a bar shows that year's count in the sentence, pressing a bar shows only that year's papers ("Show all years" brings the rest back), the total counts up once when the page opens, and the bar of the year being read is marked while the strip is stuck to the top. The strip is sticky only on screens at least 900 px wide and 700 px tall; up to 760 px wide only the first and last year are written under the bars. Without JavaScript each bar is a plain link to its year. Keep the bars gray with navy for the active one, and do not add a second chart or more controls to this page.

**People.** Edit `_data/people.yml`. Under each member the page shows name, role and "Since ...", plus an optional `note` (for example a fellowship program). Do not list research teams or lab duties such as "lab manager": the owner asked for them to be removed on 2026-12-04. Photos go in `assets/img/people/` as 3:4 portrait JPGs, 600 x 800, EXIF removed, with some space above the hair; start from the original photo rather than a face crop. When someone graduates, move them to `alumni` with `degree` and `next`.

**Lab life.** `lab-life.html` (`/lab-life/`, in the main menu next to Teaching since 2026-12-04, at the owner's request) shows the photos listed in `_data/gallery.yml`, in the order listed. Keep the newest first (owner's request, 2026-12-04): add a new photo at the top of the file, and leave photos without a date at the end. Each entry has `file`, `alt`, and an optional `date` and `title` that appear under the photo (the owner asked for a short date and title on 2026-12-04). Write the date as text ("Apr 2026") and keep the title to one short English line; only give a date you can confirm from the event or the photo. Photos go in `assets/img/gallery/`, at most 1600 px on the long side, EXIF removed.

**Teaching.** Edit `_data/teaching.yml`: each course has `name`, `level` and an optional `note` (course code, sections). Course names are in English; when the owner gives a Korean name, translate it and say that the English name is your translation.

**Research text.** Under each figure in `research.html` there is one short paragraph that states the concept of that area in two sentences or so. The owner asked on 2026-12-04 for the detailed version to be cut: do not list specific methods, model names (Evo 2, AlphaGenome), equipment or organisms there; the figures and the key papers carry the detail.

**Research figures** in `research.html` are drawings with ordinary text labels, laid out with flex and grid (classes `.fx`, `.flow`, `.tile`, `.group`, `.mini`, `.arr`, `.ov`; they are explained above "Research figures" in `assets/css/style.css`). There are no coordinates to maintain. Up to 900 px wide the pieces stack from top to bottom in the order they are written, so write each figure in reading order. Figure 1 follows the lab's own overview figure: three foundations, the engineered cell with sensor, transducer and actuator layers, five applications.

**Drawings (icons).** All drawings come from one file, `_includes/icon.html`, and are placed with `{% include icon.html name="systems" %}`. To add one, add a `{%- when "name" -%}` block there: a 96 x 96 drawing made of plain SVG shapes that use the classes listed at the top of that file (looks: `l`, `w`, `a`, `sa`, `thin`, `q`; motion: `d1` to `d8` for travelling dots, `m-spin`, `m-pulse`, `m-bob`, `m-slide`, `m-scan`, `m-draw`, `m-rise`). Keep the style of the set: thin navy lines, pale blue fills, blue only for the parts that move, one to three moving parts per drawing, slow loops. A drawing is paused only while it is off screen (script at the end of `_layouts/default.html`). It must still read as a still image, for the moment before it starts and for print. A `clipPath` id must be unique on a page.

**Home page animation.** The dark band at the top of `index.html` is drawn by `assets/js/hero.js` on a canvas: particles gather into four shapes in turn (a microbe, a ring of genome-scale data, a neural network, a DNA helix), matching the buttons Microbe, Measure, Learn, Build. The shapes are defined in `target()` in that file; timing is `HOLD`, particle count is `COUNT`. It stops when off screen and when paused with the button, which is always shown; it does not look at the reduce-motion setting. Without JavaScript the right-hand column is hidden. The headline is two short English sentences, each in its own `<span>` so that each stays on one line; keep it short. Nothing else stands beside it but the two buttons: the line with the lab and university name above it and the line "We combine systems biology, synthetic biology and AI." under it were removed at the owner's request on 2026-12-29; do not bring them back.

**Join page.** `join.html` has three parts, in the order the owner asked for on 2026-12-05. First "지원 방법" (how to apply), in Korean because it is for students in Korea: the page title, then the link to the handbook as a navy block (`.callout`), then the three steps. The navy block is meant to be hard to miss, so that students open the handbook before they write; do not shrink it back into a text link. Then "Open positions" and "Visit us", in English. The earlier intro ("Do research with us") and the line for international applicants were removed at the owner's request; do not bring them back. `korean: true` in the front matter loads the Korean web font, and `lang="ko"` is set on the Korean section only. Keep `id="apply"` on that section. "Visit us" shows an embedded Google map (an `<iframe>` in `join.html`; the search words in its address are the building's Korean name, percent-encoded) with text links to Google Maps, Naver Map and KakaoMap beside it. To move the pin, change the search words in all four addresses.

**Handbook.** `handbook.html` (`/handbook/`) is the guide for prospective students that the Join page links to. It is the one Korean page: the owner wrote it for students in Korea, and it says so at the top. Its text was copied on 2026-12-04 from the owner's Craft document (address in the comment at the top of the file); keep the owner's wording and change it only when asked. `lang: ko` in its front matter sets the page language and loads the Korean font. Its figures were not copied: the review paper is linked by DOI and the page points to Research for the drawings.

**Logo.** Since 2026-12-12 the header logo is an SVG that moves a little (the owner asked for a moving logo). `_includes/logo.html` holds it: still parts from `assets/img/logo/` (`letters.svg`: the six big letters s, s, y, n, L and "a with the stem of the b" as `#g1` to `#g6`, placed with `<use>` so that some can move; `strand.svg`: the duck and DNA line; `inner.svg`: the yellow DNA and its rungs), the ring of the "b" drawn inline as a navy circle with four yellow sectors, and a mask path along the centre of the duck line. The ring turns once every 30 s (`.logo-ring` in `style.css`; paused off screen like the drawings). The duck and DNA line draws in again and again, on every page (the owner asked on 2026-12-12 for it to keep repeating wherever the visitor is): every 10 s the mask draws the line in over about 1.2 s, holds it, then wipes it away from its start, and the yellow DNA fades in and out with it (`.logo-trace` and `.logo-inner` in `style.css`, pure CSS, paused off screen). Do not go back to drawing it only once per visit. While the line holds, three letters take turns, once a round: the y bounces (`.logo-y`), the L tips and swings back (`.logo-L`) and the ring of the b spins one extra turn (`.logo-whirl`). The owner asked on 2026-12-12 for the letters to move more actively than the first, 2.5 px wave, and said that not every letter needs to move; this livelier motion is an exception to "small and slow" for the logo only. The small DESIGN GENOME line under the letters was removed at the owner's request on 2026-12-12; do not bring it back. The same day it was also erased from the four picture versions of the logo: `logo.png` (`logo:` in `_config.yml`), `og-image.png` (the link-preview picture, `image:` in `_config.yml`), `favicon.png` and `apple-touch-icon.png`. A browser without CSS animation shows the logo complete. The parts were traced from `assets/img/logo.png` (1320 x 336) because the vector original in the owner's Dropbox could not be downloaded here; they match the PNG to within a pixel at its full size. `logo.png` stays: it is `logo:` in `_config.yml` for link previews. The header height in `style.css` (44 px, 40 px on phones) is the height of the drawing itself. If the logo is replaced, all three SVG files, the ring and the mask path must be made again from the new artwork.

## Redirects

Old WordPress URLs are kept alive with `redirect_from` in each post and page. Do not remove them. If you rename a page or post, add its old URL to `redirect_from`.
