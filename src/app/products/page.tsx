"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = [
  { id: "all", label: "전체" },
  { id: "best", label: "베스트" },
  { id: "bread", label: "일반빵" },
  { id: "baked", label: "구움과자" },
  { id: "special", label: "김해가야특산품" },
];

const SORT_OPTIONS = [
  { id: "latest", label: "최신순" },
  { id: "popular", label: "인기순" },
  { id: "price-asc", label: "낮은 가격순" },
  { id: "price-desc", label: "높은 가격순" },
];

export default function ProductsPage() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("latest");

  const filteredProducts =
    category === "all"
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">전체 상품</h1>
          <p className="text-bakery-brown-light">명장의 모든 상품을 한곳에서 만나보세요.</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  category === cat.id
                    ? "bg-bakery-brown text-cream-100"
                    : "bg-cream-200 text-bakery-brown hover:bg-cream-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-bakery-brown-light">정렬</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown text-sm"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
