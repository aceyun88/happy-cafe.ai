export type MenuCategory = 'all' | 'pancake' | 'coffee' | 'brunch';

export interface SignatureMenuItem {
  id: string;
  number: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlight: string;
  recommendedTime: string;
  pairing: string;
  notes: string;
  featured: boolean;
}

export interface CompanionMenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  detailNote: string;
}

export const CAFE_INFO = {
  brandName: '아침 햇살',
  heroHeadline: '햇살 아래 즐기는\n포근한 브런치',
  heroSubcopy:
    '성수동2가 따뜻한 창가에 앉아, 갓 구워낸 폭신한 수플레 팬케이크와 향긋한 핸드드립 커피로 여유로운 아침과 낮을 만나 보세요.',
  hours: '10:00~21:00',
  closedDay: '월요일 휴무',
  hoursFull: '10:00~21:00 · 월요일 휴무',
  address: '서울 성동구 성수동2가',
  audience: '성수동 직장인 · 가족',
  noticeShort:
    '교육용 가상 예시 안내: 실제 영업 중인 매장이 아니며, 전화·예약·지도 외부 링크는 연결되지 않습니다.',
  noticeDetailed:
    '이 홈페이지는 웹 디자인 학습을 위한 가상의 브런치 카페 예시입니다. 실제 매장 정보, 결제, 전화번호, SNS, 예약 및 지도 링크는 포함되지 않습니다.',
};

export const CAFE_IMAGES = {
  hero: '/src/assets/images/hero_sunlit_brunch_1797630455380.jpg',
  about: '/src/assets/images/about_window_interior_1797630454861.jpg',
  pancake: '/src/assets/images/menu_souffle_pancake_1797630457943.jpg',
  coffee: '/src/assets/images/menu_handdrip_coffee_1797630457465.jpg',
  brunch: '/src/assets/images/menu_seasonal_brunch_1797630457754.jpg',
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'pancake', label: '팬케이크' },
  { id: 'coffee', label: '커피' },
  { id: 'brunch', label: '브런치' },
];

export const SIGNATURE_MENUS: SignatureMenuItem[] = [
  {
    id: 'souffle-pancake',
    number: '01',
    category: 'pancake',
    categoryLabel: '수플레 팬케이크',
    title: '수플레 팬케이크',
    summary: '주문과 동시에 반죽해 폭신하게 구워내는 대표 메뉴',
    description:
      '부드럽게 올린 머랭에 버터와 은은한 슈거파우더, 메이플 시럽을 곁들여 입안에서 포근하게 녹아내리는 식감을 살렸습니다. 아이들과 함께 나누기 좋고 오후 티타임 디저트로도 잘 어울립니다.',
    image: CAFE_IMAGES.pancake,
    imageAlt: '따뜻한 창가 원목 테이블 위에 놓인 폭신한 수플레 팬케이크와 버터, 메이플 시럽',
    highlight: '즉석 제작 · 폭신한 식감',
    recommendedTime: '오전 10시~오후 6시',
    pairing: '부드러운 산미의 핸드드립 커피',
    notes: '예시 안내: 달걀·우유·밀·버터가 포함될 수 있습니다. 주문 후 조리 시간이 다소 소요됩니다.',
    featured: true,
  },
  {
    id: 'handdrip-coffee',
    number: '02',
    category: 'coffee',
    categoryLabel: '핸드드립 커피',
    title: '핸드드립 커피',
    summary: '햇살과 어울리는 맑은 향과 고소한 여운의 한 잔',
    description:
      '갓 갈아낸 원두에 천천히 물을 내려 원두 본연의 깔끔한 풍미를 담았습니다. 직장인의 차분한 점심 휴식이나 팬케이크의 달콤함을 정리해 주는 따뜻한 페어링으로 추천합니다.',
    image: CAFE_IMAGES.coffee,
    imageAlt: '유리 서버 위 세라믹 드리퍼에 따뜻한 물을 천천히 붓는 핸드드립 커피 추출 장면',
    highlight: '정성 추출 · 깔끔한 풍미',
    recommendedTime: '상시 주문 가능 (10:00~20:30)',
    pairing: '수플레 팬케이크 또는 계절 브런치',
    notes: '예시 안내: 따뜻하게 또는 시원하게 선택할 수 있는 구성으로 설계된 가상 메뉴입니다.',
    featured: true,
  },
  {
    id: 'seasonal-brunch',
    number: '03',
    category: 'brunch',
    categoryLabel: '계절 브런치',
    title: '계절 브런치',
    summary: '제철 채소와 구운 사워도우, 부드러운 달걀의 한 접시',
    description:
      '계절마다 신선한 채소와 구운 뿌리채소, 바삭하게 구운 사워도우, 부드러운 스크램블 에그를 조화롭게 담아냅니다. 가벼우면서도 든든한 한 끼로 평일 직장인 점심과 주말 가족 식사에 어울립니다.',
    image: CAFE_IMAGES.brunch,
    imageAlt: '크림색 도자기 접시에 담긴 사워도우 토스트, 스크램블 에그, 잎채소와 구운 계절 채소 브런치',
    highlight: '제철 재료 · 든든한 구성',
    recommendedTime: '오전 10시~오후 4시',
    pairing: '따뜻한 핸드드립 커피 또는 차',
    notes: '예시 안내: 계절 수급에 따라 곁들이는 채소 구성이 달라지는 가상 메뉴입니다.',
    featured: true,
  },
];

export const COMPANION_MENUS: CompanionMenuItem[] = [
  {
    id: 'comp-berry-souffle',
    category: 'pancake',
    categoryLabel: '팬케이크',
    title: '제철 과일 수플레',
    description: '계절에 어울리는 상큼한 과일과 부드러운 생크림을 곁들인 구성입니다.',
    detailNote: '가족 나눔 추천',
  },
  {
    id: 'comp-mild-drip',
    category: 'coffee',
    categoryLabel: '커피',
    title: '오후의 마일드 드립',
    description: '구수하고 부드러운 바디감으로 오후 늦은 시간에도 부담 없이 즐깁니다.',
    detailNote: '직장인 휴식 추천',
  },
  {
    id: 'comp-morning-plate',
    category: 'brunch',
    categoryLabel: '브런치',
    title: '따뜻한 스프 & 토스트',
    description: '계절 야채로 끓인 담백한 스프와 노릇한 빵으로 편안한 시작을 돕습니다.',
    detailNote: '가벼운 한 끼',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    index: '01',
    title: '폭신한 수플레 팬케이크',
    description:
      '서두르지 않고 주문마다 반죽해 부드럽게 부풀어 오르는 따뜻한 팬케이크를 내어드립니다.',
  },
  {
    index: '02',
    title: '햇살이 스미는 창가 자리',
    description:
      '크림 톤 벽면과 원목 테이블 위로 자연광이 부드럽게 들어와 오래 머물기 편안한 분위기입니다.',
  },
  {
    index: '03',
    title: '직장인과 가족 모두에게 편안한 동선',
    description:
      '테이블 간 간격을 넉넉히 두어 평일의 조용한 점심부터 주말 가족 모임까지 부담 없이 이용할 수 있습니다.',
  },
];

export const VISIT_TIPS = [
  {
    label: '영업시간',
    value: '10:00~21:00',
    sub: '매주 월요일 휴무',
  },
  {
    label: '위치',
    value: '서울 성동구 성수동2가',
    sub: '교육용 가상 위치 (외부 지도 미연결)',
  },
  {
    label: '어울리는 방문',
    value: '성수동 직장인 · 가족',
    sub: '아침 브런치부터 오후 디저트까지',
  },
];
