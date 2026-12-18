# 봄을 기다리는 의미 · 은겨울

은겨울이 다섯 해의 겨울과 재회를 들려주는 개인 홈페이지입니다. HTML, CSS, 자바스크립트와 함께 그림, 음원, 글꼴을 모두 담았습니다. 별도 빌드나 서버 프로그램 없이 정적 웹 호스팅에 올릴 수 있습니다.

## GitHub Pages에 올리기

1. ZIP을 풀고 `index.html`이 보이는 폴더를 엽니다.
2. GitHub 저장소의 `main` 브랜치에 **그 폴더 안의 파일과 하위 폴더**를 모두 올리고 커밋합니다. 저장소 첫 화면에 `index.html`, `media/`, `type/`이 나란히 보여야 합니다.
3. 저장소에서 **Settings → Pages**로 이동합니다. **Build and deployment**의 **Source**를 **Deploy from a branch**로 지정합니다.
4. **Branch**에서 `main`과 `/ (root)`를 선택하고 **Save**를 누릅니다. 다른 브랜치에 올렸다면 그 브랜치를 선택합니다.
5. 배포가 완료되면 Pages 설정에서 **Visit site**를 눌러 확인합니다. 첫 화면에서 **PV 감상하기**를 누르고, 재생 중 **건너뛰기**를 눌러 프로필과 테마곡이 이어지는지 확인해 보세요.

다른 정적 호스팅에서도 `index.html`이 있는 폴더를 배포 루트로 지정하면 됩니다. 외부에 공개할 때는 이미지와 음원도 방문자가 직접 열 수 있다는 점을 고려해 주세요.

## 내용을 수정할 때

| 파일 | 담긴 내용 |
| --- | --- |
| `index.html` | 메뉴, 첫 표지 문구, 편지, 음악 및 PV 플레이어 |
| `style.css` | 글꼴, 색상, 데스크톱과 모바일 배치 |
| `home.js` | 표지별 대사, 페이지 전환, 사진첩 동작, 재생 제어 |
| `memories.js` | 두 시기의 프로필, 일기 5편, 사진 21장의 제목과 설명 |
| `film.js` | 13개 장면의 대사와 구도, 눈과 꽃잎 효과, 마지막 타이틀 |
| `media/` | WebP 일러스트 21장, 로고와 타이틀 SVG, MP3 음원 2개 |
| `type/` | 글꼴 4개와 라이선스 안내 3개 |
| `.nojekyll` | GitHub Pages에서 정적 파일을 그대로 제공하기 위한 설정 |

첫 화면의 대사를 바꿀 때는 `index.html`의 `class="quote"`와 `home.js`의 `covers` 첫 항목을 함께 고치면 표지를 넘긴 뒤에도 새 문구가 표시됩니다. 한글 글꼴은 현재 사용한 글자 위주로 용량을 줄여 두었습니다. 새 문구의 일부 글자에 다른 글꼴이 보이면 해당 글자가 포함된 웹폰트로 바꿔 주세요.

## 영상과 음악

- PV는 `media/1.webp`부터 `media/13.webp`까지 순서대로 한 장에 5초씩 보여 준 뒤 제목을 5초간 띄웁니다. 전체 길이는 70초입니다. 브라우저가 그림과 자막을 직접 그리므로 MP4 파일을 따로 올릴 필요가 없습니다.
- 인트로 연주곡은 `media/prologue.mp3`, 본편 테마곡 〈천천히 봄이 와〉는 `media/spring.mp3`입니다.
- PV가 끝나거나 **건너뛰기**, **바로 입장**을 누르면 본편 음악이 반복 재생됩니다. 자동 재생을 제한하는 브라우저에서는 **BGM**을 한 번 눌러 주세요.

## 화면이 제대로 열리지 않을 때

- 첫 화면에서 404가 뜨면 Pages에서 선택한 폴더 바로 아래에 소문자 `index.html`이 있는지 확인하세요.
- 그림이나 소리가 빠졌다면 폴더 이름과 파일의 대소문자를 확인하세요. 이 사이트는 모든 파일을 상대 경로로 불러옵니다.
- 두 버전을 모두 받았다면 이 폴더형 패키지와 단일 HTML 중 한 가지만 사용하세요.

[GitHub Pages 게시 위치 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages 사이트 만들기](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
