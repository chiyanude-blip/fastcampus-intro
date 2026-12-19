import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * `GET /api/products/[id]` — 단일 상품 상세를 JSON으로 반환한다.
 *
 * 프론트엔드 상품 상세 화면(`/products/[id]`)의 노출 항목
 * (imageUrl → next/image, name, price → formatPrice, description)에 필요한
 * 값을 Product 모델 그대로(모양 동일) 내려주기 위해 필드 추리를 하지 않는다.
 * 없는 id는 404 + 에러 JSON으로 응답한다 (화면은 이 신호로 notFound()를 쓴다).
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const { id } = await context.params; // Next.js 16: params는 Promise
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    return NextResponse.json(
      { error: `id가 ${id}인 상품을 찾을 수 없습니다` },
      { status: 404 },
    );
  }

  return NextResponse.json(product);
}
