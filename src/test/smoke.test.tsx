import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

function formatPrice(n: number) {
  return `${n.toLocaleString("ko-KR")}원`;
}

describe("formatPrice", () => {
  it('12000원을 "12,000원"으로 표시한다', () => {
    expect(formatPrice(12000)).toBe("12,000원");
  });
});

it("버튼을 사용자 관점으로 찾을 수 있다", () => {
  render(<button>장바구니 담기</button>);
  expect(screen.getByRole("button", { name: "장바구니 담기" })).toBeInTheDocument();
});
