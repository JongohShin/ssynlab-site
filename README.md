# SSyn Lab 홈페이지

전남대학교 시스템 및 합성생물학 연구실(SSyn Lab) 홈페이지 소스입니다. GitHub Pages가 이 폴더를 그대로 웹사이트로 만들어 줍니다. 별도 서버, 데이터베이스, 관리자 로그인이 없습니다.

기존 WordPress 사이트(Cafe24)의 뉴스 22건, Lab life 사진, 구성원 사진, 논문 40편을 2026년 11월 5일에 옮겨 왔습니다. 2026년 12월 4일에 디자인을 다시 손봤습니다: 첫 화면의 움직이는 그림, 움직이는 아이콘으로 그린 Research 그림, 세로 사각형 구성원 사진, 그리고 사이트 전체를 영어로 통일했습니다(한국 학생용 핸드북 페이지와, Join 페이지 맨 위의 "지원 방법"만 한국어). Join 페이지에 구글 지도를 넣고, Craft에 있던 핸드북을 사이트 안의 `/handbook/` 페이지로 옮겼습니다. 그 직전 상태는 상위 폴더의 `ssynlab-site_20261204_before-redesign.zip`에 있습니다.

## 폴더 구조

| 위치 | 내용 |
|---|---|
| `_posts/` | 뉴스 글. 파일 하나가 글 하나 (`YYYY-MM-DD-영문-이름.md`) |
| `_data/publications.yml` | 논문 목록 (최신순) |
| `_data/people.yml` | PI, 구성원, 졸업생 |
| `_data/teaching.yml` | 수업 목록 |
| `_data/gallery.yml` | Lab life 페이지의 사진 목록 |
| `_data/patents.yml` | 특허 목록 (비어 있으면 화면에 안 나옴) |
| `_data/nav.yml` | 상단 메뉴 |
| `index.html`, `research.html`, `people.html`, `publications.html`, `news.html`, `teaching.html`, `join.html` | 각 페이지 |
| `handbook.html` | 연구실 및 대학원 진학 안내 핸드북 (한국어). Join 페이지 맨 위 "지원 방법"의 남색 상자에서 연결됨 |
| `lab-life.html` | Lab life 사진 페이지 (상단 메뉴, Teaching 옆) |
| `assets/img/` | 로고, 구성원 사진(`people/`), 뉴스 사진(`news/<글 이름>/`), Lab life 사진(`gallery/`) |
| `assets/files/` | CV 등 내려받을 파일 |
| `assets/css/style.css` | 디자인 (색, 글자 크기, 아이콘의 움직임) |
| `assets/js/hero.js` | 첫 화면 위쪽의 움직이는 그림 (미생물, 오믹스 데이터, 신경망, DNA) |
| `assets/js/publications.js` | Publications 위쪽 연도 막대의 동작 (연도별 편수 보기, 한 해만 골라 보기) |
| `_includes/icon.html` | Research 그림과 홈 카드에 쓰는 아이콘 28개 |
| `scripts/add_publication.py` | DOI로 논문 항목 만들기 |
| `CLAUDE.md` | Claude 등 AI가 이 사이트를 고칠 때 따르는 규칙 (디자인 원칙, 작업 순서, 올리는 방법) |
| `HISTORY.md` | 언제 무엇을 왜 바꿨는지의 기록과, 아직 남은 일 |
| `AGENTS.md` | Claude가 아닌 다른 AI 도구가 열었을 때 `CLAUDE.md`를 읽으라고 알려 주는 짧은 안내 |

## 자주 하는 수정

가장 쉬운 방법은 Claude에게 이 폴더를 열어 주고 "KSBB 발표 뉴스 추가해줘, 사진은 이거"처럼 부탁하는 것입니다. 직접 고칠 때는 아래처럼 하면 됩니다.

| 하고 싶은 것 | 고칠 곳 |
|---|---|
| 뉴스 추가 | `_posts/`에 새 `.md` 파일. 기존 글 하나를 복사해 앞부분(`title`, `date`, `event_date`, `summary`, `type`)과 본문만 바꾸기. 제목과 본문은 영어로 씁니다. 사진은 `assets/img/news/<글 이름>/`에 넣기. 세로 사진 두 장은 `<div class="pair">` 안에 `<img>` 두 개로 넣으면 나란히 보임 (예: ASBA 2026 글) |
| 논문 추가 | `python3 scripts/add_publication.py <DOI>` 결과를 `_data/publications.yml` 맨 위에 붙이고, 본인 이름에 `<b></b>`, 공동1저자 `#`, 교신 `*` 표시. Publications 위쪽의 연도 막대와 "40 papers since 2015." 문장은 이 목록에서 자동으로 계산되므로 따로 고칠 것이 없습니다 |
| 홈 화면 대표 논문 바꾸기 | `publications.yml`에서 `selected: true`를 옮기기 (5편 정도 권장, 2023년 이전 논문도 포함) |
| 구성원 추가, 졸업 | `_data/people.yml`. 사진은 `assets/img/people/`에 세로 3:4 JPG (600 x 800). 얼굴만 크게 자르지 말고 머리 위 여백과 어깨가 보이는 증명사진 그대로 넣기. 이름 밑에는 `role`, `since`와, 있으면 `note`(예: 지원 프로그램)가 나옴. 연구 팀과 lab manager 같은 역할은 적지 않음 |
| 수업 추가 | `_data/teaching.yml` 맨 위에 학기 추가 (`name` 과목명, `note` 과목 코드나 분반, `level`) |
| CV 교체 | `assets/files/CV_Jongoh_Shin.pdf`를 같은 이름으로 덮어쓰기 |
| Lab life 사진 추가 | 사진을 `assets/img/gallery/`에 넣고 `_data/gallery.yml`의 **맨 위**에 항목 추가(최근 사진이 위에 오도록, 날짜 없는 사진은 맨 아래). `date`(예: "Apr 2026")와 `title`(짧은 영어 한 줄)을 쓰면 사진 밑에 표시됨. 둘 다 생략 가능. 긴 변 1600 px 이하, 위치 정보(EXIF) 제거 |
| 핸드북 내용 고치기 | `handbook.html`. Craft 문서(jongoh.craft.me/KPrkQX2p7L9d39)를 2026년 12월 4일에 옮긴 것이라, Craft 쪽을 고쳐도 사이트에는 반영되지 않습니다. 한쪽만 쓰는 것을 권장 |
| 지원 방법 고치기 | `join.html` 맨 위의 한국어 부분(제목, 핸드북으로 가는 남색 상자, 1·2·3 단계). 그 아래 "Open positions"와 "Visit us"는 영어 |
| 지도 위치 바꾸기 | `join.html`의 "Visit us" 부분. 지도와 링크 주소 안의 검색어(건물 이름)를 바꾸기 |
| 로고 교체 | 헤더 로고는 2026년 12월 31일에 바꾼, 움직이는 SVG입니다(`_includes/logo.html`, `assets/js/logo.js`, `assets/img/logo/letters.svg`). 모든 페이지에서 6초마다 노란 가닥과 남색 가닥이 이중나선으로 꼬여 오리가 되고, 오리가 멈춰 있는 동안 y가 통통 튀고, L이 기울었다 돌아오고, b의 고리가 열려 한 바퀴 돕니다. 속도나 그림을 바꾸려면 여러 파일을 함께 고쳐야 하니 Claude에게 맡기기. 링크 미리보기와 탭 아이콘용 그림은 `assets/img/`의 `logo.png`, `og-image.png`, `favicon.png`, `apple-touch-icon.png` |

GitHub 웹사이트에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit 하면 1~2분 뒤 사이트에 반영됩니다.

## 기록과 지침 (다른 세션이나 다른 AI에게 맡길 때)

이 폴더만 열어 주면 이전 대화를 몰라도 사이트를 이어서 관리할 수 있도록, 필요한 내용을 문서 네 개에 나눠 적어 두었습니다. 네 문서 모두 웹사이트에는 나오지 않고(`_config.yml`의 `exclude`), GitHub 저장소에서는 공개로 보이므로 개인적인 내용은 적지 않습니다.

| 문서 | 읽는 사람 | 내용 |
|---|---|---|
| `README.md` (이 문서) | 교수님 | 폴더 구조, 자주 하는 수정, 도메인 설정. 한국어 |
| `CLAUDE.md` | AI | 지켜야 할 규칙. 디자인 원칙과 그렇게 정한 날짜, 작업 순서(고치기, 미리보기 확인, 보여 드리기, "올려줘" 뒤에 올리기), 빌드와 올리는 명령 |
| `HISTORY.md` | AI와 교수님 | 날짜별 변경 기록(무엇을, 왜, 어느 커밋), 지금 상태, 남은 일 |
| `AGENTS.md` | Claude가 아닌 AI 도구 | `CLAUDE.md`를 먼저 읽으라는 안내 |

- Claude Code는 이 폴더에서 시작하면 `CLAUDE.md`를 자동으로 읽습니다. 상위 폴더(`__Homepage`)에서 시작한 경우를 위해 그곳에도 이 폴더를 가리키는 짧은 `CLAUDE.md`를 두었습니다.
- 다른 도구에 맡길 때는 "이 폴더의 `CLAUDE.md`와 `HISTORY.md`를 먼저 읽고 작업해줘"라고 한 줄 덧붙이면 됩니다.
- AI는 사이트를 고칠 때마다 `HISTORY.md`에 기록을 남기고, 원칙이 바뀌면 `CLAUDE.md`를 고치도록 되어 있습니다. 기록이 빠진 것 같으면 "히스토리에 적어줘"라고 하면 됩니다.

## 공개와 도메인 (2026년 12월 4일 연결)

### 1. 사이트가 있는 곳

- 주소: https://www.ssynlab.net. `ssynlab.net`(www 없음)과 예전 임시 주소 `jongohshin.github.io/ssynlab-site`도 이 주소로 넘어옵니다.
- 저장소: https://github.com/JongohShin/ssynlab-site (공개). 무료 계정은 공개 저장소에서만 Pages를 쓸 수 있습니다. 폴더 전체가 공개되므로 개인 서류는 이 폴더에 넣지 마세요.
- GitHub 설정(Settings > Pages): `main` 브랜치의 `/ (root)`, Custom domain `www.ssynlab.net`, Enforce HTTPS 켬.
- 폴더 맨 위의 `CNAME` 파일(`www.ssynlab.net` 한 줄)이 도메인을 정합니다. **지우거나 고치지 마세요.** `_config.yml`의 `baseurl`은 `""`입니다.
- 이 Mac의 폴더가 원본입니다. 고친 뒤에는 `git add -A`, `git commit -m "무엇을 바꿨는지"`, `git push`로 올립니다(Claude에게 "올려줘"라고 해도 됩니다). GitHub 웹에서 직접 고쳤다면 이 폴더에서 `git pull`로 받아 와야 서로 어긋나지 않습니다.
- 커밋에는 개인 이메일 대신 GitHub의 비공개용 주소(`...@users.noreply.github.com`)를 쓰도록 이 폴더에만 설정해 두었습니다.
- 예전 WordPress 주소는 자동으로 넘어갑니다. 예전 뉴스 글 주소, `/papers/`, `/lecture/`, `/contact/`, `/photo/`는 새 페이지로 연결되게 해 두었습니다.

### 2. 도메인(DNS) 설정

도메인은 Cafe24에 등록되어 있고 네임서버도 Cafe24입니다(`ns1.cafe24.com` 등). 네임서버는 그대로 두고 레코드만 바꿨습니다.

화면: 카페24 호스팅센터(hosting.cafe24.com) 로그인 > **나의 서비스 관리 > 도메인 관리 > DNS 관리** > `ssynlab.net` 선택. 종류별로 **호스트IP(A 레코드) 관리**, **별칭(CNAME) 관리**, **메일서버(MX) 관리**, **SPF 관리**, **TXT 관리**가 있고, 줄을 고른 뒤 [수정]·[삭제]를 누르거나 [A 레코드 추가]·[CNAME 추가]로 새 줄을 만듭니다. 바꾼 값은 30분~1시간 안에 반영된다고 안내되어 있습니다(12월 4일에는 몇 분 만에 반영).

| 종류 | 호스트 | 지금 값 | 바꾸기 전 값 |
|---|---|---|---|
| A | `ssynlab.net` | `185.199.108.153` (GitHub) | `112.175.246.100` (Cafe24 호스팅 서버) |
| CNAME | `www.ssynlab.net` | `jongohshin.github.io` | `ssynlab.net` |
| CNAME | `*.ssynlab.net` | `ssynlab.net` | 같음 (고를 수 없는 줄) |
| MX | `ssynlab.net` | `10 uws8-wpm-091.cafe24.com` | 같음 |
| TXT (SPF) | `ssynlab.net` | `v=spf1 ip4:112.175.246.100 ~all` | 같음 |

알아 둘 점입니다.

- **A 레코드는 하나만 들어갑니다.** GitHub는 네 개(`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`)를 권하지만, Cafe24는 호스팅 계정에 연결된 도메인의 루트 도메인에 한 줄만 두게 합니다([수정]만 되고 추가는 안 됨). `www`는 CNAME이라 네 주소를 모두 쓰고, `ssynlab.net`은 `www`로 넘기는 일만 하므로 지장은 없습니다. 호스팅 연결이 풀린 뒤 추가가 되면 나머지 세 개를 넣습니다.
- **`*.ssynlab.net` 줄은 지울 수 없습니다.** Cafe24 호스팅 연결이 만든 줄로 보입니다. 이 줄 때문에 `아무이름.ssynlab.net`이 전부 GitHub로 향합니다. 도메인 인증을 하지 않으면 다른 GitHub 사용자가 자기 사이트에 그 주소를 붙일 수 있는데, 2026년 12월 4일에 인증을 마쳐서 지금은 막혀 있습니다(아래 3의 1번). 호스팅을 해지한 뒤 이 줄이 없어졌는지 확인합니다.
- @ssynlab.net 메일은 쓰지 않으므로(2026년 12월 확인) MX와 SPF는 사이트와 무관합니다.
- 화면 이름과 제약은 Cafe24 도움말(help.cafe24.com "DNS 관리 메뉴 상세 가이드")과 2026년 12월 4일의 실제 화면 기준입니다. GitHub의 주소 네 개는 docs.github.com "Managing a custom domain for your GitHub Pages site"에 있습니다.

### 3. 남은 일

1. **도메인 인증: 완료 (2026년 12월 4일 확인).** GitHub 계정(프로필 사진 > Settings > Pages)에 `ssynlab.net`이 인증된 도메인으로 등록되어 있어, 다른 GitHub 계정은 `ssynlab.net`과 그 아래 주소(`이름.ssynlab.net`)를 쓸 수 없습니다. 인증에 쓴 TXT 레코드(`_github-pages-challenge-JongohShin`)는 Cafe24의 **TXT 관리**에 **계속 남겨 두어야** 합니다. 지우면 인증이 풀립니다.
2. 구글 서치 콘솔과 네이버 서치어드바이저에 `https://www.ssynlab.net/sitemap.xml`을 제출합니다.
3. 며칠 문제없으면 Cafe24 **호스팅**만 해지합니다. **도메인(ssynlab.net) 등록은 유지**해야 하고, 도메인 연장도 계속 Cafe24에서 합니다. 해지 전에 WordPress 백업(`wordpress_backup_20261105`)이 있는지 확인하세요.
4. 호스팅을 해지하거나 도메인 연결을 해제한 **직후에 DNS 관리 화면을 다시 봅니다.** 호스팅 연결이 만든 줄이 함께 정리될 수 있으므로, 위 표의 A 레코드와 `www` CNAME이 남아 있는지 확인하고 없어졌으면 다시 넣습니다. `*.ssynlab.net` 줄이 사라졌는지, A 레코드를 세 개 더 넣을 수 있는지도 이때 봅니다. MX와 SPF는 이때 지워도 됩니다.

## 내 컴퓨터에서 미리 보기 (선택)

Ruby가 설치되어 있다면 `bundle install` 후 `bundle exec jekyll serve`, 그다음 http://localhost:4000 을 엽니다. 꼭 필요하지는 않습니다. GitHub에 올리면 GitHub가 알아서 만듭니다.

macOS에 기본으로 들어 있는 Ruby(2.6)로는 설치되지 않습니다. Ruby 2.7 이상이 필요합니다. 이 Mac에는 2026년 12월 4일에 Homebrew로 Ruby 3.3을 설치해 두었으므로 이 폴더에서 `/opt/homebrew/opt/ruby@3.3/bin/bundle exec jekyll serve`로 실행하면 됩니다.

## 화면 크기

휴대폰, 태블릿, 데스크톱에서 모두 보이도록 만들었습니다. 휴대폰과 세로로 든 태블릿(폭 900 px 이하)에서는 상단 메뉴가 "Menu" 버튼으로 접히고, 표는 한 줄씩 카드처럼 쌓이며, 첫 화면은 움직이는 그림이 글 위로 올라가고, Research의 그림은 위에서 아래로 흐르는 형태로 바뀝니다. 그림은 기기의 "동작 줄이기" 설정(Windows에서는 "애니메이션 효과")과 상관없이 모든 방문자에게 움직입니다(2026년 12월 5일 결정). 홈 화면의 그림은 Build 버튼 옆의 일시정지 버튼으로 멈출 수 있습니다. 내용을 고친 뒤에는 브라우저 창을 좁혀서도 한 번 확인하세요.

## 아직 채울 것

- `_data/people.yml`의 `scholar`, `orcid`, `pubmed` 주소 (넣으면 People과 Publications에 링크가 생김)
- Lab life의 마지막 사진(모래 위 SSYN)은 찍은 날짜를 확인하지 못해 `date`가 비어 있음
- 핸드북 "왜 시간과 노력이 많이 들까요?"의 첫 항목 "멀티오믹스(Multi-omics) 연구"는 원문에 설명이 비어 있어 제목만 있음
- CV는 기존 사이트의 2025년 2월 버전. 최신본으로 교체 권장
