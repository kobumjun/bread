import Image from "next/image";

export default function SellerPage() {
  return (
    <div>
      <section className="relative h-64 bg-bakery-brown-dark overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80"
          alt="김덕규 명장"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-bakery-brown-dark/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-cream-100 mb-2">
            대한민국 제과명장 14호
          </h1>
          <p className="text-cream-200 text-lg">김덕규</p>
        </div>
      </section>

      <div className="py-12">
        <div className="container-narrow max-w-3xl">
          <div className="space-y-12">
            <section>
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">명장 소개</h2>
              <p className="text-bakery-brown-light leading-relaxed">
                1984년 제과제빵의 길을 시작한 김덕규 명장은 프랑스와 일본에서 수련하며 장인정신을
                닦아왔습니다. &apos;빵은 정직해야 한다&apos;는 신념으로, 좋은 재료와 끈기 있는 숙성만이
                진정한 맛을 만든다고 믿습니다. 2010년 대한민국 제과명장 14호로 지정되었으며, 김해
                가야 지역의 정체성을 담은 제과제빵을 만들고자 노력하고 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">브랜드 철학</h2>
              <ul className="space-y-4 text-bakery-brown-light">
                <li className="flex gap-3">
                  <span className="text-bakery-gold font-medium shrink-0">정직</span>
                  <span>좋은 재료만 사용합니다. 첨가물을 최소화하고 본연의 맛을 살립니다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-bakery-gold font-medium shrink-0">숙성</span>
                  <span>급하게 만들지 않습니다. 시간이 빚어내는 깊은 풍미를 추구합니다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-bakery-gold font-medium shrink-0">지역</span>
                  <span>김해 가야의 쌀과 로컬 재료를 활용해 지역의 정체성을 담습니다.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">매장 정보</h2>
              <div className="p-6 rounded-xl bg-cream-100 border border-cream-300">
                <ul className="space-y-3 text-bakery-brown-light">
                  <li>
                    <span className="font-medium text-bakery-brown">본점</span><br />
                    경상남도 김해시 활천로 123<br />
                    영업시간 08:00 ~ 20:00 (월요일 휴무)
                  </li>
                  <li>
                    <span className="font-medium text-bakery-brown">봉황동점</span><br />
                    경상남도 김해시 봉황로 123<br />
                    영업시간 08:00 ~ 20:00 (월요일 휴무)
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-bakery-brown mb-4">사업자 정보</h2>
              <div className="p-6 rounded-xl bg-cream-100 border border-cream-300">
                <ul className="space-y-2 text-sm text-bakery-brown-light">
                  <li>상호명: 김덕규과자점</li>
                  <li>대표자: 김덕규</li>
                  <li>사업자등록번호: 123-45-67890</li>
                  <li>통신판매업신고: 제2024-경남김해-0123호</li>
                  <li>주소: 경상남도 김해시 활천로 123</li>
                  <li>고객센터: 055-000-0000</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
