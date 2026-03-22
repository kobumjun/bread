import Link from "next/link";
import { notFound } from "next/navigation";
import { NOTICES } from "@/data/dummy";

export async function generateStaticParams() {
  return NOTICES.map((n) => ({ slug: n.slug }));
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const notice = NOTICES.find((n) => n.slug === slug);

  if (!notice) notFound();

  return (
    <div className="py-12">
      <div className="container-narrow max-w-3xl">
        <article className="border border-cream-300 rounded-xl overflow-hidden bg-cream-100">
          <div className="p-6 sm:p-8 border-b border-cream-300">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {notice.isPinned && (
                <span className="px-2 py-0.5 bg-bakery-gold/20 text-bakery-gold text-xs font-medium rounded">
                  고정 공지
                </span>
              )}
              <span className="text-sm text-bakery-brown-light">{notice.date}</span>
            </div>
            <h1 className="font-serif text-2xl font-semibold text-bakery-brown">{notice.title}</h1>
          </div>
          <div className="p-6 sm:p-8">
            <div className="prose prose-lg max-w-none text-bakery-brown-light whitespace-pre-line">
              {notice.content}
            </div>
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link
            href="/notice"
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
