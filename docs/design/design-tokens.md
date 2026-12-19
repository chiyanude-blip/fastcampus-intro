# 패캠 스토어 디자인 토큰 시스템

> **이 문서의 역할**: 프론트엔드 화면(상품 목록·상세·공통 UI)이 **같은 값의 사본을 쓰지 않고**
> 토큰이라는 단일 출처에서 스타일 값이 흘러오도록 하는 설계 명세(SSOT)다.
> 실제 토큰 정의는 `src/app/tokens.css` (Tailwind CSS v4 `@theme`)에 있고, `globals.css`가 이를 import 한다.

## 1. 참고문서

| 출처 | 참고한 것 |
|---|---|
| [KRDS 디자인 토큰 스타일 가이드](https://krds.go.kr/html/site/style/style_07.html) | 3레벨 토큰 아키텍처(Primitive → Semantic → Component), 네이밍 규약, 모드(화면 모드) 개념 |
| [패스트캠퍼스 (구독 이벤트 페이지)](https://fastcampus.co.kr/event_online_subscription_2612) | 실제 사용 중인 색상 팔레트·서체(Pretendard) — CDN CSS에서 추출 |

## 2. 토큰 아키텍처 — 3레벨 (KRDS 채택)

```
Primitive (기본 값)  →  Semantic (의미 부여)  →  Component (컴포넌트 적용)
  #fc1c49              --color-brand            (미래) --store-card--surface-*
  gray-950: #171b1f    --color-text-primary
```

- **Primitive**: 기본 디자인 속성의 원시 값. **직접 쓰지 않고 참조만 한다.**
- **Semantic**: Primitive를 참조해 "역할"을 부여. 화면 코드는 **이 레벨만** 직접 사용한다.
- **Component**: Semantic을 참조하는 컴포넌트 단위 토큰. KRDS 규약대로 **코드에서 정의**하며,
  아직 정의하지 않는다 (컴포넌트 구현 시 5절의 예시 규칙으로 추가).

 Primitive 값을 바꾸면 Semantic·화면 전체에 자동 반영되는 것이 이 구조의 목표다.

## 3. Primitive 토큰

### 3.1 색상 — 브랜드 (패스트캠퍼스에서 추출)

| 토큰 | 값 | 출처 |
|---|---|---|
| `--color-brand-500` | `#fc1c49` | 패스트캠퍼스 CDN CSS에서 최다 빈출 (287회) — 브랜드 레드 |

500을 기준으로 한 파생 램프(브랜드 컬러의 밝은/어두운 변형 — Design 결정):

| 토큰 | 값 | 용도 |
|---|---|---|
| `--color-brand-50` | `#fff0f3` | 브랜드 배경 연한 톤 |
| `--color-brand-100` | `#ffdfe6` | 배지·태그 배경 |
| `--color-brand-400` | `#ff4d75` | 호버 전 단계 |
| `--color-brand-500` | `#fc1c49` | **브랜드 기본** |
| `--color-brand-600` | `#e90f3e` | 호버 |
| `--color-brand-700` | `#c20a33` | 눌러진 상태 |

### 3.2 색상 — 보조 액센트 (패스트캠퍼스에서 추출)

| 토큰 | 값 | 패스트캠퍼스 용도 |
|---|---|---|
| `--color-teal-400` | `#50e3c2` | 강조 포인트 (빈출 44회) |
| `--color-orange-400` | `#ff7450` | 세일·해시태그 강조 (빈출 21회) |
| `--color-blue-400` | `#3b83ff` | 정보성 링크 (빈출 21회) |

### 3.3 색상 — 중성 그レイ (패스트캠퍼스에서 추출, 8+단계)

| 토큰 | 값 |
|---|---|
| `--color-gray-50` | `#f5f5f6` |
| `--color-gray-100` | `#e7e7e8` |
| `--color-gray-200` | `#cfd0d1` |
| `--color-gray-300` | `#b7b9ba` |
| `--color-gray-400` | `#a0a2a3` |
| `--color-gray-500` | `#8a8c8d` |
| `--color-gray-600` | `#747678` |
| `--color-gray-700` | `#4b4d4f` |
| `--color-gray-800` | `#37393b` |
| `--color-gray-900` | `#252729` |
| `--color-gray-950` | `#171b1f` |

### 3.4 타이포그래피

- 서체: **Pretendard Variable → Pretendard** (패스트캠퍼스와 동일), 시스템 폰트 폴백.
- 크기·굵기 스텝: Tailwind 기본 스케일(`text-sm` ~ `text-4xl`)을 그대로 사용 — 별도primitive 정의 없음.

### 3.5 간격·모서리

- 간격: Tailwind 기본 4px 배수 스케일 사용 (KRDS의 4/8/16/20과 동일 계열).
- 모서리: `--radius-card: 0.75rem` (상품 카드), `--radius-button: 0.5rem` (버튼·뱃지). Design 결정.

## 4. Semantic 토큰 (화면 코드가 직접 쓰는 유일한 레벨)

| 토큰 | 참조 (Primitive) | 의미 |
|---|---|---|
| `--color-bg-page` | `gray-50` | 페이지 배경 |
| `--color-bg-surface` | `white` | 카드·표면 배경 |
| `--color-bg-brand` | `brand-500` | 브랜드 강조 영역 배경 |
| `--color-text-primary` | `gray-950` | 본문·제목 글자 |
| `--color-text-secondary` | `gray-600` | 부가 설명 글자 |
| `--color-text-muted` | `gray-400` | 비활성·placeholder |
| `--color-text-inverse` | `white` | 브랜드 위 글자 |
| `--color-text-brand` | `brand-600` | 링크·강조 글자 |
| `--color-border-default` | `gray-200` | 카드·구분선 테두리 |
| `--radius-card` | (3.5) | 카드 모서리 |
| `--radius-button` | (3.5) | 버튼·뱃지 모서리 |

사용 예 (미래에 구현할 화면 코드가 이렇게 쓴다):

```tsx
<div className="bg-bg-surface border-border-default rounded-card p-6">
  <h2 className="text-text-primary text-xl font-bold">미니멀 화이트 머그컵</h2>
  <p className="text-text-secondary text-sm">12,000원</p>
</div>
```

## 5. Component 토큰 — 규칙만 정의 (구현 없음)

KRDS 규약: 컴포넌트 구현 시 Semantic을 참조해 코드에서 정의한다.
표기는 `--namespace-component--theme-type-size-modifier`, 컴포넌트명 뒤에 `--`를 붙인다.

예시 (아직 만들지 않음): `--store-card--surface-bg`(= `bg-surface`), `--store-card--surface-radius`(= `radius-card`).

## 6. 모드 (KRDS "선명한 화면 모드" 개념 준용)

`prefers-color-scheme: dark`에서 **Semantic 토큰만** 다른 Primitive로 재매핑한다.
화면 코드는 그대로 두어도 자동 반영되는 것이 목표다 (Primitive를 직접 쓰지 않는 이유).

## 7. 구현 위치

- 토큰 정의: `src/app/tokens.css` 의 `@theme` 블록 (Tailwind CSS v4). `src/app/globals.css`가 import.
- 토큰 = CSS 변수이므로 `bg-bg-page`, `text-text-primary` 같은 유틸리티 클래스와 `var(--color-...)` 양쪽으로 쓸 수 있다.
- **화면 코드는 Semantic 토큰만** 사용한다. Primitive(`gray-*`, `brand-*`) 직접 사용은 리뷰에서 반려 대상.
- 자동 검증: `/prompts:front-qa` 커맨드로 변경분의 토큰 준수를 검사한다 (`.codex/prompts/front-qa.md`).
