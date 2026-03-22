import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/dummy";

function formatPrice(price: number) {
  return new Intl.NumberFormat("ko-KR").format(price) + "원";
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-cream-100 rounded-xl overflow-hidden border border-cream-300 
                 hover:border-bakery-gold/50 hover:shadow-lg transition-all duration-300"
    >
      <div className="relative aspect-square bg-cream-200 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-bakery-gold text-cream-100 text-xs font-medium rounded">
            NEW
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-bakery-brown group-hover:text-bakery-gold transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-bakery-brown-light mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-semibold text-bakery-brown">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-cream-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
