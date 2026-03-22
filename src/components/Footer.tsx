import Link from "next/link";
import { SITE_NAME } from "@/data/dummy";

export default function Footer() {
  return (
    <footer className="bg-bakery-brown-dark text-cream-200 mt-20">
      <div className="container-narrow py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif font-semibold text-cream-100 text-lg mb-4">{SITE_NAME}</h3>
            <p className="text-sm text-cream-300 leading-relaxed">
              40년 장인정신으로 빚은 정직한 빵과 과자.<br />
              김해 가야의 맛을 전해드립니다.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-cream-100 mb-3">판매자 정보</h4>
            <ul className="text-sm space-y-1 text-cream-300">
              <li>상호명: 김덕규과자점</li>
              <li>대표자: 김덕규</li>
              <li>사업자번호: 123-45-67890</li>
              <li>통신판매업신고: 제2024-경남김해-0123호</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-cream-100 mb-3">매장 안내</h4>
            <ul className="text-sm space-y-1 text-cream-300">
              <li>주소: 경상남도 김해시 활천로 123</li>
              <li>영업시간: 08:00 ~ 20:00</li>
              <li>휴무일: 매주 월요일</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-cream-100 mb-3">고객센터</h4>
            <ul className="text-sm space-y-2 text-cream-300">
              <li>
                <span className="text-cream-100">전화</span> 055-000-0000
              </li>
              <li>
                <span className="text-cream-100">운영시간</span> 09:00 ~ 18:00
              </li>
              <li>
                <Link href="/contact" className="hover:text-bakery-gold-light transition-colors">
                  문의하기 →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-bakery-brown/50 text-center text-sm text-cream-400">
          <p>© 2024 {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
