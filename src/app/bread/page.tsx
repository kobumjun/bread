import { PRODUCTS } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";
import EmptyState from "@/components/EmptyState";

const breadProducts = PRODUCTS.filter((p) => p.category === "bread");

export default function BreadPage() {
  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">일반빵</h1>
          <p className="text-bakery-brown-light">
            매일 아침 손으로 직접 구운 다양한 빵을 만나보세요.
          </p>
        </div>
        {breadProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {breadProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="준비 중인 상품이 없습니다"
            description="곧 다양한 일반빵을 준비하여 선보이겠습니다."
          />
        )}
      </div>
    </div>
  );
}
