import { useEffect, useState } from 'react';
import { Check, Clock, Copy, MapPin } from 'lucide-react';
import { CAFE_INFO, VISIT_TIPS } from '../data/cafeData';

export function DirectionsSection() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>(
    'idle'
  );

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2600);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CAFE_INFO.address);
      } else {
        const helper = document.createElement('textarea');
        helper.value = CAFE_INFO.address;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopyStatus('copied');
    } catch {
      setCopyStatus('fallback');
    }
  };

  return (
    <section
      id="directions"
      aria-labelledby="directions-heading"
      className="border-t border-[#e2d7c6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#5f5043]">찾아오는 길</p>
          <h2
            id="directions-heading"
            className="font-display text-balance mt-3 text-3xl font-bold leading-snug text-[#2b2118] sm:text-4xl"
          >
            서울 성동구 성수동2가의 따뜻한 골목
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5f5043]">
            실제 매장이 아닌 교육용 가상 위치 안내입니다. 외부 지도 링크는 확정
            전으로 표시하지 않았습니다.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="divide-y divide-[#e2d7c6] border-t border-b border-[#e2d7c6]">
              {VISIT_TIPS.map((item) => (
                <div key={item.label} className="py-5">
                  <p className="text-[13px] font-medium text-[#5f5043]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#2b2118] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[14px] text-[#5f5043]">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#445746] px-5 py-2.5 text-sm font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637] whitespace-nowrap"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>주소 복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>주소 복사하기</span>
                    </>
                  )}
                </button>

                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#5f5043]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{CAFE_INFO.hoursFull}</span>
                </span>
              </div>

              {copyStatus === 'copied' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-[13px] font-medium text-[#445746]"
                >
                  ‘{CAFE_INFO.address}’가 클립보드에 복사되었습니다.
                </p>
              )}
              {copyStatus === 'fallback' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-[13px] text-[#5f5043]"
                >
                  자동 복사가 제한된 환경입니다. 주소를 직접 선택해 복사해 주세요:
                  {' '}
                  {CAFE_INFO.address}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex h-full min-h-[300px] flex-col overflow-hidden rounded-xl border border-[#e2d7c6] bg-[#f2ebe0]">
              <div className="flex items-center justify-between gap-4 border-b border-[#e2d7c6] bg-[#fffcf7] px-5 py-3 text-[13px] text-[#5f5043]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#2b2118]">
                  <MapPin className="h-4 w-4 text-[#445746]" aria-hidden="true" />
                  <span>성수동2가 개념 약도</span>
                </span>
                <span>교육용 가상 위치</span>
              </div>

              <div className="relative flex flex-1 items-center justify-center p-4 sm:p-6">
                <svg
                  viewBox="0 0 640 340"
                  role="img"
                  aria-label="서울 성동구 성수동2가 아침 햇살 교육용 가상 약도"
                  className="h-full w-full max-w-[640px]"
                >
                  <rect width="640" height="340" rx="12" fill="#f6efe3" />

                  <rect x="34" y="34" width="142" height="90" rx="8" fill="#e6eddf" />
                  <text
                    x="105"
                    y="84"
                    textAnchor="middle"
                    fill="#445746"
                    fontSize="13"
                    fontWeight="500"
                  >
                    작은 휴식 녹지 (예시)
                  </text>

                  <rect x="462" y="218" width="144" height="88" rx="8" fill="#ece2d2" />
                  <text
                    x="534"
                    y="266"
                    textAnchor="middle"
                    fill="#5f5043"
                    fontSize="13"
                  >
                    성수동2가 일대
                  </text>

                  <path
                    d="M 0 162 H 640"
                    stroke="#fffcf7"
                    strokeWidth="26"
                    fill="none"
                  />
                  <path
                    d="M 0 162 H 640"
                    stroke="#e2d7c6"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    fill="none"
                  />

                  <path
                    d="M 226 0 V 340"
                    stroke="#fffcf7"
                    strokeWidth="22"
                    fill="none"
                  />
                  <path
                    d="M 412 0 V 340"
                    stroke="#fffcf7"
                    strokeWidth="18"
                    fill="none"
                  />

                  <path
                    d="M 226 248 H 440"
                    stroke="#fffcf7"
                    strokeWidth="14"
                    fill="none"
                  />

                  <text
                    x="104"
                    y="167"
                    textAnchor="middle"
                    fill="#5f5043"
                    fontSize="12"
                  >
                    성수동2가 큰길 (예시)
                  </text>
                  <text
                    x="320"
                    y="252"
                    textAnchor="middle"
                    fill="#5f5043"
                    fontSize="12"
                  >
                    햇살 골목 (예시)
                  </text>

                  <circle cx="318" cy="112" r="46" fill="#445746" fillOpacity="0.1" />
                  <circle cx="318" cy="112" r="24" fill="#445746" fillOpacity="0.18" />
                  <circle cx="318" cy="112" r="10" fill="#445746" />
                  <circle cx="318" cy="112" r="4" fill="#fbf7f0" />

                  <rect
                    x="248"
                    y="42"
                    width="140"
                    height="36"
                    rx="8"
                    fill="#2b2118"
                  />
                  <text
                    x="318"
                    y="65"
                    textAnchor="middle"
                    fill="#fbf7f0"
                    fontSize="14"
                    fontWeight="600"
                  >
                    아침 햇살 (가상)
                  </text>

                  <circle cx="226" cy="162" r="7" fill="#fffcf7" stroke="#445746" strokeWidth="2.5" />
                  <text
                    x="198"
                    y="196"
                    textAnchor="middle"
                    fill="#5f5043"
                    fontSize="12"
                  >
                    교차로 (예시)
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
