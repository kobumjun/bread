# 대한민국 제과명장 14호 김덕규 과자점

프리미엄 제과제빵 쇼핑몰 웹사이트 프로토타입입니다.

## 기술 스택

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- 반응형 디자인

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 배포

```bash
npm run build
npm start
```

Vercel, Netlify 등 정적/Node 호스팅에 배포 가능합니다.

## 페이지 구성

- `/` - 메인홈
- `/best` - 베스트 상품
- `/bread` - 일반빵
- `/baked` - 구움과자
- `/special` - 김해가야특산품
- `/products` - 전체상품
- `/notice` - 공지사항
- `/news` - 새로운소식
- `/review-event` - 리뷰이벤트
- `/contact` - 문의하기
- `/seller` - 판매자정보
- `/product/[slug]` - 상품 상세
- `/notice/[slug]` - 공지 상세
- `/news/[slug]` - 소식 상세
