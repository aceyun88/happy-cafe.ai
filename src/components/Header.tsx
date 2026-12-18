import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

const NAV_ITEMS = [
  { href: '#about', label: '소개' },
  { href: '#services', label: '대표 서비스' },
  { href: '#inquiry', label: '문의' },
  { href: '#directions', label: '찾아오는 길' },
];

export function Header({
  isMobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: HeaderProps) {
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobileMenu();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, onCloseMobileMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2d7c6] bg-[#fbf7f0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={onCloseMobileMenu}
          className="font-display text-xl font-bold tracking-tight text-[#2b2118] whitespace-nowrap shrink-0"
        >
          {CAFE_INFO.brandName}
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#5f5043]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 underline-offset-4 transition-colors duration-150 hover:text-[#2b2118] hover:underline whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#directions"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#445746] px-5 py-2 text-sm font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637] whitespace-nowrap shrink-0"
          >
            방문 안내
          </a>
        </div>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#e2d7c6] bg-[#fffcf7] text-[#2b2118] transition-colors duration-150 hover:bg-[#f2ebe0] md:hidden shrink-0"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 bottom-0 z-50 md:hidden"
        >
          <button
            type="button"
            aria-label="메뉴 배경 닫기"
            onClick={onCloseMobileMenu}
            className="absolute inset-0 bg-[#2b2118]/35"
          />
          <nav
            aria-label="모바일 메뉴"
            className="relative border-b border-[#e2d7c6] bg-[#fbf7f0] px-4 py-6 shadow-sm"
          >
            <div className="flex flex-col divide-y divide-[#e2d7c6]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobileMenu}
                  className="flex min-h-[48px] items-center text-base font-medium text-[#2b2118] transition-colors duration-150 hover:text-[#445746]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="#directions"
                onClick={onCloseMobileMenu}
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#445746] px-5 py-3 text-[15px] font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637]"
              >
                방문 안내 보기
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#5f5043]">
              {CAFE_INFO.noticeShort}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
