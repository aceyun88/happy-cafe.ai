import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

type InquiryType = '일반 문의' | '가족 방문 안내' | '직장인 모임 문의';

interface FormValues {
  name: string;
  contactMemo: string;
  inquiryType: InquiryType;
  message: string;
}

interface FormErrors {
  name?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  contactMemo: '',
  inquiryType: '일반 문의',
  message: '',
};

const INQUIRY_TYPES: InquiryType[] = [
  '일반 문의',
  '가족 방문 안내',
  '직장인 모임 문의',
];

export function InquirySection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = '이름을 입력해 주세요.';
    }
    if (values.message.trim().length < 5) {
      nextErrors.message = '문의 내용을 5자 이상 입력해 주세요.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      contactMemo: values.contactMemo.trim(),
      inquiryType: values.inquiryType,
      message: values.message.trim(),
    });
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="border-t border-[#e2d7c6] bg-[#f2ebe0]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#5f5043]">문의</p>
            <h2
              id="inquiry-heading"
              className="font-display text-balance mt-3 text-3xl font-bold leading-snug text-[#2b2118] sm:text-4xl"
            >
              방문 전 궁금한 점을 편안하게 남겨 보세요
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#5f5043]">
              가족 방문 좌석 분위기, 수플레 팬케이크 이용 시간, 직장인 소규모
              모임 등 궁금한 내용을 입력해 화면 작동을 체험할 수 있습니다.
            </p>

            <div className="mt-8 rounded-lg border border-[#e2d7c6] bg-[#fffcf7] p-5">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#445746]"
                  aria-hidden="true"
                />
                <div className="text-[14px] leading-relaxed text-[#5f5043]">
                  <p className="font-medium text-[#2b2118]">교육용 시연 안내</p>
                  <p className="mt-1">
                    이 폼은 실제 서버로 전송되지 않으며, 전화번호·SNS·외부 예약
                    링크는 확정 전이므로 표시하지 않습니다.
                  </p>
                </div>
              </div>
            </div>

            <dl className="mt-8 space-y-4 border-t border-[#e2d7c6] pt-6 text-[14px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5f5043]">운영 시간</dt>
                <dd className="font-medium text-[#2b2118] tabular-nums">
                  {CAFE_INFO.hoursFull}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5f5043]">지역</dt>
                <dd className="font-medium text-[#2b2118]">{CAFE_INFO.address}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#e2d7c6] bg-[#fffcf7] p-6 sm:p-8">
              {submittedData ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#445746]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#2b2118]">
                        시연 접수가 완료되었습니다
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#5f5043]">
                        입력하신 내용은 교육용 예시 화면에서만 확인되며 외부로
                        전송되거나 저장되지 않습니다.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 space-y-3 border-t border-b border-[#e2d7c6] py-5 text-[14px]">
                    <div className="grid grid-cols-3 gap-3">
                      <dt className="text-[#5f5043]">작성자</dt>
                      <dd className="col-span-2 font-medium text-[#2b2118]">
                        {submittedData.name}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <dt className="text-[#5f5043]">문의 유형</dt>
                      <dd className="col-span-2 font-medium text-[#2b2118]">
                        {submittedData.inquiryType}
                      </dd>
                    </div>
                    {submittedData.contactMemo && (
                      <div className="grid grid-cols-3 gap-3">
                        <dt className="text-[#5f5043]">메모</dt>
                        <dd className="col-span-2 text-[#2b2118]">
                          {submittedData.contactMemo}
                        </dd>
                      </div>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      <dt className="text-[#5f5043]">내용</dt>
                      <dd className="col-span-2 whitespace-pre-wrap text-[#2b2118]">
                        {submittedData.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#445746] bg-transparent px-6 py-2.5 text-sm font-medium text-[#445746] transition-colors duration-150 hover:bg-[#e9eee7]"
                    >
                      다시 작성하기
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[14px] font-medium text-[#2b2118]"
                    >
                      이름 <span className="text-[#8c2d23]">(필수)</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={values.name}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="예: 홍길동 (가상 이름)"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#d6c9b6] bg-[#fbf7f0] px-4 py-2.5 text-[15px] text-[#2b2118] placeholder:text-[#867666] focus:border-[#445746] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="inquiry-name-error"
                        className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-[#8c2d23]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="text-[14px] font-medium text-[#2b2118]">
                      문의 유형
                    </legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {INQUIRY_TYPES.map((type) => {
                        const isSelected = values.inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setValues((prev) => ({ ...prev, inquiryType: type }))
                            }
                            className={`min-h-[44px] rounded-md border px-3 py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap ${
                              isSelected
                                ? 'border-[#445746] bg-[#445746] text-[#fbf7f0]'
                                : 'border-[#d6c9b6] bg-[#fbf7f0] text-[#2b2118] hover:bg-[#f2ebe0]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="inquiry-memo"
                      className="block text-[14px] font-medium text-[#2b2118]"
                    >
                      방문 희망 시간 메모 <span className="text-[#5f5043]">(선택)</span>
                    </label>
                    <input
                      id="inquiry-memo"
                      type="text"
                      value={values.contactMemo}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          contactMemo: event.target.value,
                        }))
                      }
                      placeholder="예: 주말 오전 11시경 가족 방문"
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#d6c9b6] bg-[#fbf7f0] px-4 py-2.5 text-[15px] text-[#2b2118] placeholder:text-[#867666] focus:border-[#445746] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-[14px] font-medium text-[#2b2118]"
                    >
                      문의 내용 <span className="text-[#8c2d23]">(필수)</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={values.message}
                      onChange={(event) => {
                        setValues((prev) => ({
                          ...prev,
                          message: event.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="궁금한 점을 자유롭게 작성해 보세요. (실제 전송되지 않는 교육용 예시입니다.)"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'inquiry-message-error' : undefined
                      }
                      className="mt-2 block w-full rounded-md border border-[#d6c9b6] bg-[#fbf7f0] px-4 py-3 text-[15px] leading-relaxed text-[#2b2118] placeholder:text-[#867666] focus:border-[#445746] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="inquiry-message-error"
                        className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-[#8c2d23]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[13px] text-[#5f5043]">
                      실제 예약·전송 기능은 연결되어 있지 않습니다.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#445746] px-7 py-3 text-[15px] font-medium text-[#fbf7f0] transition-colors duration-150 hover:bg-[#354637] whitespace-nowrap shrink-0"
                    >
                      시연 문의 확인하기
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
