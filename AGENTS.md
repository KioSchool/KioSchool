# KioSchool

대학 주점을 위한 키오스크 주문 서비스.

## Tech Stack

- React 18 + TypeScript (strict mode)
- Vite (dev server port 3000, API proxy → localhost:8080)
- Jotai (상태 관리), React Router v6
- Emotion (`styled`) + MUI v7
- ts-pattern (값 기반 분기에 `match` 사용)
- Axios (HTTP), SockJS + STOMP (WebSocket)
- Sentry (에러 트래킹), Google Analytics

## Commands

```bash
yarn start          # 개발 서버
yarn build          # 프로덕션 빌드 (tsc -b && vite build)
yarn build:dev      # 개발 모드 빌드
yarn storybook      # Storybook (port 6006)
yarn e2e            # E2E 테스트 (Docker 필요, README 참고)
```

## Directory Structure

```
src/
├── apis/           # API 매니저 클래스 (adminApi, userApi, superAdminApi)
├── components/     # React 컴포넌트
│   ├── common/     #   공통 UI 컴포넌트
│   ├── admin/      #   어드민 전용
│   ├── user/       #   사용자 전용
│   └── super-admin/#   슈퍼어드민 전용
├── constants/      # 상수 (routes, urls, layout, data/)
├── contexts/       # React Context (최소한으로 사용)
├── hooks/          # 커스텀 훅 (common/, admin/, user/, super-admin/)
├── jotai/          # Jotai 아톰 (atoms.ts, admin/, user/, super-admin/)
├── pages/          # 페이지 컴포넌트 (admin/, user/, super-admin/)
├── resources/      # 정적 리소스 (audio/, image/, svg/, colors.ts)
├── styles/         # 글로벌 스타일 및 유틸리티
├── types/          # TypeScript 타입 정의
└── utils/          # 유틸리티 함수
```

역할 기반으로 분리: `common/` → `admin/` → `user/` → `super-admin/`.

**컴포넌트당 전용 폴더(`Xxx/Xxx.tsx`)를 만들지 않는다.** 기능 폴더(`detail/`, `layout/`) 바로 아래에 평면으로 두고, 스토리는 컴포넌트 옆에 `Xxx.stories.tsx`로 둔다.

## Naming Conventions

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 파일 | PascalCase `.tsx` | `NewCommonButton.tsx` |
| 훅 파일 | `use` + PascalCase `.tsx` | `useAuthentication.tsx` |
| 유틸/상수 파일 | camelCase `.ts` | `formatDate.ts`, `urls.ts` |
| 컴포넌트 이름 | PascalCase | `ProductCard` |
| Props 인터페이스 | 컴포넌트명 + `Props` | `ProductCardProps` |
| Styled 컴포넌트 | PascalCase | `Container`, `StyledButton` |
| 이벤트 핸들러 | `handle` + 동작 | `handleButtonClick` |
| Jotai 아톰 | 도메인접두사 + camelCase + `Atom` | `adminOrdersAtom`, `loadingCountAtom` |
| 상수 (파일 내부) | SCREAMING_SNAKE_CASE | `DEFAULT_LAYOUT_WIDTH` |
| 상수 (export 객체) | SCREAMING_SNAKE_CASE | `USER_ROUTES`, `ORDER_ROUTES` |
| 라우트 헬퍼 | camelCase 함수 | `getAdminWorkspacePath(workspaceId)` |
| 인터페이스/타입 | PascalCase | `Order`, `ProductStatus` |
| Enum 값 | SCREAMING_SNAKE_CASE | `ProductStatus.SOLD_OUT` |

이름은 코드베이스에 이미 있는 도메인 어휘를 재사용한다 (`using`, `empty`, `exceeded` 등). 드문 영단어(`stranded` 등)로 새 개념을 만들지 않는다.

## Import Rules

**Path alias 사용** — `@` alias를 우선한다. 상대 경로는 같은 디렉토리 내부에서만 허용.
**같은 디렉토리 파일은 반드시 상대 경로(`./Xxx`)로 부른다** — alias로 부르지 않는다.

```
@apis/*        → src/apis/*
@components/*  → src/components/*
@constants/*   → src/constants/*
@hooks/*       → src/hooks/*
@pages/*       → src/pages/*
@styles/*      → src/styles/*
@resources/*   → src/resources/*
@@types/*      → src/types/*      (npm @types 충돌 회피를 위해 @@ 사용)
@utils/*       → src/utils/*
@jotai/*       → src/jotai/*
```

`src/` 직접 참조는 사용하지 않는다.

**lodash는 함수 하나씩 부른다** — `import groupBy from 'lodash/groupBy'`. `import _ from 'lodash'`나 `import { groupBy } from 'lodash'`, `lodash/fp`는 손님 화면 첫 묶음에 lodash 전체를 넣는다. 타입만 쓸 때는 `import type`으로 불러도 된다.

**Import 순서:**
1. 서드파티 라이브러리 (`react`, `react-router-dom`, `@emotion/styled` 등)
2. `@` path alias (`@hooks/`, `@components/`, `@utils/` 등)
3. 상대 경로 (같은 디렉토리 내부 한정)

## Component Pattern

```tsx
import styled from '@emotion/styled';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { Color } from '@resources/colors';

// 1. Styled 컴포넌트 (함수 선언 전에 정의)
const Container = styled.div`
  color: ${Color.KIO_ORANGE};

  ${colFlex({ justify: 'center', align: 'center' })};

  ${mobileMediaQuery} {
    padding: 0 16px;
  }
`;

// 2. Props 인터페이스
interface ExampleCardProps {
  title: string;
  onClick?: () => void;
}

// 3. 함수 선언 (named function declaration, arrow function 사용하지 않음)
function ExampleCard({ title, onClick }: ExampleCardProps) {
  const handleClick = () => {
    onClick?.();
  };

  return <Container onClick={handleClick}>{title}</Container>;
}

// 4. default export
export default ExampleCard;
```

핵심 규칙:
- **한 파일에 하나의 컴포넌트**만 선언. 파일이 ~200줄을 넘으면 분리를 검토
- 분리된 파일들이 2개 이상이면 **기능 단위 하위 폴더로 그룹핑** (예: `hero/HeroSection.tsx`, `hero/HeroMockup.tsx`) — 컴포넌트 하나에 폴더 하나를 파지 않는다
- **named function declaration** 사용 (`function Foo()`, `const Foo = () =>` 아님)
- **default export** 사용
- Styled 컴포넌트는 함수 선언 위에 정의
- Props 인터페이스는 컴포넌트 바로 위에 정의
- HTML 속성 확장 시 `extends React.XxxHTMLAttributes<HTMLXxxElement>` 사용
- 선택적 속성 제외 시 `Omit<>` 활용

## Styling Rules

**Emotion `styled`** 를 기본 스타일링 도구로 사용.

- Flex 레이아웃: `colFlex()`, `rowFlex()` from `@styles/flexStyles`
- 색상: `Color` 객체 from `@resources/colors` (`Color.KIO_ORANGE`, `Color.GREY` 등)
- 조건부 스타일: props 기반 — `color: ${({ disabled }) => disabled ? Color.GREY : Color.KIO_ORANGE}`
- 반응형: `mobileMediaQuery` (768px), `tabletMediaQuery` (1200px) from `@styles/globalStyles`
- **Styled 컴포넌트 내부 배치 순서**: 일반 CSS 속성 → `colFlex`/`rowFlex` → `mediaQuery` (import해서 사용하는 것들은 맨 아래에, flex → mediaQuery 순서). flex 믹스인 앞에 빈 줄을 두지 않는다
- **inline style 사용 금지** — 레이아웃 스타일은 반드시 Styled 컴포넌트로 정의. framer-motion의 애니메이션 값(`useMotionValue`·`useTransform`·`useSpring`이 돌려주는 `MotionValue`)만 `style`로 넘길 수 있다
- **쌩 HTML 태그 JSX 직접 반환 금지** — 컴포넌트 최상위 반환값은 반드시 Styled 컴포넌트를 사용한다. 스타일이 없는 래퍼가 필요하면 `const Section = styled.div\`\`` 처럼 빈 styled 컴포넌트로 감싼다.
- 폰트: LINE Seed Sans KR (글로벌 적용)

## State Management (Jotai)

```
src/jotai/
├── atoms.ts          # 글로벌 아톰 (loadingCountAtom, layoutParamsAtom 등)
├── admin/atoms.ts    # 어드민 아톰 (adminOrdersAtom, adminWorkspaceAtom 등)
├── user/             # 사용자 아톰
└── super-admin/      # 슈퍼어드민 아톰
```

- 아톰은 도메인별로 분리
- 파생 아톰(derived atom): `atom((get) => ...)` 패턴
- 영속 아톰: `atomWithStorage('key', defaultValue)` 패턴
- 기본값은 `@@types/defaultValues.ts`에서 가져옴

## API Pattern

싱글턴 매니저 클래스 + Axios 인스턴스 구조:

```
src/apis/
├── adminApi.ts       # AdminApiManager 클래스 → adminApi export
├── userApi.ts        # UserApiManager 클래스 → userApi export
└── superAdminApi.ts  # SuperAdminApiManager 클래스 → superAdminApi export
```

- 각 매니저: private `AxiosInstance` + `AbortController`
- `withCredentials: true`, `timeout: API_TIMEOUT_MS`(10초). `FormData` 요청은 인터셉터가 `UPLOAD_TIMEOUT_MS`(15초)로 올린다
- 인터셉터: 진행 중 요청 수 집계(`loadingCountAtom`), 에러 → Sentry 전송, 403/401 → 인증 에러 이벤트 발행. 전역 로딩은 `useGlobalLoadingVisible`이 1초 넘게 기다릴 때 띄우고, 한 번 뜨면 최소 300ms 유지한다
- 사용: `useApi()` 훅에서 세 API 인스턴스를 반환
- **에러 응답의 문자열 필드를 정규식으로 파싱하지 않는다.** 클라이언트가 값을 꺼내 써야 하면 백엔드에 구조화된 필드를 요청한다

## TypeScript Rules

- **매직 넘버 금지** — 의미 있는 숫자 리터럴은 반드시 SCREAMING_SNAKE_CASE 상수로 추출한다. (예: `60` → `MINUTES_PER_HOUR`, `1440` → `MINUTES_PER_DAY`)
- **삼항식 안에 `??`·`||`·또 다른 삼항을 결합하지 않는다.** 분기가 셋 이상이면 guard 절 함수나 중간 변수로 푼다
- **상태/enum 상수의 표시 라벨은 상수를 정의한 util에 함께 둔다** (`TABLE_STATUS` ↔ `TABLE_STATUS_LABEL`). 컴포넌트마다 라벨 맵을 따로 만들지 않는다
- **두 곳 이상에서 쓰는 순수 함수**(포맷터, 다운로드 헬퍼 등)는 컴포넌트에 두지 않고 `src/utils/`로 뺀다

## Comments

- 주석은 기본적으로 쓰지 않는다. 코드가 무엇을 하는지, 디자인 의도, 개인 워크플로 용어를 적지 않는다
- 남기는 주석은 코드만으로 알 수 없는 **제약·함정·서버 계약("왜")**뿐이며 한 줄로 쓴다
- 잘 바뀌지 않는 비즈니스 규칙 파일(편집기, 드래프트 등)만 상단 JSDoc 5줄 이내로 규칙을 요약한다

## Prettier / ESLint

Prettier:
- `printWidth: 160`, `singleQuote: true`, `trailingComma: "all"`, `tabWidth: 2`, `semi: true`

ESLint (`.eslintrc.cjs`):
- `airbnb-typescript` + `prettier` 기반, `react`·`react-hooks` 플러그인 사용. 프로젝트 전용 규칙은 `eslint-local-rules.cjs`에 두고 `local-rules/규칙이름`으로 켠다
- `.tsx` 파일에서 JSX 허용
- `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch` 활성화
- 이 문서의 규칙 중 아래는 ESLint가 error로 막는다. 린트는 최소선이라 통과했다고 규칙을 다 지킨 것은 아니다. 린트가 못 잡는 부분은 이 문서 기준을 따른다
  - 화살표 함수 컴포넌트, 한 파일에 컴포넌트 여러 개, inline style(컴포넌트의 `style`에는 `MotionValue`만 허용)
  - 컴포넌트가 반환하는 JSX의 맨 바깥 HTML 태그·Fragment (early return 포함, `src/resources/svg/`는 제외)
  - 중첩 삼항, 삼항 결과 자리의 `??`·`||` (`a || b ? x : y`처럼 조건 자리는 허용)
  - `src/`·`../` import, 공통 컴포넌트 밖의 `Styled` 접두사
  - `lodash`·`lodash/fp` import (`import type`은 허용)
  - import 순서(서드파티 → `@` 별칭 → 같은 폴더). `eslint --fix`와 커밋 때 lint-staged가 자동으로 맞춘다
  - 훅 호출 규칙 (early return 뒤에 훅을 부르는 것 등)
  - styled 안 배치 순서(일반 속성 → `colFlex`/`rowFlex` → mediaQuery)와 flex 믹스인 앞 빈 줄
- `.eslintrc.cjs`의 `LEGACY_VIOLATIONS`는 규칙을 들이기 전부터 있던 위반 목록이다. 파일을 고치면 목록에서 빼고, 새 파일·새 항목은 넣지 않는다. 이 규칙들을 `eslint-disable`로 우회하지 않는다
- 같은 지적이 리뷰에서 되풀이되면 이 문서에 줄을 더하기 전에 린트 규칙이나 테스트로 막을 수 있는지 먼저 본다

## Git / PR

- 스크린샷·이미지 자산을 코드 브랜치에 커밋하지 않는다. PR 본문 첨부나 별도 브랜치로 참조한다

## Routes

```ts
// 역할별 라우트 상수 (as const)
USER_ROUTES, ORDER_ROUTES, ADMIN_ROUTES, SUPER_ADMIN_ROUTES, TEST_ROUTES

// 동적 라우트 헬퍼
getAdminWorkspacePath(workspaceId)
getAdminProductsPath(workspaceId)
```

URL 설정은 `@constants/urls.ts`의 `URLS` 객체에서 관리 (환경변수 기반).
