import Link from "next/link";
import Image from "next/image";
import { NEWS_LIST } from "@/data/dummy";

export default function NewsPage() {
  return (
    <div className="py-12">
      <div className="container-narrow">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">새로운 소식</h1>
          <p className="text-bakery-brown-light">매장 소식, 신제품, 브랜드 이야기를 전해드립니다.</p>
        </div>

        <div className="space-y-6">
          {NEWS_LIST.map((news) => (
            <Link
              key={news.id}
              href={`/news/${news.slug}`}
              className="block group"
            >
              <article className="flex flex-col md:flex-row gap-6 p-6 rounded-xl border border-cream-300 
                                bg-cream-100 hover:border-bakery-gold/40 hover:shadow-lg transition-all">
                {news.image && (
                  <div className="md:w-64 shrink-0 aspect-video md:aspect-square relative rounded-lg overflow-hidden">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h2 className="font-serif text-xl font-medium text-bakery-brown group-hover:text-bakery-gold transition-colors mb-2">
                    {news.title}
                  </h2>
                  <p className="text-bakery-brown-light line-clamp-2 mb-3">{news.excerpt}</p>
                  <span className="text-sm text-bakery-brown-light">{news.date}</span>
                </div>
                <div className="shrink-0 self-center">
                  <svg
                    className="w-5 h-5 text-bakery-brown-light group-hover:text-bakery-gold transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
