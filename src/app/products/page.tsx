import { ProductCard, type Product } from "@/components/ProductCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

/**
 * 상품 목록 페이지 — PRD feature-01.
 * 데이터는 GET /api/products 응답으로 받아 렌더링한다 (갱신된 PRD §5).
 */
export default async function ProductsPage() {
  const response = await fetch(`${BASE_URL}/api/products`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("상품 목록을 불러오지 못했습니다");
  }
  const products: Product[] = await response.json();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-text-primary">상품 목록</h1>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
