interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "등록된 상품이 없습니다",
  description = "조금만 기다려 주시면 다양한 상품을 준비하겠습니다.",
}: EmptyStateProps) {
  return (
    <div className="py-24 flex flex-col items-center justify-center">
      <div className="w-24 h-24 rounded-full bg-cream-200 flex items-center justify-center mb-6">
        <svg
          className="w-12 h-12 text-bakery-brown-light"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      </div>
      <h3 className="text-xl font-serif font-medium text-bakery-brown mb-2">{title}</h3>
      <p className="text-bakery-brown-light text-center max-w-sm">{description}</p>
    </div>
  );
}
