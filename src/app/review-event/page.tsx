import Image from "next/image";

export default function ReviewEventPage() {
  return (
    <div>
      <section className="relative h-64 sm:h-80 bg-bakery-brown-dark overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1920&q=80"
          alt="리뷰 이벤트"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-bakery-brown-dark/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream-100 mb-2">
            리뷰 이벤트
          </h1>
          <p className="text-cream-200">소중한 리뷰를 남겨주시면 감사 선물을 드립니다!</p>
        </div>
      </section>

      <div className="py-12">
        <div className="container-narrow max-w-3xl">
          <div className="space-y-12">
            <section className="p-8 rounded-xl bg-cream-100 border border-cream-300">
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">참여 방법</h2>
              <ol className="space-y-3 text-bakery-brown-light">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-bakery-gold/20 text-bakery-gold 
                                 flex items-center justify-center text-sm font-medium">1</span>
                  상품을 구매해 주세요.
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-bakery-gold/20 text-bakery-gold 
                                 flex items-center justify-center text-sm font-medium">2</span>
                  배송 완료 후 상품 리뷰를 작성해 주세요.
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-bakery-gold/20 text-bakery-gold 
                                 flex items-center justify-center text-sm font-medium">3</span>
                  사진 리뷰 작성 시 추가 혜택을 드립니다.
                </li>
              </ol>
            </section>

            <section className="p-8 rounded-xl bg-cream-100 border border-cream-300">
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">혜택 안내</h2>
              <ul className="space-y-2 text-bakery-brown-light">
                <li>• 텍스트 리뷰: 1,000원 상당 쿠폰</li>
                <li>• 사진 리뷰: 2,000원 상당 쿠폰 + 다음 구매 시 소량 시식품 증정</li>
                <li>• 베스트 리뷰 선정 시: 10,000원 상당 선물세트</li>
              </ul>
            </section>

            <section className="p-8 rounded-xl bg-cream-200/50 border border-cream-300">
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">유의사항</h2>
              <ul className="space-y-2 text-sm text-bakery-brown-light">
                <li>• 이벤트 기간: 상시 진행</li>
                <li>• 리뷰는 구매 확정 후 작성 가능합니다.</li>
                <li>• 부적절한 리뷰(허위, 도용 등)는 혜택 지급에서 제외됩니다.</li>
                <li>• 혜택은 이벤트 상황에 따라 변경될 수 있습니다.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
