# HISTORY.md

What was done to the SSyn Lab website, when and why. The rules that follow from these decisions are in `CLAUDE.md`; this file is the record behind them. "The owner" is Prof. Jongoh Shin. Dates are Korea time.

How to keep it: add a new entry at the top of the log after every change (date, what, why, commit). Keep "Open items" true: add what is undecided or waiting on the owner, and remove what is settled.

## Where things stand (2027-01-01)

- The site is live at https://www.ssynlab.net, served by GitHub Pages from the `main` branch of https://github.com/JongohShin/ssynlab-site. HTTPS is enforced. `ssynlab.net`, `http://` and the old preview address `jongohshin.github.io/ssynlab-site` all forward to it.
- The domain is registered at Cafe24, which also runs its DNS. The owner changes DNS there; the records and their limits are in `README.md`, "공개와 도메인".
- The domain is verified in the owner's GitHub account (the Pages setting reports `protected_domain_state: verified`, and the `_github-pages-challenge-JongohShin` TXT record exists). Other GitHub accounts therefore cannot attach `ssynlab.net` or a subdomain of it to their own site, although the wildcard record `*.ssynlab.net` still exists at Cafe24. That TXT record must stay.
- The old WordPress site still exists on the Cafe24 hosting account but no longer receives visitors. Its 44 old addresses forward to the matching new pages through `redirect_from`.
- Content: 24 news posts (as of 2026-12-12), 41 papers (2015 to 2027), the PI and the current members, Teaching back to earlier semesters, 9 Lab life photos, the Korean handbook.

## Open items

Mention these when the work touches them. The owner has been told about each one, so do not press.

Hosting and search (the steps are in `README.md`, "공개와 도메인 > 3. 남은 일"):

1. Submit `https://www.ssynlab.net/sitemap.xml` to Google Search Console and Naver Search Advisor.
2. Cancel the Cafe24 hosting only, and keep the domain registration at Cafe24. Right after cancelling, look at the Cafe24 DNS screen: the root A record and the `www` CNAME must still be there (the hosting connection may take its records with it), the wildcard `*.ssynlab.net` should be gone, and GitHub's other three A records can be tried again.

Content the owner has not confirmed:

3. The course code of AI Biology (Fall 2026). The site says `BIO8023`; the owner's calendar says `BI08023` (with a zero). Left as it was.
4. English names that are the assistant's translations, not official ones: "AI Engineering Biology" (AI공학생물학), "Biology Laboratory 2" (생물실험2), and "CNU-Ajou University Joint Seminar of the Synthetic Biology Workforce Development Program" (전남대-아주대 합성생물학 인력양성사업 공동세미나) in the news post of 2026-12-04.
5. The postdoc's line "KAIST InnoCORE program" under People. Research teams and "lab manager" were removed at the owner's request; this note was kept and the owner was asked whether to drop it too.
6. The list "아직 채울 것" at the end of `README.md`: Scholar, ORCID and PubMed links, patents, the date of the last Lab life photo, one empty item in the handbook, a newer CV.

Not checked:

7. Publications year bars: every state was measured in the preview, but the motion itself (bars growing, the number counting up, smooth scrolling) was not watched, because the preview pane was not on screen. The owner was told and has not reported a problem.

## Log

### 2027-01-01 · Link previews show the logo

After the new logo went live it turned out that no page except the news posts with their own photo carried a picture for link previews (`og:image`), so a link sent in KakaoTalk or Slack came without the logo. GitHub Pages runs an old jekyll-seo-tag that reads only the image of the page itself and ignores `image:` at the top of `_config.yml`. The picture is now given to every page through `defaults` in `_config.yml`; a news post with its own `image:` keeps its photo. The owner was asked and said to fix and publish it ("고쳐서 올리기"). Commit: see the log of `main` ("Link previews: show the logo picture on every page").

### 2026-12-31 · New logo: two strands that twist into a double helix and become the duck

The owner wanted a new idea for the lab logo with synthetic biology in it, and kept the letters of the old one. The direction came from the owner in steps: two lines that recombine into the duck ("선 두개가 재조합되서 지금 오리 로고로 나오는걸로"), yellow and navy at half and half, and DNA that shows from the twist alone, without rungs ("빗금 없이도 DNA로 볼 수 있도록"). No. 18 of the drafts was chosen, with moving letters like the logo before it, and a round of 6 s after seeing 12, 9 and 6 s ("6초로 올리기").

- `_includes/logo.html`: the new duck as filled outlines; the ring of the "b" is plain navy now.
- `assets/js/logo.js` (new, loaded in `_layouts/default.html`): forms the duck out of two straight strands and takes it back, once a round.
- `assets/css/style.css`: the motion of the y, the L and the ring of the b, on the same round of 6 s. The slow 30 s turn of the ring and the drawn-in line are gone.
- `logo.png`, `og-image.png`, `favicon.png` and `apple-touch-icon.png` show the new logo, at the same size and place as before. `strand.svg` and `inner.svg` (the old duck) were removed; they are in the git history.
- Checked before publishing: the new code ran on the live home page in the owner's Chrome (in that tab only) at desktop width.
- The owner's Dropbox working copy needs a `git pull` before it is used again, because this was published from the cloud.
- Commit: see the log of `main` ("New logo: double-helix duck, animated").

### 2026-12-29 · People: Hyunji Kim and Chaeeun Kim moved to Graduate students

The owner asked for both to be moved from Undergraduate researchers to Graduate students, with March 2027 as the date ("Graduate students로 옮겨주고 March 2027 로 해주면 좋을 듯"). They stand after Seolmin Oh, with "Since March 2027" in the owner's wording (it was Fall 2025). Their role became "M.S. student (integrated B.S. and M.S.)", the wording Seolmin Oh already has; the owner did not give a role. Published together with the home page change below.

### 2026-12-29 · Home page: two lines removed from the top, older papers under Selected publications

The owner asked for the lines "Systems and Synthetic Biology Lab, Chonnam National University" and "We combine systems biology, synthetic biology and AI." to be taken off the home page, and for papers from before 2023 under Selected publications ("Selected publication에 2023 이전 논문도 넣어주면 좋을 듯"). The dark band now holds only the headline, the two buttons and the animation; the two CSS rules that only those lines used are gone. The page title in the browser tab and search results is unchanged, and so is the longer paragraph on Research that starts with similar words. One paper was marked `selected: true`, so the list has five: Microbiome 2021 (ageing and rejuvenation microbiome, the PI as co-first author). ACS Synthetic Biology 2019 was suggested too, and the owner left it out. The four already there stay. Commit: see the log of main ("Home: remove two hero lines, add a 2021 selected publication; People: two new graduate students").

### 2026-12-29 · Publications: KSBB Journal review added

The owner sent the PDF of the review "Engineering Next-generation Non-model Microbial Cell Factories through Synthetic Biology" (KSBB Journal 41, 393-404) and asked for it on the site under its English title ("해당논문 성과 (영어제목으로) 홈페이지 성과 업데이트 해줘"). It is the first entry of 2026 in `_data/publications.yml`; `#` marks the two equal first authors, both "J. Shin", and only the PI is bold. The issue comes out on 2026-12-31, and the owner chose to publish the entry before that ("지금 올려줘"). The details come from the publisher's PDF, not from Crossref, because the DOI link did not open yet on 2026-12-29; check it after the 31st. The total is now 41, with six papers in 2026. Commit: "Add publication: KSBB Journal review on non-model cell factories".

### 2026-12-20 · Publications: OMV review moved to 2027

The owner asked for "Engineering of bacterial outer membrane vesicles for biotechnological applications" (Biotechnology Advances 94, 109073) to be listed under 2027 ("홈페이지에 이 논문은 2027로 옮기는게 좋을거 같은데"), because volume 94 is the January 2027 issue. In `_data/publications.yml` its year became 2027 and it moved to the top of the list; nothing else in the entry changed. The Publications page now has a 2027 year and bar with this one paper, and 2026 keeps the other five. The total stays 40. Commit: "Publications: move OMV review to 2027".

### 2026-12-13 · ASBA 2026 post: talk photos, past tense

After the talk in Shenzhen the owner sent two photos of it and asked for the news photos to be updated ("홈페이지 뉴스 사진 업데이트좀"). Both are portraits, so they were put side by side under the text (`2.jpg`, at the podium with the slide on screen; `3.jpg`, at the podium), with the group photo kept below them. A small rule for this was added to the stylesheet (`.post-body .pair`, a two-column grid, also on phones). The photos were resized to 1600 px on the long side, JPEG quality 82, EXIF removed. "will give" became "gave". The link-preview picture (`image:`) stays the group photo, because a wide picture suits previews; the news list and home page show no thumbnails. Previewed in a cloud Chromium at desktop, 375 px and 320 px (no sideways scrolling). Commit: see the log of main ("News: ASBA 2026 talk photos").

### 2026-12-12 · DESIGN GENOME removed from the logo pictures too

The owner asked for every logo on the site that still carried DESIGN GENOME to be changed as well ("연구실 홈페이지에 디자인 지놈 저거 포함된 로고가 있으면 그것도 바꿔줘"). Four pictures had it: `assets/img/logo.png` (the logo for search engines), `og-image.png` (the picture shown when a link to the site is shared), `favicon.png` (the browser tab icon) and `apple-touch-icon.png` (the phone home-screen icon). In each, only the small DESIGN GENOME letters were painted over with the background (found as separate shapes on that line, right of the y); nothing else moved, so the logo stays where it was in each picture. Messengers and browsers keep old previews and tab icons for a while, so the change can take time to show there. Commit: see the log of main ("Logo pictures: remove DESIGN GENOME").

### 2026-12-12 · Header logo: DESIGN GENOME removed; three letters move while the line holds

Right after the repeating logo went live, the owner asked for the letters to move while the duck and DNA line stand still ("오리dna선이 안움직이는 시간동안은 글씨에 애니메이션 줘도 될 듯"). A first try, a small wave through all the letters, was shown in a preview and not published: the owner asked for the DESIGN GENOME line to be removed, and for livelier motion that need not involve every letter. The big letters were split out of `base.svg` into `letters.svg` (`#g1` to `#g6`), placed with `<use>`, and `base.svg` (which then held only DESIGN GENOME) was deleted. In each 10 s round, while the line holds, the y bounces twice (about 2.5 s in), the L tips back and swings upright (about 3.6 s in), and the ring of the b spins one extra turn (about 5 s in). Commit: see the log of main ("Header logo: drop DESIGN GENOME; y, L and b move while the line holds").

### 2026-12-12 · Header logo: the drawing now repeats on every page

After the moving logo went live, the owner asked for its animation to keep repeating, whichever page the visitor is on ("랩로고 애니메이션은 계속 반복되면 좋을거 같은데 어느 페이지에 있든"). The once-per-session script in `header.html` is gone; the mask on the duck and DNA line is now always on, and a 10 s CSS loop draws the line in (about 1.2 s), holds it, wipes it away from its start (about 1.1 s) and starts again, with the yellow DNA fading in and out alongside. The ring still turns once every 30 s. Everything pauses while the header is off screen. Commit: see the log of main ("Header logo: repeat the drawing on every page").

### 2026-12-12 · Teaching lead line removed; header logo made to move

The owner asked to remove the line "Courses taught by Jongoh Shin at Chonnam National University, from general biology to AI for biology." from the Teaching page, and asked whether the lab logo could move.

- `teaching.html`: the lead paragraph is gone. The page head keeps its usual spacing (as on People, which has no lead either).
- Header logo: now an SVG (`_includes/logo.html`, `assets/img/logo/base.svg`, `strand.svg`, `inner.svg`) instead of `logo.png`. The vector original (`__Homepage/로고/원본.pdf` in the owner's Dropbox) could not be downloaded in the cloud session, so the parts were traced from `logo.png`; at full size they differ from the PNG by under a pixel along the edges. The ring of the "b" is redrawn as a circle with four yellow sectors at the angles measured from the PNG, clipped at the stem of the b so that it can turn behind it.
- Motion, as the assistant proposed and showed the owner in a preview before publishing: on the first page of a browser session the duck and DNA line draw themselves in (1.1 s) and the yellow DNA fades in; on every page the ring of the "b" turns once every 30 s, paused while the header is off screen. Later pages in the same session do not replay the drawing, so that it does not repeat on every click. Without JavaScript the logo is complete and only the ring turns.
- `logo.png` stays as the link preview logo (`logo:` in `_config.yml`).
- Previewed in a cloud Chromium (the owner's Mac was not used): desktop, 375 px, 901 px header, and no sideways scrolling at 320 px on every page. The owner's Dropbox working copy needs a `git pull` before the next local edit.
- Commit: see the log of `main` ("Teaching: remove lead line; header: animated SVG logo").

### 2026-12-12 · ASBA 2026 post: group photo added

The owner asked, the same afternoon, for the conference group photo to be added to `_posts/2026-12-12-asba-2026.md`, and confirmed that a photo showing the other attendees is fine. The photo from the owner's Dropbox (2060 x 1150, no EXIF) was resized to 1600 x 893 and saved as `assets/img/news/asba-2026/1.jpg`. It is under the bullet points and is the post's `image:`. No visible caption, as in the other posts; the alt text is "ASBA 2026 group photo". The body still says "will give" (open item 8).

### 2026-12-12 · News: 6th ASBA Annual Conference, written before the talk

The owner asked for a news post announcing the invited talk at the 6th ASBA Annual Conference (Shenzhen, China, Dec 12 to 16, 2026), to be published before the talk on Dec 13, with no photos yet. Post `_posts/2026-12-12-asba-2026.md`.

- Session and time (S08 Digital Models and Data-driven Design, Sunday Dec 13, 13:50 to 14:00) and the talk title are from the owner's scan of the printed programme. Venue and host are from the invitation letter.
- Dates are Dec 12 to 16, as the owner gave them and as in the invitation letter; the printed programme's cover says 10 to 16 December.
- The title has no tense ("Invited talk at ...") so that it can stay after the talk. The body says "will give".
- No `image:` and no photos. A hidden comment in the post says where they go (`assets/img/news/asba-2026/`). The owner will add them after the talk (open item 8).
- The owner asked for no middle dot (U+00B7) in the text of this post.

### 2026-12-10 · Patents on the Publications page

The owner sent three Google Patents links and asked for them on the site. They went into `_data/patents.yml`, which feeds the Patents section at the bottom of the Publications page (hidden while the list was empty). Newest first; inventors as on Google Patents, abbreviated like the papers, PI in bold:

- US 12,389,907 B2 (granted 2025-08-19, KAIST), nematicidal compounds against *Bursaphelenchus xylophilus*.
- WO 2025/171112 A2 (published 2025-08-14, University of California), growth media formulation. Not granted, so its status reads "Published application".
- US 11,525,122 B2 (granted 2022-12-13, KAIST), microorganisms with enhanced carbon monoxide availability.

The year shown is the grant year, or the publication year for the application. `publications.html` now links a patent's title to its Google Patents page when the entry has a `url`, as paper titles link to their DOI. Patents was taken off the "아직 채울 것" list in README.md. No local Jekyll build: Ruby 3.3 is no longer at `/opt/homebrew/opt/ruby@3.3` on the owner's Mac; the section was previewed by inserting the same markup into the live Publications page.

### 2026-12-10 · EBKU meeting report linked in the March 2026 UK-Korea Engineering Biology post

In `_posts/2026-03-23-uk-korea-engineering-biology-2026.md`, at the owner's request:

- Added a bullet linking the EBKU report "Second Annual Meeting of the Engineering Biology Korea UK (EBKU) partnership" (https://www.ebku.org/en/news/second-annual-meeting-korea-2026).
- Added a bullet saying that Chonnam National University was welcomed as a new partner of the EBKU partnership at this meeting (the EBKU page names it among the new partners).
- Fixed the typo "Dajeon" to "Daejeon".
- The EBKU page gives Mar 24 to 27, 2026; the post says Mar 23 to 26. The owner chose to keep the post's own dates.

### 2026-12-05 · Join page: how to apply first, in Korean, with the handbook link made prominent

The owner asked to delete the "Do research with us" part and the "International applicants" line, to move "How to apply" to the top and write it in Korean, and to highlight the link to the handbook (연구실 및 대학원 진학 관련 안내) so that the students concerned notice it and open it.

- `join.html`: the page now starts with "지원 방법" as its title, then the handbook link as a navy block with a white "핸드북 읽기" pill (the whole block is the link), then the three steps in Korean (email with the subject "[SSyn Lab 지원] 이름, 지원 과정", documents, meeting). "Open positions" and "Visit us" follow, unchanged and in English.
- The Korean wording of the steps is the assistant's translation of the earlier English text; the owner has not edited it.
- `korean: true` in the page's front matter loads the Korean web font (`_layouts/default.html`); `.callout` is new in `assets/css/style.css`.
- `handbook.html`: its English note said that the English guide is on the Join page; it now says that open positions and the address are there.
- The menu item is still "Join us" and the page's browser title is still "Join the lab".

### 2026-12-05 · Drawings move for every visitor

The owner opened the site in Edge on Windows and the drawings did not seem to move. Edge uses the same engine as Chrome, where they move; the only thing in the site that stopped every drawing at once was the visitor's "reduce motion" setting (`prefers-reduced-motion`), which on Windows is "Animation effects" (Settings > Accessibility > Visual effects) and is often off for speed or in remote desktop sessions. This was concluded from the code; it could not be tested on a Windows PC. Asked whether the drawings should move regardless of that setting, with the pause button kept, or stay still as before, the owner chose to make them move.

- `assets/css/style.css`: the reduce-motion block no longer stops the icons, hides the travelling dot on the arrows, or stops the year bars. It keeps instant page scrolling and no hover fades.
- `assets/js/hero.js`: no longer reads the setting. The animation always starts and the pause button is always shown.
- `assets/js/publications.js`: the total always counts up; only the smooth scroll back to the list still follows the setting.
- Rule added to `CLAUDE.md`, "Design rules". What is given up: a visitor who turned motion off on purpose now sees small, slow loops, and can pause only the home animation.
- If the owner still sees no motion on that PC after this is published, the cause is something else and needs a look on that machine (first check whether the pause button beside "Build" is there).

### 2026-12-04 · Records for later sessions and other agents (pushed 2026-12-05)

The owner asked that the guidance and the history be saved in this folder so that another session or agent can manage the site easily.

- New: this file, and `AGENTS.md`, which points other agents to `CLAUDE.md`.
- `CLAUDE.md` gained "Working with the owner", "Build, preview, publish" and "Keeping the records". The old step "commit when you finish" was replaced: commits and pushes wait for the owner's word.
- `README.md` (Korean) explains the four note files and how to hand the folder to an assistant.
- `_config.yml` excludes `AGENTS.md` and `HISTORY.md` from the website.
- The parent folder `__Homepage` (outside the repository) got a short `CLAUDE.md` that sends a session started there to this folder.
- Found while checking: the domain is now verified on GitHub (see "Where things stand"). `README.md` was updated to say so.

### 2026-12-04 · Tighter spacing (`742a199`, `5e76da8`)

The owner sent a screenshot of the People page and asked for less space between the menu bar and the page title, then for "a little more", then for less space between the blocks of every page "to raise the amount of information".

- Above a page title: 104 px, then 64, then 48 (phones: 64, then 48, then 36). Applied to every page title, including news posts, so that titles do not jump when moving between pages.
- Between blocks, about a quarter less everywhere: sections 96 to 72 px, short gray bands 88 to 64, phone sections 64 to 48, under a page title 56 to 40, table rows 16 to 12, between papers 24 to 20, between publication years 48 to 36, People group titles 64 to 48, People photo rows 40 to 32, plus the matching inline values in the page files.
- Pages became 3 to 10 percent shorter at 1024 px wide (News and Teaching the most).
- Left alone: the dark hero on the home page, the padding inside the Research figures, the type sizes.

### 2026-12-04 · People photos with slightly rounded corners (`a9a916a`)

The owner asked for the photos to be rounded a little. People photos went from 4 px to 12 px corners (8 px for the small photos on phones). "Photos" was read as the People photos; Lab life photos (20 px) and news photos (16 px) were already round and were not touched. Earlier the same day the owner had asked for almost square corners and no circles, so keep it at "a little".

### 2026-12-04 · Publications: year bars (`142897e`)

The owner asked for an idea for Publications that is interactive and animated without taking much room. The assistant proposed a strip of bars in place of the row of year links, with the year in view marked while scrolling; the owner said to build it.

- One bar per year, as tall as that year's number of papers, worked out from `_data/publications.yml` at build time. The sentence above reads "40 papers since 2015."
- `assets/js/publications.js`: pointing at a bar shows that year's count; pressing a bar shows only that year ("Show all years" undoes it); the total counts up once on load; on screens at least 900 px wide and 700 px tall the strip sticks to the top and marks the year being read.
- Up to 760 px wide only the first and last year are written under the bars. Without JavaScript each bar is a plain link to its year. At first the motion was off for visitors with reduced motion; that changed on 2026-12-05 (see above).
- Decisions made while testing: each link fills its whole column so that a press between two bars still lands on one; whether the strip is stuck is read from its position on scroll rather than from an IntersectionObserver; the count-up ends on the real total by a timer even if the browser draws no frames.
- The strip is about 50 px taller than the row of links it replaced.

### 2026-12-04 · News: CNU-Ajou joint seminar (`57b3704`)

The owner sent the poster of the 전남대-아주대 합성생물학 인력양성사업 공동세미나 (2026-12-04, Chonnam National University) and asked for a news post. Post `_posts/2026-12-04-cnu-ajou-joint-seminar-2026.md` with the poster as its image. The talk title is taken from the poster; the English name of the event is a translation (open item 4).

### 2026-12-04 · Research text shortened (`729e72b`)

The owner quoted the two paragraphs of the AI area, which named specific models and methods, and said that this much detail is not needed: describe the concept only, briefly. Each of the three areas now has one paragraph of two sentences. The AI card on the home page was shortened to match. Rule in `CLAUDE.md`, "Research text".

### 2026-12-04 · People, Teaching, Lab life (`a8625cf`)

- People photos got a thin gray line (1 px). The owner asked what a border would look like; the assistant recommended thin and gray, because most photos are ID photos with a white background.
- The owner asked for the team of every student and the label "lab manager" to be removed. Under a name the page now shows role, "Since ...", and an optional `note`.
- Teaching, Fall 2026: added "AI Engineering Biology" (GR26492, graduate) at the owner's request, and "Biology Laboratory 2" (CLT0092) after the owner asked to check their calendar for the lab course. Codes come from the owner's Google Calendar.
- Lab life: newest photos first, at the owner's request. Photos without a date stay last.

### 2026-12-04 · Domain connected (`818fd13`)

The owner said that @ssynlab.net mail is not used and asked how to change the DNS at Cafe24, then changed it themself: root A record to `185.199.108.153`, `www` CNAME to `jongohshin.github.io`.

- Site side: the `CNAME` file (`www.ssynlab.net`), `baseurl: ""`, the custom domain in the Pages settings, HTTPS enforced. The certificate covers `www.ssynlab.net` and `ssynlab.net`.
- Checked afterwards: every page and file loads over HTTPS, nothing points at the preview address any more, and all 44 old WordPress addresses forward to the right new page.
- Limits found at Cafe24 while the domain is connected to the hosting account: only one root A record can exist (GitHub's other three could not be added), and the wildcard record `*.ssynlab.net` cannot be selected or deleted. One A record is enough here, because `www` is the main address and reaches GitHub through the CNAME.
- For a few minutes after the DNS change, before the site side was set, the domain showed GitHub's 404 page and a certificate warning.

### 2026-12-04 · First publish to GitHub (`399be35`, `13546da`, `d095464`)

With the owner's OK, Ruby 3.3 and the GitHub CLI were installed on the Mac, and the folder became a git repository pushed to a new public repository (free accounts need a public repository for Pages). The site was first shown at `jongohshin.github.io/ssynlab-site` with a temporary `baseurl`, so that the owner could look at it before touching the domain.

### 2026-12-04 · Redesign with the owner

Done before the first commit, so there are no commits for it. The site as it was before is in `ssynlab-site_20261204_before-redesign.zip` in the parent folder. The owner's decisions from that day are the dated notes in `CLAUDE.md`:

- Home: a dark band with a particle animation (microbe, ring of data, neural network, DNA helix) and a two-sentence headline.
- Research: figures drawn from small moving icons instead of text boxes. Lighter shades of the navy are allowed in drawings only.
- People: 3:4 portrait photos shown whole and small, not circles and not tight crops.
- The whole site in English, Korean names included. Korean stays only in the old addresses, `README.md` and the handbook.
- Handbook: copied from the owner's Craft document into `/handbook/`, the one Korean page, linked from Join.
- Join: an embedded Google map with links to Google Maps, Naver Map and KakaoMap.
- Lab life: moved into the main menu, with a short date and title under each photo.
- Four type sizes only, one accent color, every page usable from 320 px wide.

### 2026-11-05 to 2026-11-29 · Moved from WordPress

The content of the WordPress site at Cafe24 was moved into this Jekyll site: 22 news posts, the Lab life photos, the people photos and 40 papers, with `redirect_from` on every page and post so that old addresses keep working. Backups in the parent folder: `wordpress_backup_20261105.zip` (the WordPress original) and `ssynlab-site_20261105.zip`.
