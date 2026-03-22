import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS_LIST } from "@/data/dummy";

export async function generateStaticParams() {
  return NEWS_LIST.map((n) => ({ slug: n.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = NEWS_LIST.find((n) => n.slug === slug);

  if (!news) notFound();

  return (
    <div className="py-12">
      <div className="container-narrow max-w-3xl">
        <article>
          <div className="mb-8">
            <span className="text-sm text-bakery-brown-light">{news.date}</span>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-bakery-brown mt-2">
              {news.title}
            </h1>
          </div>

          {news.image && (
            <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
              <Image
                src={news.image}
                alt={news.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none text-bakery-brown-light whitespace-pre-line">
            {news.content}
          </div>
        </article>

        <div className="mt-12 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-bakery-brown-light hover:text-bakery-gold transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            목록으로
          </Link>
        </div>
      </div>
    </div>
  );
}
