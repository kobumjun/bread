import Link from "next/link";
import { NOTICES } from "@/data/dummy";

const pinnedNotices = NOTICES.filter((n) => n.isPinned);
const regularNotices = NOTICES.filter((n) => !n.isPinned);
const sortedNotices = [...pinnedNotices, ...regularNotices];

export default function NoticePage() {
  return (
    <div className="py-12">
      <div className="container-narrow max-w-3xl">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">공지사항</h1>
          <p className="text-bakery-brown-light">중요한 소식을 전해드립니다.</p>
        </div>

        <div className="border border-cream-300 rounded-xl overflow-hidden bg-cream-100">
          {sortedNotices.map((notice) => (
            <Link
              key={notice.id}
              href={`/notice/${notice.slug}`}
              className="flex items-center gap-4 px-6 py-4 border-b border-cream-300 last:border-0 
                       hover:bg-cream-200/50 transition-colors"
            >
              {notice.isPinned && (
                <span className="shrink-0 px-2 py-0.5 bg-bakery-gold/20 text-bakery-gold text-xs font-medium rounded">
                  고정
                </span>
              )}
              <span className="flex-1 font-medium text-bakery-brown truncate">{notice.title}</span>
              <span className="shrink-0 text-sm text-bakery-brown-light">{notice.date}</span>
              <svg
                className="w-4 h-4 text-bakery-brown-light shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
