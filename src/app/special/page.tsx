import Image from "next/image";
import { PRODUCTS } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";
import EmptyState from "@/components/EmptyState";

const specialProducts = PRODUCTS.filter((p) => p.category === "special");

export default function SpecialPage() {
  return (
    <div>
      <section className="relative h-64 bg-bakery-brown-dark overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=1920&q=80"
          alt="김해 가야 특산품"
          fill
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-bakery-brown-dark/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream-100 mb-2">
            김해 가야 특산품
          </h1>
          <p className="text-cream-200/90">
            가야 지역의 맛과 정성을 담은 선물용 특산 제품
          </p>
        </div>
      </section>

      <div className="py-12">
        <div className="container-narrow">
          {specialProducts.length > 0 ? (
            <>
              <p className="mb-10 text-bakery-brown-light">
                김해 가야 지역 특산 쌀과 로컬 재료로 만든 프리미엄 선물세트와 제품을 소개합니다.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {specialProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              title="준비 중인 특산품이 없습니다"
              description="곧 김해 가야 지역 특산품을 준비하여 선보이겠습니다."
            />
          )}
        </div>
      </div>
    </div>
  );
}
