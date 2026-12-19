import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProductDetailPage from "./page";

// vitest에 globals가 꺼져 있어 RTL 자동 cleanup이 동작하지 않는다 — 매 테스트 후 직접 정리한다.
afterEach(cleanup);

const product = {
  id: "1",
  name: "미니멀 화이트 머그컵",
  price: 12000,
  imageUrl: "/images/product-01.png",
  description:
    "군더더기 없는 300ml 세라믹 머그컵입니다. 전자레인지와 식기세척기 사용이 가능합니다.",
};

function stubFetch(status: number, body: unknown): void {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({
      ok: status >= 200 && status < 300,
      status,
      json: async () => body,
    })),
  );
}

describe("ProductDetailPage", () => {
  it("id가 1인 상품의 이미지·이름·가격·설명을 표시한다", async () => {
    stubFetch(200, product);
    const ui = await ProductDetailPage({
      params: Promise.resolve({ id: "1" }),
    });
    render(ui);

    expect(
      screen.getByRole("heading", { name: "미니멀 화이트 머그컵" }),
    ).toBeInTheDocument();
    expect(screen.getByAltText("미니멀 화이트 머그컵")).toBeInTheDocument();
    expect(screen.getByText("12,000원")).toBeInTheDocument();
    expect(screen.getByText(/세라믹 머그컵입니다/)).toBeInTheDocument();
  });

  it("목록으로 돌아가기 링크가 /products로 이동한다", async () => {
    stubFetch(200, product);
    const ui = await ProductDetailPage({
      params: Promise.resolve({ id: "1" }),
    });
    render(ui);

    expect(
      screen.getByRole("link", { name: /목록으로 돌아가기/ }),
    ).toHaveAttribute("href", "/products");
  });

  it("존재하지 않는 id는 notFound()로 404를 낸다", async () => {
    stubFetch(404, { error: "id가 999인 상품을 찾을 수 없습니다" });
    await expect(
      ProductDetailPage({ params: Promise.resolve({ id: "999" }) }),
    ).rejects.toBeDefined();
  });
});
