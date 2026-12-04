# SSyn Lab 홈페이지

전남대학교 시스템 및 합성생물학 연구실(SSyn Lab) 홈페이지 소스입니다. GitHub Pages가 이 폴더를 그대로 웹사이트로 만들어 줍니다. 별도 서버, 데이터베이스, 관리자 로그인이 없습니다.

기존 WordPress 사이트(Cafe24)의 뉴스 22건, Lab life 사진, 구성원 사진, 논문 40편을 2026년 11월 5일에 옮겨 왔습니다. 2026년 12월 4일에 디자인을 다시 손봤습니다: 첫 화면의 움직이는 그림, 움직이는 아이콘으로 그린 Research 그림, 세로 사각형 구성원 사진, 그리고 사이트 전체를 영어로 통일했습니다(한국 학생용 핸드북 페이지만 한국어). Join 페이지에 구글 지도를 넣고, Craft에 있던 핸드북을 사이트 안의 `/handbook/` 페이지로 옮겼습니다. 그 직전 상태는 상위 폴더의 `ssynlab-site_20261204_before-redesign.zip`에 있습니다.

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
| `handbook.html` | 연구실 및 대학원 진학 안내 핸드북 (한국어). Join 페이지 "How to apply"에서 연결됨 |
| `lab-life.html` | Lab life 사진 페이지 (상단 메뉴, Teaching 옆) |
| `assets/img/` | 로고, 구성원 사진(`people/`), 뉴스 사진(`news/<글 이름>/`), Lab life 사진(`gallery/`) |
| `assets/files/` | CV 등 내려받을 파일 |
| `assets/css/style.css` | 디자인 (색, 글자 크기, 아이콘의 움직임) |
| `assets/js/hero.js` | 첫 화면 위쪽의 움직이는 그림 (미생물, 오믹스 데이터, 신경망, DNA) |
| `_includes/icon.html` | Research 그림과 홈 카드에 쓰는 아이콘 28개 |
| `scripts/add_publication.py` | DOI로 논문 항목 만들기 |
| `CLAUDE.md` | Claude가 이 사이트를 고칠 때 따르는 규칙 |

## 자주 하는 수정

가장 쉬운 방법은 Claude에게 이 폴더를 열어 주고 "KSBB 발표 뉴스 추가해줘, 사진은 이거"처럼 부탁하는 것입니다. 직접 고칠 때는 아래처럼 하면 됩니다.

| 하고 싶은 것 | 고칠 곳 |
|---|---|
| 뉴스 추가 | `_posts/`에 새 `.md` 파일. 기존 글 하나를 복사해 앞부분(`title`, `date`, `event_date`, `summary`, `type`)과 본문만 바꾸기. 제목과 본문은 영어로 씁니다. 사진은 `assets/img/news/<글 이름>/`에 넣기 |
| 논문 추가 | `python3 scripts/add_publication.py <DOI>` 결과를 `_data/publications.yml` 맨 위에 붙이고, 본인 이름에 `<b></b>`, 공동1저자 `#`, 교신 `*` 표시 |
| 홈 화면 대표 논문 바꾸기 | `publications.yml`에서 `selected: true`를 옮기기 (4편 권장) |
| 구성원 추가, 졸업 | `_data/people.yml`. 사진은 `assets/img/people/`에 세로 3:4 JPG (600 x 800). 얼굴만 크게 자르지 말고 머리 위 여백과 어깨가 보이는 증명사진 그대로 넣기 |
| 수업 추가 | `_data/teaching.yml` 맨 위에 학기 추가 (`name` 과목명, `note` 과목 코드나 분반, `level`) |
| CV 교체 | `assets/files/CV_Jongoh_Shin.pdf`를 같은 이름으로 덮어쓰기 |
| Lab life 사진 추가 | 사진을 `assets/img/gallery/`에 넣고 `_data/gallery.yml`에 항목 추가. `date`(예: "Apr 2026")와 `title`(짧은 영어 한 줄)을 쓰면 사진 밑에 표시됨. 둘 다 생략 가능. 긴 변 1600 px 이하, 위치 정보(EXIF) 제거 |
| 핸드북 내용 고치기 | `handbook.html`. Craft 문서(jongoh.craft.me/KPrkQX2p7L9d39)를 2026년 12월 4일에 옮긴 것이라, Craft 쪽을 고쳐도 사이트에는 반영되지 않습니다. 한쪽만 쓰는 것을 권장 |
| 지도 위치 바꾸기 | `join.html`의 "Visit us" 부분. 지도와 링크 주소 안의 검색어(건물 이름)를 바꾸기 |
| 로고 교체 | `assets/img/logo.png`. 그림 둘레의 빈 여백을 잘라낸 파일로 넣기 (여백이 있으면 로고가 작아 보임) |

GitHub 웹사이트에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit 하면 1~2분 뒤 사이트에 반영됩니다.

## 처음 공개하는 순서

### 1. GitHub에 올리고 임시 주소에서 확인 (2026년 12월 4일 완료)

- 저장소: https://github.com/JongohShin/ssynlab-site (공개). 무료 계정은 공개 저장소에서만 Pages를 쓸 수 있습니다. 폴더 전체가 공개되므로 개인 서류는 이 폴더에 넣지 마세요.
- 임시 주소: https://jongohshin.github.io/ssynlab-site/ (Settings > Pages, `main` 브랜치의 `/ (root)`). 이 단계에서 기존 사이트는 그대로 있습니다.
- 임시 주소에서 사진과 링크가 제대로 보이도록 `_config.yml`의 `baseurl`을 `"/ssynlab-site"`로 해 두었습니다. 도메인을 연결할 때 `""`로 되돌립니다(아래 2의 1번).
- 이 Mac의 폴더가 원본입니다. 고친 뒤에는 `git add -A`, `git commit -m "무엇을 바꿨는지"`, `git push`로 올립니다(Claude에게 "올려줘"라고 해도 됩니다). GitHub 웹에서 직접 고쳤다면 이 폴더에서 `git pull`로 받아 와야 서로 어긋나지 않습니다.
- 커밋에는 개인 이메일 대신 GitHub의 비공개용 주소(`...@users.noreply.github.com`)를 쓰도록 이 폴더에만 설정해 두었습니다.

### 2. ssynlab.net을 새 사이트로 연결

1. `_config.yml`의 `baseurl`을 다시 `""`로 돌리고(위의 임시 설명 두 줄도 지움) 올립니다.
2. Settings > Pages > Custom domain에 `www.ssynlab.net`을 넣고 Save.
3. Cafe24 관리 화면의 도메인 DNS 설정에서 다음처럼 바꿉니다.

| 레코드 | 호스트 | 값 |
|---|---|---|
| CNAME | `www` | `<GitHub 아이디>.github.io` |
| A | `@` (ssynlab.net) | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

   이 IP 주소는 GitHub 공식 안내(docs.github.com, "Managing a custom domain for your GitHub Pages site")에서 한 번 더 확인하세요. 순서는 GitHub에 도메인을 먼저 넣고(2번) 그다음 DNS를 바꾸는 것(3번)이 안전합니다. 바꾸기 전에 지금 있는 레코드 목록을 화면 캡처해 두면 되돌리기 쉽습니다. **MX(메일) 레코드는 건드리지 않습니다.** 지금 MX가 Cafe24 서버를 가리키고 있어서, @ssynlab.net 메일을 쓰고 있다면 그대로 두어야 합니다.

4. 몇 분에서 몇 시간 뒤 www.ssynlab.net에 새 사이트가 뜹니다. Settings > Pages에서 "Enforce HTTPS"를 켭니다.
5. 기존 주소는 자동으로 넘어갑니다. 예전 뉴스 글 주소, `/papers/`, `/lecture/`, `/contact/`, `/photo/`는 새 페이지로 연결되게 해 두었습니다.
6. 구글 서치 콘솔과 네이버 서치어드바이저에 `https://www.ssynlab.net/sitemap.xml`을 제출합니다.
7. 며칠 문제없으면 Cafe24 **호스팅**만 해지합니다. **도메인(ssynlab.net) 등록은 유지**해야 합니다. 해지 전에 WordPress 백업(`wordpress_backup_20261105`)이 있는지 확인하세요.

## 내 컴퓨터에서 미리 보기 (선택)

Ruby가 설치되어 있다면 `bundle install` 후 `bundle exec jekyll serve`, 그다음 http://localhost:4000 을 엽니다. 꼭 필요하지는 않습니다. GitHub에 올리면 GitHub가 알아서 만듭니다.

macOS에 기본으로 들어 있는 Ruby(2.6)로는 설치되지 않습니다. Ruby 2.7 이상이 필요합니다. 이 Mac에는 2026년 12월 4일에 Homebrew로 Ruby 3.3을 설치해 두었으므로 이 폴더에서 `/opt/homebrew/opt/ruby@3.3/bin/bundle exec jekyll serve`로 실행하면 됩니다.

## 화면 크기

휴대폰, 태블릿, 데스크톱에서 모두 보이도록 만들었습니다. 휴대폰과 세로로 든 태블릿(폭 900 px 이하)에서는 상단 메뉴가 "Menu" 버튼으로 접히고, 표는 한 줄씩 카드처럼 쌓이며, 첫 화면은 움직이는 그림이 글 위로 올라가고, Research의 그림은 위에서 아래로 흐르는 형태로 바뀝니다. 기기에서 "동작 줄이기"를 켠 방문자에게는 그림이 움직이지 않습니다. 내용을 고친 뒤에는 브라우저 창을 좁혀서도 한 번 확인하세요.

## 아직 채울 것

- `_data/people.yml`의 `scholar`, `orcid`, `pubmed` 주소 (넣으면 People과 Publications에 링크가 생김)
- `_data/patents.yml` 특허 목록 (기존 사이트의 Patents 탭은 비어 있었음)
- Lab life의 마지막 사진(모래 위 SSYN)은 찍은 날짜를 확인하지 못해 `date`가 비어 있음
- 핸드북 "왜 시간과 노력이 많이 들까요?"의 첫 항목 "멀티오믹스(Multi-omics) 연구"는 원문에 설명이 비어 있어 제목만 있음
- CV는 기존 사이트의 2025년 2월 버전. 최신본으로 교체 권장
