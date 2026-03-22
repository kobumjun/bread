import Link from "next/link";
import Image from "next/image";
import { SITE_NAME, PRODUCTS, NOTICES, NEWS_LIST } from "@/data/dummy";
import ProductCard from "@/components/ProductCard";

const bestProducts = PRODUCTS.filter((p) => p.category === "best").slice(0, 6);

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] bg-bakery-brown-dark overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80"
          alt="명장의 빵"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bakery-brown-dark/90 via-bakery-brown-dark/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-cream-200 text-sm tracking-[0.3em] mb-4">MASTER BAKER NO.14</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-cream-100 mb-4">
            정직한 재료, 끈기의 숙성
          </h2>
          <p className="text-cream-200/90 max-w-xl text-lg">
            40년 장인정신으로 빚은 빵과 과자.
            <br className="hidden sm:block" />
            김해 가야의 풍미를 담았습니다.
          </p>
        </div>
      </section>

      {/* Brand Intro */}
      <section className="py-16 bg-cream-100">
        <div className="container-narrow text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-bakery-brown mb-6">
            {SITE_NAME}
          </h2>
          <p className="max-w-2xl mx-auto text-bakery-brown-light leading-relaxed">
            프랑스와 일본에서 수련한 기술을 바탕으로, 김덕규 명장은 40년간 정직한 재료와 끈기 있는
            숙성만이 진정한 맛을 만든다는 신념으로 빵을 빚어왔습니다. 김해 가야 지역의 정체성을 담은
            제과제빵으로 여러분께 품격 있는 맛을 선사합니다.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container-narrow">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-bakery-brown">
              대표 상품
            </h2>
            <Link
              href="/best"
              className="text-bakery-brown-light hover:text-bakery-gold text-sm font-medium transition-colors"
            >
              전체 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Notice & News Preview */}
      <section className="py-16 bg-cream-100">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-serif text-xl font-semibold text-bakery-brown">공지사항</h2>
                <Link
                  href="/notice"
                  className="text-bakery-brown-light hover:text-bakery-gold text-sm font-medium transition-colors"
                >
                  더보기 →
                </Link>
              </div>
              <ul className="space-y-3">
                {NOTICES.slice(0, 3).map((notice) => (
                  <li key={notice.id}>
                    <Link
                      href={`/notice/${notice.slug}`}
                      className="flex items-center gap-3 py-2 border-b border-cream-300 last:border-0 hover:text-bakery-gold transition-colors"
                    >
                      {notice.isPinned && (
                        <span className="shrink-0 px-1.5 py-0.5 bg-bakery-gold/20 text-bakery-gold text-xs rounded">
                          고정
                        </span>
                      )}
                      <span className="truncate flex-1">{notice.title}</span>
                      <span className="text-sm text-bakery-brown-light shrink-0">
                        {notice.date}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-serif text-xl font-semibold text-bakery-brown">새로운 소식</h2>
                <Link
                  href="/news"
                  className="text-bakery-brown-light hover:text-bakery-gold text-sm font-medium transition-colors"
                >
                  더보기 →
                </Link>
              </div>
              <ul className="space-y-4">
                {NEWS_LIST.slice(0, 2).map((news) => (
                  <li key={news.id}>
                    <Link
                      href={`/news/${news.slug}`}
                      className="block p-4 rounded-lg bg-cream-50 border border-cream-300 hover:border-bakery-gold/30 transition-colors"
                    >
                      <h3 className="font-medium text-bakery-brown mb-1 line-clamp-1">
                        {news.title}
                      </h3>
                      <p className="text-sm text-bakery-brown-light line-clamp-2">{news.excerpt}</p>
                      <span className="text-xs text-bakery-brown-light mt-2 block">{news.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
