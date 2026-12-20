// 빌드 폴더의 프리렌더 페이지(<경로>/index.html)로 CloudFront 경로 함수 코드를 만들어 표준 출력으로 낸다.
// deploy-dev.yml이 부르고, 지금 게시된 함수와 다를 때만 새로 게시한다. 내기 전에 몇 가지 경로로 시험해 틀리면 멈춘다.
//   node .github/scripts/render-cloudfront-router.mjs build > router.js
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const buildDir = process.argv[2];
if (!buildDir) {
  console.error('사용법: node render-cloudfront-router.mjs <빌드 폴더>');
  process.exit(1);
}

function findPrerenderedPages(dir, prefix) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !(prefix === '' && entry.name === 'assets'))
    .flatMap((entry) => {
      const path = `${prefix}/${entry.name}`;
      const nested = findPrerenderedPages(join(dir, entry.name), path);
      return existsSync(join(dir, entry.name, 'index.html')) ? [path, ...nested] : nested;
    });
}

const pages = findPrerenderedPages(buildDir, '').sort();
const prerendered = Object.fromEntries(pages.map((page) => [page, true]));

const code = `// 키오스쿨 프론트 경로 정리 — CloudFront viewer-request, 기본 동작(*)에만 붙는다. /assets/*·/share/*는 안 거친다.
// FE .github/scripts/render-cloudfront-router.mjs가 배포 때 빌드를 보고 만든다. 콘솔에서 고치면 다음 배포가 덮어쓴다.
//   프리렌더 페이지는 그 폴더의 index.html, 마지막 조각에 점이 없는 나머지 경로는 SPA 셸(/index.html),
//   점이 있는 경로는 그대로 S3로 보내 없으면 404 (옛 화면이 사라진 파일을 찾을 때 HTML을 주지 않게)
var PRERENDERED = ${JSON.stringify(prerendered)};

function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.length > 1 && uri.charAt(uri.length - 1) === '/') {
    uri = uri.slice(0, -1);
  }
  if (PRERENDERED[uri]) {
    request.uri = uri + '/index.html';
    return request;
  }
  var lastSegment = uri.substring(uri.lastIndexOf('/') + 1);
  if (lastSegment.indexOf('.') === -1) {
    request.uri = '/index.html';
  }
  return request;
}
`;

const handler = new Function(`${code}\nreturn handler;`)();
const route = (uri) => handler({ request: { uri } }).uri;
const expectations = [
  ['/', '/index.html'],
  ['/order', '/index.html'],
  ['/admin/workspace/1', '/index.html'],
  ['/assets/index-abc.js', '/assets/index-abc.js'],
  ['/robots.txt', '/robots.txt'],
  ...pages.flatMap((page) => [
    [page, `${page}/index.html`],
    [`${page}/`, `${page}/index.html`],
  ]),
];
const failures = expectations.filter(([uri, expected]) => route(uri) !== expected);
if (failures.length > 0) {
  failures.forEach(([uri, expected]) => console.error(`${uri} → ${route(uri)} (기대 ${expected})`));
  process.exit(1);
}

console.error(`프리렌더 페이지 ${pages.length}개: ${pages.join(', ')}`);
process.stdout.write(code);
