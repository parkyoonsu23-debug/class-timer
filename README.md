# 수업 타이머 (class-timer)

수업 활동용 카운트다운 타이머를 **윈도우 데스크톱 앱**과 **안드로이드 휴대폰 웹앱** 두 가지로 관리하는 저장소입니다.
스트레칭 타이머와는 별개 앱입니다.

## 폴더 구조

```
class-timer/
├── shared/web-screen/            두 버전이 함께 쓰는 화면 (공통 코드)
│   ├── index.html                타이머 화면·로직 전체. 윈도우 앱 안에서는 'desk' 모드로, 휴대폰 브라우저에서는 웹 모드로 동작
│   ├── fonts/                    주아체 글꼴 (무료 오픈 글꼴, 라이선스 포함)
│   └── images/                   춘봉이 사진 (얼굴 chunbong.png, 전신 chunbong_full.png)
├── platforms/
│   ├── android-web-app/          안드로이드 웹앱 전용 파일
│   │   ├── sw.js                 오프라인 작동·알림창 처리 (버전 번호 VERSION)
│   │   ├── manifest.webmanifest  홈 화면 앱 설정
│   │   └── icons/                앱 아이콘
│   └── windows-desktop-app/      윈도우 앱(Electron) 전용 파일 — 원본을 PC에서 가져와야 함 (아래 참고)
├── tools/build-android-web-app.js   안드로이드 배포본 만들기
├── docs/
│   ├── desktop-app-messages.md   화면(index.html)과 윈도우 앱 본체가 주고받는 메시지 목록
│   └── platform-differences.md   두 버전의 차이와 아직 합치지 못한 부분
├── .github/workflows/deploy-android-web-app.yml   GitHub Pages 자동 배포
└── CLAUDE.md                     Claude 코드가 이 저장소에서 지킬 규칙
```

## 안드로이드 웹앱

- **실행(확인용):** `node tools/build-android-web-app.js` 후 `dist/android-web-app/index.html`을 크롬으로 열거나, 그 폴더에서 `npx serve` 같은 간단한 서버로 엽니다. 알림창·오프라인 기능은 서버로 열어야 동작합니다.
- **배포:** 저장소에 올리면 GitHub Actions가 `dist/android-web-app`을 만들어 GitHub Pages(https://parkyoonsu23-debug.github.io/class-timer/)에 올립니다. 처음 한 번은 GitHub 저장소 Settings → Pages → Source를 **GitHub Actions**로 바꿔야 합니다.
- **새 버전 표시:** `shared/web-screen/index.html`의 `APP_VERSION`과 `platforms/android-web-app/sw.js`의 `VERSION`을 같은 값으로 올립니다. 다르면 빌드가 멈춥니다. 휴대폰에서 앱을 완전히 닫았다 열면 새 버전이 깔리고, 화면 맨 아래 버전 표기로 확인합니다.

## 윈도우 데스크톱 앱

윈도우 앱은 Electron으로 만들고, 압축을 푼 `수업타이머.exe`를 설치 없이 실행합니다.
화면은 `shared/web-screen/index.html`과 같은 구조이고, 창 이동·크기 조절·우클릭 메뉴·항상 위·종료 시 창 깜빡임은 앱 본체(main 프로세스)가 처리합니다.

**지금 이 저장소에는 윈도우 앱 본체 원본이 없습니다.** 원본은 PC의 `OneDrive - 울산광역시교육청\어플 제작\ClassTimer` 쪽에만 있습니다. 가져오는 방법은 `platforms/windows-desktop-app/README.md`에 있습니다. 가져온 뒤에는:

- **실행:** `cd platforms/windows-desktop-app` → `npm install` → `npm start`
- **빌드:** `npm run build` (가져온 package.json의 빌드 명령에 따라 다를 수 있음) → `ClassTimer-Windows.zip`
