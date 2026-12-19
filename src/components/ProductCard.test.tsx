import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProductCard, type Product } from "./ProductCard";

// vitest에 globals가 꺼져 있어 RTL 자동 cleanup이 동작하지 않는다 — 매 테스트 후 직접 정리한다.
afterEach(cleanup);

const product: Product = {
  id: "1",
  name: "미니멀 화이트 머그컵",
  price: 12000,
  imageUrl: "/images/product-01.png",
  description: "테스트용 설명",
};

describe("ProductCard", () => {
  it("상품명이 노출되고 alt가 지정된다", () => {
    render(<ProductCard product={product} />);
    expect(screen.getByRole("heading", { name: "미니멀 화이트 머그컵" })).toBeInTheDocument();
    expect(screen.getByAltText("미니멀 화이트 머그컵")).toBeInTheDocument();
  });

  it("가격은 formatPrice로 콤마 포맷 표시된다", () => {
    render(<ProductCard product={product} />);
    expect(screen.getByText("12,000원")).toBeInTheDocument();
  });

  it("카드 전체가 해당 상품 상세 링크다", () => {
    render(<ProductCard product={product} />);
    expect(screen.getByRole("link", { name: /미니멀 화이트 머그컵/ })).toHaveAttribute(
      "href",
      "/products/1",
    );
  });
});
