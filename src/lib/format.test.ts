import { describe, expect, it } from "vitest";
import { formatPrice } from "./format";

describe("formatPrice", () => {
  it('12000원을 "12,000원"으로 표시한다', () => {
    expect(formatPrice(12000)).toBe("12,000원");
  });

  it("29000원은 \"29,000원\"으로 표시한다", () => {
    expect(formatPrice(29000)).toBe("29,000원");
  });

  it("1000원 미만도 콤마 규칙 그대로 표시한다", () => {
    expect(formatPrice(999)).toBe("999원");
  });
});
