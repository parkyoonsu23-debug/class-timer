# 윈도우 데스크톱 앱 (Electron)

이 폴더는 아직 비어 있습니다. 윈도우 앱 본체 원본은 PC에만 있어서, 한 번 가져와야 합니다.

## 원본 가져오기 (PC에서 한 번)

1. PC에서 `OneDrive - 울산광역시교육청\어플 제작` 폴더를 엽니다.
2. 앱 원본 폴더를 찾습니다. 보통 `package.json`, `main.js`(앱 본체), `index.html`(화면)이 함께 있는 폴더입니다.
   - 원본 폴더가 따로 없고 `ClassTimer` 실행 폴더만 있다면, `ClassTimer\resources\app` 폴더 안이나 `ClassTimer\resources\app.asar` 파일 안에 들어 있습니다.
   - `app.asar`만 있으면 `npx @electron/asar extract app.asar app-source` 로 풉니다.
3. `main.js`, `package.json`, 그 밖의 본체 파일(preload 등)을 이 폴더(`platforms/windows-desktop-app/`)에 복사합니다.
4. 원본 폴더의 `index.html`은 `shared/web-screen/index.html`과 비교합니다. 윈도우판이 더 최신인 부분(우클릭 춘봉이 메뉴 등)이 있으므로, 공통 화면 하나로 합칩니다. 차이 목록은 `docs/platform-differences.md`에 있습니다.

가장 쉬운 방법은 PC에서 Claude 코드를 `어플 제작` 폴더와 이 저장소 폴더를 열어 둔 채 실행하고, "윈도우 앱 원본을 platforms/windows-desktop-app로 가져오고 index.html을 공통 화면과 합쳐줘"라고 요청하는 것입니다.

## 가져온 뒤 맞출 것

- 앱 본체가 화면 파일을 `../../shared/web-screen/index.html`에서 읽도록 경로를 바꾸거나, 빌드할 때 공통 화면을 이 폴더로 복사하는 단계를 package.json에 넣습니다.
- 화면 안에서 `require('electron')`을 쓰므로 창을 만들 때 `nodeIntegration: true`, `contextIsolation: false` 설정이 필요합니다 (기존 앱과 같은 방식).
