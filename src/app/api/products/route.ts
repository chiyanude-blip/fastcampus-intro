import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * `GET /api/products` — 전체 상품 목록을 JSON 배열로 반환한다.
 *
 * 프론트엔드 상품 목록 화면(`/products`)의 그리드 렌더링에 사용한다.
 * 카드가 필요로 하는 값(id → 상세 링크, imageUrl → next/image, name, price)을
 * Product 모델 그대로(모양 동일) 내려주기 위해 필드 추리를 하지 않는다.
 */
export async function GET(): Promise<NextResponse> {
  const products = await prisma.product.findMany({
    orderBy: { id: "asc" },
  });
  return NextResponse.json(products);
}
