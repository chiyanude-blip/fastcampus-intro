import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

/**
 * 상품 카드 — PRD feature-01 §4.
 * 카드 전체가 `/products/[id]`로 이동하는 링크이고,
 * 스타일은 tokens.css의 시맨틱 토큰만 사용한다 (docs/design/design-tokens.md §4).
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="block overflow-hidden rounded-card border border-border-default bg-bg-surface transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square w-full">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-1 p-4">
        <h2 className="text-lg font-bold text-text-primary">{product.name}</h2>
        <p className="font-semibold text-text-brand">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
