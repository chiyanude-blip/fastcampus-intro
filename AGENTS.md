# AGENTS.md

This file provides guidance to coding agents (Codex CLI 등) when working with code in this repository.

## 사용자와의 커뮤니케이션

- 사용자에게 보여주는 **모든 진행 상황 보고는 한글로, 아주 자세하게** 작성한다.
- 작업 단계를 나열할 때는 무엇을·왜·무엇이 변경되었는지를 빠짐없이 서술한다 (명령 실행 결과, 파일 변경 내용, 검증 근거 포함).
- **작업을 진행하기 전에 반드시 실행 계획(목적 → 단계별 순서 → 변경할 파일 범위 → 검증 방법)을 먼저 제시하고, 사용자의 확인을 받은 뒤 실제 실행에 들어간다.**

## 프로젝트 개요

강의 실습용 간단 쇼핑몰. 상품 목록과 상품 상세 조회만 제공하는 Next.js 앱이다. **포함**은 상품 목록 화면, 상품 상세 화면, 상품 데이터(SQLite + Prisma 7), 상품 목록 API(`GET /api/products`), 상품 상세 API(`GET /api/products/[id]`)다(`docs/prd/README.md` §1). 검색·필터·정렬, 장바구니·결제·주문, 로그인/인증, 관리자 기능, 상품 등록/수정/삭제는 **의도적으로 범위에서 제외**했으므로 새로 추가하지 말 것.

**현재 상태**: 상품 목록·상세 화면, 두 API, Prisma 스키마·시드, 테스트 16개가 구현되어 있다. 아직 없는 것은 홈(`/`) 라우트와 공통 `Header` 컴포넌트뿐이다(아래 "아직 없는 것").

전체 사양은 `docs/prd/`에 정의되어 있다 (`README.md` = 공통 사양, `feature-01-*` = 상품 목록, `feature-02-*` = 상품 상세). 기능을 구현·변경할 때는 해당 PRD의 수용 기준을 기준으로 삼는다. 상품 6종의 이름·가격·설명 요지는 `docs/prd/README.md`의 "샘플 데이터" 표에 확정되어 있으므로 임의로 바꾸지 말 것.

## 브랜치 전략

이 저장소는 다음 세 가지 브랜치로 운영한다.

- **`main`** — 수강생과 함께 시작하는 **스캐폴드**. 상품 구현 코드는 절대 병합하지 않는다. PRD·에셋·공통 설정·문서만 유지한다.
- **`dev`** — 구현된 기능을 통합하는 브랜치. 모든 `feature/*` 브랜치가 병합되는 곳.
- **`feature/*`** — 기능 구현 브랜치. **항상 `dev`에서 분기**해 작업하고, 완료되면 `dev`에 병합한다.

### 작업 흐름

1. 작업할 기능은 `dev`에서 `feature/<기능명>` 브랜치를 새로 만든다.
2. 해당 브랜치에서 구현하고 커밋한다.
3. PR/병합으로 `dev`에 통합한다.
4. `main`에는 어떤 구현도 직접 올리지 않는다.

> CI는 `main`, `dev`, `feature/*` 브랜치에서 모두 실행된다 (`.github/workflows/ci.yml`).

## 이슈 라벨 (신호등)

이슈 라벨은 에이전트 루프가 읽는 신호다. 전체 규약은 **`docs/github-labels.md`**(SSOT)에 정의되어 있으며, 라벨을 붙이거나 바꿀 때는 이 규칙을 따른다.

- **진행 신호** — 한 이슈에 **동시에 하나만**. 바꿀 때는 이전 것을 떼고 새 것을 붙인다 (두 개가 같이 붙으면 루프가 중복 출발한다).
  `status: needs-triage`(새 이슈 접수) → `agent: ready`(Planner 다듬기 완료 · 반려 복귀 · 구현 루프 출발 신호) → `status: in-progress`(작업 중) → `status: in-review`(PR 올라감 · 코드 리뷰) → `status: in-security`(보안 검수) → `status: in-qa`(QA 검문) → `status: awaiting-approval`(승인 대기) → `status: done`(머지 완료)
- **검증은 한 방향** — 코드 리뷰 → 보안 → QA 순서로만 흐른다. 어느 검문소에서 반려되든 `agent: ready`로 돌아가고(Planner 재거치 없음), 다시 올라온 PR은 `status: in-review`부터 전 검문소를 다시 통과한다.
- **종류 스티커** — 여러 개 붙어도 됨: `type: bug` · `type: feature` · `type: polish`
- **Planner 루프**는 `status: needs-triage`를 `agent: ready`로 교체한다. **구현 루프**는 `agent: ready` → `status: in-progress` → PR 후 `status: in-review`로 교체한다(연결된 PR이 이미 있는 `agent: ready`는 반려 수정 — PR의 반려 댓글부터 읽는다). **코드 리뷰어**는 `status: in-review`, **보안 검수원**은 `status: in-security`, **QA**는 `status: in-qa`를 보고, 통과 시 다음 검문소로 넘긴다.
- 라벨 교체는 한 명령으로: `gh issue edit <번호> --add-label "<새 라벨>" --remove-label "<옛 라벨>"`

### 라벨 표 — 진행 신호 8 + 종류 스티커 3 (저장소에 생성 완료)

| 라벨 | 색 | 뜻 |
|---|---|---|
| `status: needs-triage` | `#E4A11B` | 새 이슈 접수됨 — Planner가 다듬을 차례 |
| `agent: ready` | `#1D76DB` | 다듬기 완료·반려 복귀 — 구현 루프 출발 신호 |
| `status: in-progress` | `#0E8A16` | 구현 루프가 작업 중 |
| `status: in-review` | `#5319E7` | PR 올라감 — 코드 리뷰 대기 |
| `status: in-security` | `#B60205` | 코드 리뷰 통과 — 보안 검수 대기 |
| `status: in-qa` | `#D93F0B` | 보안 검수 통과 — QA 검문 대기 |
| `status: awaiting-approval` | `#00B8D9` | 검증 루프 전원 통과 — 내 승인 대기 |
| `status: done` | `#6B7280` | 머지 완료 — 끝 |
| `type: bug` | `#D73A4A` | 버그 — 예상과 다르게 동작함 |
| `type: feature` | `#A2EEEF` | 새 기능 |
| `type: polish` | `#F9D0C4` | 다듬기·개선 |

### 라벨을 추가·변경할 때

- 위 11개는 이미 이 저장소에 만들어져 있다. **새 라벨 = 새 신호**이므로 반드시 `docs/github-labels.md`에 먼저 정의한 뒤 만든다.
  `gh label create "이름" --color 6자리HEX --description "한 줄 설명"`
- **이름 규칙** — 소문자 + 접두어로 통일(`status:` · `type:`, 단 출발 신호는 `agent: ready`), 설명 한 줄 필수.
- **색은 신호의 언어** — 노랑=접수 · 파랑=출발 · 초록=작업 중 · 보라=코드 리뷰 · 적갈색=보안 · 주황=QA · 하늘색=승인 대기 · 회색=끝.
- GitHub 웹에서 검색할 때 공백 있는 라벨은 따옴표로 쓴다: `label:"agent: ready"`.

## 명령어

패키지 매니저는 **pnpm**을 사용한다 (`pnpm-lock.yaml`, `pnpm-workspace.yaml` 존재).

```bash
pnpm install       # 의존성 설치
pnpm dev           # 개발 서버 (http://localhost:3000)
pnpm build         # 프로덕션 빌드
pnpm start         # 빌드 결과 실행
pnpm lint          # ESLint 검사
pnpm test          # 테스트 한 번 실행 (vitest run)
pnpm test:watch    # 테스트 watch 모드 (파일 저장 시 자동 재실행)
pnpm db:seed       # PRD 확정 상품 6종을 dev.db에 시드
```

테스트 프레임워크는 **Vitest** + **React Testing Library**다 (`vitest.config.mts`, setup: `src/test/setup.ts`). 테스트 파일은 `src/**/*.test.ts(x)` 패턴에 둔다.

DB 명령은 `pnpm exec prisma generate`(클라이언트 생성 — `generated/`는 gitignore라 새 clone과 CI에서 필요)와 `pnpm exec prisma migrate deploy`(스키마 적용)다. 연결 주소는 `.env`의 `DATABASE_URL`(로컬은 `file:./dev.db`)이고 `.env`는 커밋되지 않으므로 CI는 `.github/workflows/ci.yml`에서 직접 지정한다.

## 아키텍처

Next.js **App Router** + TypeScript(strict) + **Tailwind CSS v4**.

### 데이터 흐름 (SSOT = 데이터베이스)

- `prisma/schema.prisma` — `Product` 모델 → `products` 테이블. 코드는 camelCase, DB 컬럼은 snake_case(`imageUrl` → `@map("image_url")`).
- `prisma/seed.ts` — PRD "샘플 데이터" 표의 상품 6종. `pnpm db:seed`로 `dev.db`에 넣는다.
- `src/lib/prisma.ts` — better-sqlite3 어댑터로 `generated/prisma` 클라이언트를 만드는 단일 인스턴스. 데이터 접근은 이 `prisma`만 쓴다.
- 정적 배열(`src/data/products.ts`)은 **없다**. 상품 데이터를 하드코딩하는 코드를 새로 만들지 말 것.

### API (Route Handler)

- `src/app/api/products/route.ts` — `GET /api/products`. `findMany({ orderBy: { id: "asc" } })`로 전체 목록을 내려준다.
- `src/app/api/products/[id]/route.ts` — `GET /api/products/[id]`. `findUnique`로 조회하고 없는 id는 **404 + 에러 JSON**.
- 둘 다 `Product` 모델 모양 그대로 내려준다(필드 추리 금지). `params`는 **Promise**라 `await`로 풀어야 한다(Next.js 16).

### 화면

- `src/app/products/page.tsx` — `GET /api/products`를 `fetch(..., { cache: "no-store" })`로 받아 1/2/3열 그리드로 렌더한다.
- `src/app/products/[id]/page.tsx` — 같은 방식으로 상세를 받고, 응답이 `!ok`면 `notFound()`(404)로 보낸다.
- 두 화면의 BASE_URL은 `NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"` 이다.

### 컴포넌트·스타일·설정

- `src/components/ProductCard.tsx` — 카드 전체가 `/products/[id]`로 가는 링크. 화면들이 공유하는 `Product` 인터페이스도 여기서 export 한다.
- `src/app/tokens.css` — 디자인 토큰(Primitive → Semantic). 화면 코드는 **Semantic 토큰만** 쓴다(`docs/design/design-tokens.md` — `front-qa`가 검증).
- `src/app/layout.tsx` — `<html lang="ko">`로 감싸고 `children`을 `<main>`에 렌더한다.
- `src/app/globals.css` — Tailwind 지시어. `public/images/product-01.png` ~ `product-06.png` — 상품 6종 이미지(`imageUrl`과 1:1 대응).
- `next.config.ts` — `images.unoptimized: true`. 실습 중 같은 파일명으로 이미지를 교체해도 `next/image` 캐시 때문에 옛 이미지가 남는 문제를 피하려는 설정이다.
- **경로 별칭**: `@/*` → `src/*` (tsconfig).

### 테스트 (현재 16개)

- `format.test.ts`(3) · `ProductCard.test.tsx`(3) · `api/products/route.test.ts`(3) · `api/products/[id]/route.test.ts`(2) · `products/[id]/page.test.tsx`(3) · `smoke.test.tsx`(2).
- `vitest.config.mts` — jsdom, `@` alias, `fileParallelism: false`(SQLite 파일 잠금 회피), `DATABASE_URL=file:./test.db`.
- `vitest.global-setup.ts` — 매 실행 전 `test.db`를 지우고 `prisma migrate deploy` + `db seed`로 항상 같은 6개 상품에서 시작한다.

### 아직 없는 것

- `src/app/page.tsx` — 홈(`/`)이 없어서 `pnpm dev` 후 `/`는 404다. PRD §3 구조에는 이미 정의되어 있다.
- `src/components/Header.tsx` — 공통 헤더(사이트명 "패캠 스토어" → `/products`). PRD는 루트 레이아웃에 포함으로 적혀 있다.

## 이 코드베이스의 규칙 (PRD 기반)

- 사용자 노출 텍스트는 **모두 한글**.
- 가격 표시는 반드시 `src/lib/format.ts`의 `formatPrice()`를 사용한다 (`12,000원` 형식). 직접 포맷하지 말 것.
- 이미지는 **`next/image`**만 사용하고 `imageUrl`은 `/images/`로 시작하는 로컬 경로만. 모든 이미지에 `alt`(상품명) 필수.
- `any` 금지. 컴포넌트·데이터에 명시적 타입.
- 상품을 추가할 때는 `prisma/seed.ts` 배열에 항목을 넣고 `pnpm db:seed`로 반영한다. 대응하는 이미지를 `public/images/`에 둔다. `id`는 고유 문자열, `price`는 정수(원).
- 데이터 접근은 `src/lib/prisma.ts`의 `prisma`만 사용한다. 페이지는 API를 `fetch`로 읽고, API 밖에서 DB를 직접 만지지 않는다.
