import { PRODUCTS } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";

const bestProducts = PRODUCTS.filter((p) => p.category === "best");

export default function BestPage() {
  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">베스트</h1>
          <p className="text-bakery-brown-light">
            고객님께 가장 사랑받는 명장의 베스트 상품입니다.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
