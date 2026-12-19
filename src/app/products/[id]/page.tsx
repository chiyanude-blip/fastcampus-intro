import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/components/ProductCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

/**
 * 상품 상세 페이지 — PRD feature-02.
 * 데이터는 GET /api/products/[id] 응답으로 받고 (갱신된 PRD §5),
 * 없는 id는 notFound()로 404 화면을 노출한다.
 * 스타일은 tokens.css의 시맨틱 토큰만 사용한다.
 */
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // Next.js 16: params는 Promise
  const response = await fetch(`${BASE_URL}/api/products/${id}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    notFound();
  }
  const product: Product = await response.json();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-card border border-border-default bg-bg-surface">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-text-primary">
            {product.name}
          </h1>
          <p className="text-2xl font-bold text-text-brand">
            {formatPrice(product.price)}
          </p>
          <p className="leading-relaxed text-text-secondary">
            {product.description}
          </p>
          <Link
            href="/products"
            className="inline-block rounded-button border border-border-default bg-bg-surface px-4 py-2 font-semibold text-text-primary transition-colors hover:bg-bg-page"
          >
            ← 목록으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
