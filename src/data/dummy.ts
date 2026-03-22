export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: "best" | "bread" | "baked" | "special";
  image: string;
  isNew?: boolean;
}

export interface Notice {
  id: string;
  slug: string;
  title: string;
  content: string;
  date: string;
  isPinned: boolean;
}

export interface News {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image?: string;
}

export const SITE_NAME = "대한민국 제과명장 14호 김덕규 과자점";

export const NAV_ITEMS = [
  { label: "베스트", href: "/best" },
  { label: "일반빵", href: "/bread" },
  { label: "구움과자", href: "/baked" },
  { label: "김해가야특산품", href: "/special" },
  { label: "전체상품", href: "/products" },
  { label: "공지사항", href: "/notice" },
  { label: "새로운소식", href: "/news" },
  { label: "리뷰이벤트", href: "/review-event" },
  { label: "문의하기", href: "/contact" },
  { label: "판매자정보", href: "/seller" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "master-milk-bread",
    name: "명장 우유식빵",
    price: 6500,
    description: "40년 장인정신으로 빚은 부드러운 우유식빵. 직접 담근 스타터로 48시간 저온숙성한 밀가루의 깊은 풍미.",
    category: "best",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    slug: "butter-salt-bread",
    name: "버터 소금빵",
    price: 2800,
    description: "프랑스산 발효버터와 천일염의 조화. 겉은 바삭, 속은 쫄깃한 풍미.",
    category: "best",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    slug: "gimhae-rice-castella",
    name: "김해 가야 쌀카스테라",
    price: 12000,
    description: "김해 가야지역 특산 쌀과 로컬 꿀로 만든 우리 쌀 카스테라. 촉촉하고 담백한 맛.",
    category: "best",
    image: "https://images.unsplash.com/photo-1563729784474-77a82a5f01b5?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    slug: "handmade-financier",
    name: "수제 휘낭시에 세트",
    price: 18000,
    description: "알몽드와 아몬드가루가 어우러진 프랑스 전통 과자. 6입 세트.",
    category: "best",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    slug: "walnut-manju",
    name: "호두 만주",
    price: 4500,
    description: "고소한 호두와 흑당앙금이 들어간 구운 만주. 한입에 쏙 들어오는 사이즈.",
    category: "best",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    slug: "cream-cheese-bread",
    name: "크림치즈 빵",
    price: 3500,
    description: "부드러운 크림치즈 필링이 가득. 아침 한 끼로 좋은 단짠 밸런스.",
    category: "bread",
    image: "https://images.unsplash.com/photo-1549931319-a2d4e1b9435b?w=400&h=400&fit=crop",
  },
  {
    id: "7",
    slug: "red-bean-bread",
    name: "수제 단팥빵",
    price: 3200,
    description: "직접 졸인 단팥앙금. 덜 달고 팥 본연의 맛을 살렸습니다.",
    category: "bread",
    image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=400&fit=crop",
  },
  {
    id: "8",
    slug: "curry-bread",
    name: "카레빵",
    price: 3800,
    description: "바삭한 튀김옷과 진한 카레가 잘 어울리는 인기 메뉴.",
    category: "bread",
    image: "https://images.unsplash.com/photo-1608198399988-69f9291445c1?w=400&h=400&fit=crop",
  },
  {
    id: "9",
    slug: "pound-cake-original",
    name: "클래식 파운드케이크",
    price: 9500,
    description: "버터·달걀·밀가루의 황금비율. 촉촉하고 진한 풍미.",
    category: "baked",
    image: "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=400&h=400&fit=crop",
  },
  {
    id: "10",
    slug: "almond-cookie",
    name: "아몬드 쿠키",
    price: 4200,
    description: "통아몬드가 박힌 바삭한 쿠키. 커피와 찰떡 궁합.",
    category: "baked",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop",
  },
  {
    id: "11",
    slug: "chocolate-sable",
    name: "초코 사블레",
    price: 5800,
    description: "코코아와 버터의 조화. 녹는 듯한 입맛.",
    category: "baked",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=400&fit=crop",
  },
  {
    id: "12",
    slug: "gaya-gift-set",
    name: "가야 명물 선물세트",
    price: 35000,
    description: "김해 가야 특산품을 담은 프리미엄 선물세트. 카스테라, 휘낭시에, 쿠키 구성.",
    category: "special",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&h=400&fit=crop",
  },
  {
    id: "13",
    slug: "gaya-rice-cookies",
    name: "가야 쌀과자 세트",
    price: 22000,
    description: "지역 쌀로 만든 전통 과자. 선물용으로 인기.",
    category: "special",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop",
  },
];

export const NOTICES: Notice[] = [
  {
    id: "1",
    slug: "delivery-notice-2024",
    title: "2024년 설날 배송 일정 안내",
    content: "안녕하세요. 대한민국 제과명장 14호 김덕규 과자점입니다.\n\n2024년 설날 연휴 기간 배송 일정을 안내드립니다.\n\n- 2월 7일(수) 15시 이후 주문건: 2월 12일(월) 배송\n- 2월 8일(목) ~ 2월 11일(일): 배송 휴무\n- 2월 12일(월)부터: 정상 배송\n\n선물 세트 주문은 가급적 여유 있게 부탁드립니다.",
    date: "2024-01-15",
    isPinned: true,
  },
  {
    id: "2",
    slug: "price-adjustment",
    title: "원자재 가격 변동에 따른 일부 상품 가격 조정 안내",
    content: "고객님께 양해 말씀 드립니다.\n\n최근 밀가루, 버터 등 원자재 가격이 지속적으로 상승하여 일부 상품의 판매가를 조정하게 되었습니다.\n\n조정 대상: 우유식빵, 버터소금빵 등\n조정 일자: 2024년 2월 1일부터\n\n품질은 그대로 유지하겠습니다.",
    date: "2024-01-20",
    isPinned: true,
  },
  {
    id: "3",
    slug: "new-product-launch",
    title: "새로운 시즌 한정 과자 출시 안내",
    content: "봄 시즌 한정 과자가 출시되었습니다.\n\n- 봄꽃 밀크 휘낭시에\n- 스트로베리 쇼트브레드\n\n선착순 100분께 10% 할인 쿠폰을 드립니다.",
    date: "2024-03-01",
    isPinned: false,
  },
];

export const NEWS_LIST: News[] = [
  {
    id: "1",
    slug: "new-store-opening",
    title: "김해 봉황동 매장 오픈 소식",
    excerpt: "김해 봉황동에 새 매장이 오픈했습니다. 넓은 매장에서 다양한 제품을 만나보실 수 있습니다.",
    content: "안녕하세요. 대한민국 제과명장 14호 김덕규 과자점입니다.\n\n오랜 기다림 끝에 김해 봉황동에 새 매장이 오픈했습니다.\n\n새 매장에서는 기존 인기 제품은 물론, 매장 한정 신제품도 만나보실 수 있습니다. 넓은 휴식 공간에서 맛있는 빵과 커피를 즐기시기 바랍니다.\n\n주소: 경상남도 김해시 봉황로 123\n운영시간: 08:00 ~ 20:00 (월요일 정휴)",
    date: "2024-03-10",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=400&fit=crop",
  },
  {
    id: "2",
    slug: "holiday-gift-set",
    title: "2024 설날 선물세트 출시",
    excerpt: "명절맞이 프리미엄 선물세트가 출시되었습니다. 가야 명물을 담은 특별한 구성입니다.",
    content: "설날을 맞아 프리미엄 선물세트를 준비했습니다.\n\n가야 명물 선물세트에는 김해 가야 쌀카스테라, 수제 휘낭시에, 아몬드 쿠키가 들어있습니다. 장인정신이 담긴 수제 과자로 소중한 분께 감사의 마음을 전해보세요.",
    date: "2024-01-05",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&h=400&fit=crop",
  },
  {
    id: "3",
    slug: "master-story",
    title: "김덕규 명장의 빵 이야기",
    excerpt: "40년 장인정신으로 빵을 빚어온 김덕규 명장의 이야기를 소개합니다.",
    content: "김덕규 명장은 1984년부터 제과제빵의 길을 걸어왔습니다.\n\n'빵은 정직해야 한다'는 신념으로, 좋은 재료와 끈기 있는 숙성만이 진정한 맛을 만든다고 믿습니다. 프랑스, 일본에서 수련한 기술을 우리 재료에 녹여, 김해 가야 지역의 정체성을 담은 빵을 만들고자 합니다.",
    date: "2024-02-15",
  },
];
