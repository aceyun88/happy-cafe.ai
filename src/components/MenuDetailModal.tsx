import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { SignatureMenuItem } from '../data/cafeData';
import { SafeImage } from './SafeImage';

interface MenuDetailModalProps {
  item: SignatureMenuItem | null;
  onClose: () => void;
}

export function MenuDetailModal({ item, onClose }: MenuDetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
    >
      <button
        type="button"
        aria-label="상세 창 닫기"
        onClick={onClose}
        className="absolute inset-0 bg-[#2b2118]/45 transition-opacity"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-t-2xl border border-[#e2d7c6] bg-[#fbf7f0] sm:rounded-2xl max-h-[90vh] overflow-y-auto">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2ebe0] sm:aspect-[16/10]">
          <SafeImage
            src={item.image}
            alt={item.imageAlt}
            fallbackLabel={item.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#fbf7f0]/95 text-[#2b2118] border border-[#e2d7c6] transition-colors duration-150 hover:bg-[#fffcf7]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[13px] text-[#5f5043] tabular-nums">
            <span>{item.number}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{item.highlight}</span>
          </p>

          <h3
            id="menu-detail-title"
            className="font-display mt-2 text-2xl font-bold text-[#2b2118] sm:text-3xl"
          >
            {item.title}
          </h3>

          <p className="mt-4 text-[15px] leading-relaxed text-[#2b2118]">
            {item.description}
          </p>

          <dl className="mt-6 grid gap-4 border-t border-[#e2d7c6] pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[13px] font-medium text-[#5f5043]">추천 시간대</dt>
              <dd className="mt-1 text-[15px] text-[#2b2118] tabular-nums">
                {item.recommendedTime}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] font-medium text-[#5f5043]">어울리는 조합</dt>
              <dd className="mt-1 text-[15px] text-[#2b2118]">{item.pairing}</dd>
            </div>
          </dl>

          <p className="mt-5 rounded-lg bg-[#f2ebe0] px-4 py-3 text-[13px] leading-relaxed text-[#5f5043]">
            {item.notes}
          </p>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#445746] px-6 py-2.5 text-sm font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637]"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
