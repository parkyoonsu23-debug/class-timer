// 안드로이드(휴대폰) 웹앱 배포본 만들기
// 사용법: node tools/build-android-web-app.js
// 결과: dist/android-web-app/ 폴더 (GitHub Pages에 그대로 올리는 파일들)
// 공통 화면(shared/web-screen)과 안드로이드 전용 파일(platforms/android-web-app)을
// 한 폴더에 평평하게 모은다. index.html 안의 경로(chunbong.png, icon-192.png 등)가
// 바뀌지 않도록 하위 폴더 없이 루트에 둔다. 글꼴만 fonts/ 하위 폴더를 유지한다.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist', 'android-web-app');

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    const src = path.join(from, name), dst = path.join(to, name);
    if (fs.statSync(src).isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}
function copyFlat(from, to) {
  for (const name of fs.readdirSync(from)) fs.copyFileSync(path.join(from, name), path.join(to, name));
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const screen = path.join(root, 'shared', 'web-screen');
const android = path.join(root, 'platforms', 'android-web-app');
fs.copyFileSync(path.join(screen, 'index.html'), path.join(out, 'index.html'));
copyDir(path.join(screen, 'fonts'), path.join(out, 'fonts'));
copyFlat(path.join(screen, 'images'), out);
fs.copyFileSync(path.join(android, 'sw.js'), path.join(out, 'sw.js'));
fs.copyFileSync(path.join(android, 'manifest.webmanifest'), path.join(out, 'manifest.webmanifest'));
copyFlat(path.join(android, 'icons'), out);

// 버전 표기 확인: index.html의 APP_VERSION과 sw.js의 VERSION이 같아야 휴대폰에 새 버전이 깔린다.
const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(out, 'sw.js'), 'utf8');
const appV = (html.match(/APP_VERSION = '([^']+)'/) || [])[1];
const swV = (sw.match(/const VERSION = '([^']+)'/) || [])[1];
if (appV !== swV) {
  console.error(`버전 불일치: index.html APP_VERSION=${appV}, sw.js VERSION=${swV}. 두 값을 같게 올려 주세요.`);
  process.exit(1);
}
// sw.js가 미리 저장하는 파일이 실제로 있는지 확인
const listed = (sw.match(/const FILES = \[([^\]]*)\]/) || [])[1] || '';
const missing = [...listed.matchAll(/'\.\/([^']*)'/g)].map(m => m[1]).filter(f => f && !fs.existsSync(path.join(out, f)));
if (missing.length) {
  console.error('sw.js FILES에 있는데 배포본에 없는 파일: ' + missing.join(', '));
  process.exit(1);
}
console.log(`안드로이드 웹앱 배포본 완성 (${appV}): ${path.relative(root, out)}`);
