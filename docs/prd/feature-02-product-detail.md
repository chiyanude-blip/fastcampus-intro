# 기능 2. 상품 상세 / 조회 (`/products/[id]`)

> 공통 사양(기술 스택, 데이터 모델, 프로젝트 구조, 유틸)은 [`README.md`](./README.md)를 참조한다.

## 1. 개요
개별 상품의 상세 정보를 보여주는 화면. 이미지, 상품명, 가격, 설명을 노출한다.

## 2. 사용자 스토리
- 사용자로서, 특정 상품의 큰 이미지와 상세 설명을 보고 싶다. 구매를 판단하기 위해서.
- 사용자로서, 상세 화면에서 목록으로 쉽게 돌아가고 싶다.

## 3. 대상 파일

### 백엔드 (구현 예정)
- `prisma/schema.prisma` — `Product` 모델 (→ `products` 테이블, SQLite) — **공통 사양으로 이미 구현 완료**
- `prisma/seed.ts` — PRD 확정 상품 6개 시드 스크립트 (`pnpm db:seed`) — **공통 사양으로 이미 구현 완료**
- `src/lib/prisma.ts` — Prisma 클라이언트 singleton (better-sqlite3 어댑터) — **공통 사양으로 이미 구현 완료**
- `src/app/api/products/[id]/route.ts` — `GET /api/products/[id]` 상품 상세 API (기능 2에서 신규 추가)
- `src/app/api/products/[id]/route.test.ts` — API 계약 테스트 (기능 2에서 신규 추가)

### 프론트엔드 (구현 예정)
- `src/app/products/[id]/page.tsx` — 상세 페이지

### API 계약 (`GET /api/products/[id]`) — 설계 (기능 2 구현 시 확정)
- 응답: `200` + JSON 객체. 필드는 공통 사양의 `Product` 모양 그대로 — `id`, `name`, `price`, `imageUrl`, `description`.
- 없는 `id`: `404` + 에러 응답.
- 데이터 출처: `prisma.product.findUnique({ where: { id } })` (DB의 `products` 테이블).

## 4. 화면 / UI
- 2단 레이아웃(데스크톱): 좌측 상품 이미지, 우측 상품 정보. 모바일에서는 세로 스택.
- 노출 항목:
  - 상품 이미지 (`imageUrl`, 크게, `next/image`, `alt`=상품명).
  - 상품명 (`name`, 제목 스타일).
  - 가격 (`price`, `formatPrice`로 `12,000원` 형식, 강조).
  - 상세 설명 (`description`).
- **"목록으로 돌아가기"** 링크/버튼 → `/products` (`next/link`).

## 5. 동작 규칙
- 데이터는 `GET /api/products/[id]` 응답으로 받는다 (또는 서버 컴포넌트에서 `prisma.product.findUnique`로 직접 조회).
- 해당 `id`의 상품이 **없으면**(API `404`) Next.js `notFound()`를 호출해 404 화면을 노출한다.
- (권장) `generateStaticParams`로 6개 상품 경로를 정적 생성한다.

## 6. 수용 기준 (Acceptance Criteria)
- [ ] `/products/1` 접속 시 id가 `1`인 상품의 이미지·이름·가격·설명이 표시된다.
- [ ] 존재하지 않는 id(예: `/products/999`) 접속 시 404 화면이 노출된다.
- [ ] "목록으로 돌아가기"를 누르면 `/products`로 이동한다.
- [ ] 가격이 `formatPrice`로 콤마 포맷(`원` 포함)으로 표시된다.
- [ ] 상품 이미지에 `alt`(상품명)가 지정된다.
