import { PRODUCTS } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";

const bakedProducts = PRODUCTS.filter((p) => p.category === "baked");

export default function BakedPage() {
  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">구움과자</h1>
          <p className="text-bakery-brown-light">
            휘낭시에, 파운드케이크, 쿠키 등 수제 구움과자를 만나보세요.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bakedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
