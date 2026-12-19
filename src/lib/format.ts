/**
 * 가격 표시格式 — PRD 공통 사양(docs/prd/README.md §6).
 * 모든 가격 표시는 이 함수를 통해 "12,000원" 형식이 된다.
 */
export function formatPrice(price: number): string {
  return `${price.toLocaleString("ko-KR")}원`;
}
