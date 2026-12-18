import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CAFE_IMAGES,
  CAFE_INFO,
  COMPANION_MENUS,
  MENU_CATEGORIES,
  SIGNATURE_MENUS,
  type MenuCategory,
  type SignatureMenuItem,
} from './data/cafeData';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { MenuDetailModal } from './components/MenuDetailModal';
import { InquirySection } from './components/InquirySection';
import { DirectionsSection } from './components/DirectionsSection';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [selectedMenu, setSelectedMenu] = useState<SignatureMenuItem | null>(
    null
  );

  const filteredSignatureMenus =
    activeCategory === 'all'
      ? SIGNATURE_MENUS
      : SIGNATURE_MENUS.filter((item) => item.category === activeCategory);

  const filteredCompanionMenus =
    activeCategory === 'all'
      ? COMPANION_MENUS
      : COMPANION_MENUS.filter((item) => item.category === activeCategory);

  return (
    <div id="top" className="min-h-screen bg-[#fbf7f0] text-[#2b2118]">
      <div className="border-b border-[#e2d7c6] bg-[#f1e6d2] px-4 py-2 text-center text-[13px] leading-snug text-[#4c3b28]">
        <span className="inline-flex items-center justify-center gap-1.5">
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{CAFE_INFO.noticeShort}</span>
        </span>
      </div>

      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />

      <main>
        {/* 첫 화면 (Hero) */}
        <section
          aria-labelledby="hero-heading"
          className="py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-[13px] font-medium text-[#5f5043]">
                  서울 성동구 성수동2가
                  <span className="mx-2" aria-hidden="true">·</span>
                  교육용 가상 브런치 카페
                </p>

                <h1
                  id="hero-heading"
                  className="font-display text-balance mt-4 whitespace-pre-line font-bold tracking-tight text-[#2b2118]"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                    lineHeight: 1.24,
                  }}
                >
                  {CAFE_INFO.heroHeadline}
                </h1>

                <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#5f5043]">
                  {CAFE_INFO.heroSubcopy}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#services"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#445746] px-6 py-3 text-[15px] font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637] whitespace-nowrap"
                  >
                    <span>대표 서비스 보기</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#d6c9b6] bg-transparent px-6 py-3 text-[15px] font-medium text-[#2b2118] transition-colors duration-150 hover:bg-[#f2ebe0] whitespace-nowrap"
                  >
                    공간 이야기
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full overflow-hidden rounded-2xl border border-[#e2d7c6] bg-[#f2ebe0] aspect-[16/10] lg:aspect-auto lg:min-h-[440px]">
                  <SafeImage
                    src={CAFE_IMAGES.hero}
                    alt="아침 햇살이 가득한 성수동 창가 원목 테이블에서 수플레 팬케이크와 핸드드립 커피를 즐기는 따뜻한 브런치 카페 분위기"
                    fallbackLabel="햇살 아래 즐기는 포근한 브런치"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-b border-[#e2d7c6] py-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              <div>
                <dt className="text-[13px] text-[#5f5043]">영업시간</dt>
                <dd className="mt-1 text-[16px] font-semibold text-[#2b2118] tabular-nums">
                  {CAFE_INFO.hours}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#5f5043]">정기 휴무</dt>
                <dd className="mt-1 text-[16px] font-semibold text-[#2b2118]">
                  {CAFE_INFO.closedDay}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#5f5043]">위치</dt>
                <dd className="mt-1 text-[16px] font-semibold text-[#2b2118]">
                  {CAFE_INFO.address}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#5f5043]">주요 고객</dt>
                <dd className="mt-1 text-[16px] font-semibold text-[#2b2118]">
                  {CAFE_INFO.audience}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 소개 (About) */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="bg-[#f2ebe0]/55 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-2xl border border-[#e2d7c6] bg-[#f2ebe0] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
                  <SafeImage
                    src={CAFE_IMAGES.about}
                    alt="부드러운 아침 햇살이 드는 큰 창문과 크림색 벽면, 원목 테이블이 놓인 따뜻한 카페 창가 자리"
                    fallbackLabel="따뜻한 창가 분위기"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-[13px] font-medium text-[#5f5043]">소개</p>
                <h2
                  id="about-heading"
                  className="font-display text-balance mt-3 text-3xl font-bold leading-snug text-[#2b2118] sm:text-4xl"
                >
                  바쁜 하루 속에서도 잠시 숨을 고르는 따뜻한 창가
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-[#5f5043]">
                  ‘아침 햇살’은 평일에는 성수동 직장인이 조용히 점심과 커피를
                  즐기고, 주말에는 가족이 둘러앉아 폭신한 팬케이크를 나눌 수
                  있는 공간을 상상하며 구성한 교육용 가상 브런치 카페입니다.
                </p>

                <ol className="mt-8 divide-y divide-[#e2d7c6] border-t border-b border-[#e2d7c6]">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <li key={item.index} className="flex gap-4 py-5">
                      <span className="text-[13px] font-medium text-[#445746] tabular-nums pt-1">
                        {item.index}.
                      </span>
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#2b2118]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#5f5043]">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 대표 서비스 (Signature Menu) */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="border-t border-[#e2d7c6] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="text-[13px] font-medium text-[#5f5043]">
                  대표 서비스
                </p>
                <h2
                  id="services-heading"
                  className="font-display text-balance mt-3 text-3xl font-bold leading-snug text-[#2b2118] sm:text-4xl"
                >
                  햇살과 함께 차려내는 세 가지 대표 메뉴
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5f5043]">
                  폭신한 수플레 팬케이크와 핸드드립 커피, 계절 브런치를 카드로
                  살펴보고 눌러서 자세한 안내를 확인할 수 있습니다.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="대표 메뉴 분류"
                className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#f2ebe0] p-1 self-start md:self-auto"
              >
                {MENU_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.id)}
                      className={`min-h-[44px] rounded-md px-4 py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#fffcf7] text-[#2b2118] shadow-sm'
                          : 'text-[#5f5043] hover:text-[#2b2118]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`mt-12 grid gap-8 ${
                filteredSignatureMenus.length === 1
                  ? 'max-w-xl grid-cols-1'
                  : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {filteredSignatureMenus.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#e2d7c6] bg-[#fffcf7] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedMenu(item)}
                    className="flex h-full flex-col text-left focus-visible:outline-offset-[-2px]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2ebe0]">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[13px] text-[#5f5043] tabular-nums">
                        <span>{item.number}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{item.highlight}</span>
                      </p>

                      <h3 className="font-display mt-2 text-2xl font-bold text-[#2b2118]">
                        {item.title}
                      </h3>

                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#5f5043]">
                        {item.summary}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#445746] group-hover:underline underline-offset-4">
                        <span>상세 안내 보기</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-14 border-t border-[#e2d7c6] pt-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-xl font-bold text-[#2b2118]">
                  함께 곁들이기 좋은 구성
                </h3>
                <p className="text-[13px] text-[#5f5043]">
                  교육용 가상 메뉴 안내 · 실제 가격 및 판매 여부는 미확정
                </p>
              </div>

              <ul className="mt-6 divide-y divide-[#e2d7c6] border-t border-b border-[#e2d7c6]">
                {filteredCompanionMenus.map((menu) => (
                  <li
                    key={menu.id}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <span className="text-[13px] text-[#5f5043]">
                        {menu.categoryLabel}
                      </span>
                      <span className="mx-2 text-[#c9bba6]" aria-hidden="true">
                        /
                      </span>
                      <span className="text-[16px] font-semibold text-[#2b2118]">
                        {menu.title}
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#5f5043] sm:col-span-6">
                      {menu.description}
                    </p>
                    <p className="text-[13px] font-medium text-[#445746] sm:col-span-2 sm:text-right">
                      {menu.detailNote}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 문의 (Inquiry - Educational Demo Form) */}
        <InquirySection />

        {/* 찾아오는 길 (Directions - Custom SVG Map) */}
        <DirectionsSection />
      </main>

      <footer className="border-t border-[#e2d7c6] bg-[#f2ebe0] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <p className="font-display text-2xl font-bold text-[#2b2118]">
                {CAFE_INFO.brandName}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5f5043]">
                {CAFE_INFO.address}
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{CAFE_INFO.hoursFull}</span>
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#4c3b28]">
                {CAFE_INFO.noticeDetailed}
              </p>
            </div>

            <nav
              aria-label="하단 메뉴"
              className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-[#5f5043]"
            >
              <a
                href="#top"
                className="inline-flex min-h-[44px] items-center hover:text-[#2b2118] hover:underline underline-offset-4"
              >
                첫 화면
              </a>
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center hover:text-[#2b2118] hover:underline underline-offset-4"
              >
                소개
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center hover:text-[#2b2118] hover:underline underline-offset-4"
              >
                대표 서비스
              </a>
              <a
                href="#inquiry"
                className="inline-flex min-h-[44px] items-center hover:text-[#2b2118] hover:underline underline-offset-4"
              >
                문의
              </a>
              <a
                href="#directions"
                className="inline-flex min-h-[44px] items-center hover:text-[#2b2118] hover:underline underline-offset-4"
              >
                찾아오는 길
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-[#d6c9b6] pt-6 text-[13px] text-[#5f5043]">
            © {new Date().getFullYear()} {CAFE_INFO.brandName} · 교육용 가상 예시
            (실제 사업체 아님)
          </div>
        </div>
      </footer>

      <MenuDetailModal
        item={selectedMenu}
        onClose={() => setSelectedMenu(null)}
      />
    </div>
  );
}
