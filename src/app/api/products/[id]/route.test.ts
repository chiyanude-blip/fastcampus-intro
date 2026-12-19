// @vitest-environment node
import { describe, expect, it } from "vitest";
import { GET } from "./route";

function makeContext(id: string): { params: Promise<{ id: string }> } {
  return { params: Promise.resolve({ id }) };
}

describe("GET /api/products/[id]", () => {
  it("id가 1인 상품을 PRD 표 그대로의 필드로 JSON 응답한다", async () => {
    const res = await GET(
      new Request("http://localhost/api/products/1"),
      makeContext("1"),
    );

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Object.keys(body).sort()).toEqual(
      ["description", "id", "imageUrl", "name", "price"].sort(),
    );
    expect(body).toMatchObject({
      id: "1",
      name: "미니멀 화이트 머그컵",
      price: 12000,
      imageUrl: "/images/product-01.png",
    });
    expect(typeof body.description).toBe("string");
    expect(body.description.length).toBeGreaterThan(0);
  });

  it("존재하지 않는 id는 404와 에러 JSON으로 응답한다", async () => {
    const res = await GET(
      new Request("http://localhost/api/products/999"),
      makeContext("999"),
    );

    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.error).toContain("999");
  });
});
