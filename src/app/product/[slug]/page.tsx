import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/dummy";

function formatPrice(price: number) {
  return new Intl.NumberFormat("ko-KR").format(price) + "원";
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="lg:w-1/2 shrink-0">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-cream-200">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col">
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-bakery-brown mb-2">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-semibold text-bakery-brown">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-cream-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <p className="text-bakery-brown-light leading-relaxed mb-8">{product.description}</p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-bakery-brown">수량</label>
                <select className="px-4 py-2 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n}개
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" className="btn-primary flex-1 sm:flex-initial">
                장바구니 담기
              </button>
              <button type="button" className="btn-outline flex-1 sm:flex-initial">
                바로 구매
              </button>
            </div>

            <div className="text-sm text-bakery-brown-light space-y-1">
              <p>• 배송비: 3,000원 (30,000원 이상 무료)</p>
              <p>• 제조일로부터 3~5일 보관 가능</p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-cream-300 pt-12">
          <div className="flex gap-6 border-b border-cream-300 mb-8">
            <button
              type="button"
              className="pb-4 border-b-2 border-bakery-brown text-bakery-brown font-medium"
            >
              상세설명
            </button>
            <button type="button" className="pb-4 text-bakery-brown-light hover:text-bakery-brown">
              배송안내
            </button>
            <button type="button" className="pb-4 text-bakery-brown-light hover:text-bakery-brown">
              교환/반품
            </button>
          </div>

          <div className="prose prose-lg max-w-none text-bakery-brown-light">
            <h3 className="text-bakery-brown font-medium mb-4">상세설명</h3>
            <p className="mb-4">
              {product.name}은 김덕규 명장이 직접 레시피를 개발하고 매일 아침 손으로 구운 제품입니다.
              정직한 재료와 끈기 있는 숙성 과정을 거쳐, 빵과 과자 본연의 맛을 살렸습니다.
            </p>
            <h3 className="text-bakery-brown font-medium mb-4">배송안내</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>평균 2~3일 소요 (지역에 따라 다를 수 있습니다)</li>
              <li>30,000원 이상 구매 시 무료 배송</li>
              <li>신선식품 특성상 냉장 배송됩니다</li>
            </ul>
            <h3 className="text-bakery-brown font-medium mb-4">교환/반품</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>제조일로부터 3일 이내, 미개봉 시에만 가능</li>
              <li>제품 하자 시 100% 환불 또는 교환</li>
              <li>단순 변심 시 반품비는 고객 부담</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-bakery-brown-light hover:text-bakery-gold transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            상품 목록으로
          </Link>
        </div>
      </div>
    </div>
  );
}
