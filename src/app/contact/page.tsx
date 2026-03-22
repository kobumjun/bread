export default function ContactPage() {
  return (
    <div className="py-12">
      <div className="container-narrow max-w-3xl">
        <div className="mb-10">
          <h1 className="font-serif text-3xl font-semibold text-bakery-brown mb-2">문의하기</h1>
          <p className="text-bakery-brown-light">궁금한 점이 있으시면 편하게 연락해 주세요.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-xl bg-cream-100 border border-cream-300">
            <h3 className="font-serif font-semibold text-bakery-brown mb-4">고객센터</h3>
            <ul className="space-y-3 text-bakery-brown-light">
              <li className="flex items-start gap-3">
                <span className="font-medium text-bakery-brown shrink-0">전화</span>
                <span>055-000-0000</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-medium text-bakery-brown shrink-0">운영시간</span>
                <span>09:00 ~ 18:00 (점심 12:00~13:00)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-medium text-bakery-brown shrink-0">휴무</span>
                <span>매주 일요일, 공휴일</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-cream-100 border border-cream-300">
            <h3 className="font-serif font-semibold text-bakery-brown mb-4">카카오톡 문의</h3>
            <p className="text-bakery-brown-light mb-4">
              카카오톡 채널 &apos;김덕규과자점&apos;을 검색하여 1:1 문의를 남겨주시면 빠르게 답변드립니다.
            </p>
            <button
              type="button"
              className="px-4 py-2 bg-[#FEE500] text-[#191919] rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              카카오톡 채널 열기
            </button>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-cream-100 border border-cream-300">
          <h3 className="font-serif font-semibold text-bakery-brown mb-4">문의하기 폼</h3>
          <p className="text-sm text-bakery-brown-light mb-6">
            아래 폼에 내용을 작성해 주시면 영업일 기준 1~2일 내 답변드리겠습니다.
          </p>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-bakery-brown mb-2">
                이름
              </label>
              <input
                type="text"
                id="name"
                placeholder="이름을 입력해 주세요"
                className="w-full px-4 py-3 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown placeholder-bakery-brown-light/60 focus:outline-none focus:ring-2 focus:ring-bakery-gold/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-bakery-brown mb-2">
                이메일
              </label>
              <input
                type="email"
                id="email"
                placeholder="이메일을 입력해 주세요"
                className="w-full px-4 py-3 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown placeholder-bakery-brown-light/60 focus:outline-none focus:ring-2 focus:ring-bakery-gold/30"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-bakery-brown mb-2">
                연락처
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="연락처를 입력해 주세요"
                className="w-full px-4 py-3 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown placeholder-bakery-brown-light/60 focus:outline-none focus:ring-2 focus:ring-bakery-gold/30"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-bakery-brown mb-2">
                문의 유형
              </label>
              <select
                id="subject"
                className="w-full px-4 py-3 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown focus:outline-none focus:ring-2 focus:ring-bakery-gold/30"
              >
                <option value="">선택해 주세요</option>
                <option value="order">주문/배송 문의</option>
                <option value="product">상품 문의</option>
                <option value="exchange">교환/반품 문의</option>
                <option value="etc">기타</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-bakery-brown mb-2">
                문의 내용
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="문의 내용을 자세히 적어 주세요"
                className="w-full px-4 py-3 rounded-lg border border-cream-300 bg-cream-50 text-bakery-brown placeholder-bakery-brown-light/60 focus:outline-none focus:ring-2 focus:ring-bakery-gold/30 resize-none"
              />
            </div>
            <button type="button" className="btn-primary w-full sm:w-auto">
              문의하기
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
