'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BUSINESS_TYPES,
  REGIONS,
  REVENUE_RANGES,
  YEARS_OPTIONS,
  CREDIT_GRADES,
  type BusinessType,
  type Region,
  type RevenueRange,
  type YearsInBusiness,
  type CreditGrade,
} from '@/data/mockData';

interface FormState {
  businessType: BusinessType | '';
  region: Region | '';
  revenue: RevenueRange | '';
  yearsInBusiness: YearsInBusiness | '';
  creditGrade: CreditGrade | '';
}

const CREDIT_GRADE_DESC: Record<CreditGrade, string> = {
  '1~3등급': '우량 · 은행 일반대출 가능',
  '4~6등급': '일반 · 보증 활용 권장',
  '7~10등급': '저신용 · 특별보증 필요',
};

const CREDIT_GRADE_ICON: Record<CreditGrade, string> = {
  '1~3등급': '🟢',
  '4~6등급': '🟡',
  '7~10등급': '🔴',
};

const FIELDS = ['businessType', 'region', 'revenue', 'yearsInBusiness', 'creditGrade'] as const;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-1.5">
      {children}
      <span className="text-blue-500 text-xs">*</span>
    </p>
  );
}

function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T | '';
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
              value === opt
                ? 'bg-blue-800 text-white border-blue-800 shadow-sm scale-105'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-700'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function MatchForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    businessType: '',
    region: '',
    revenue: '',
    yearsInBusiness: '',
    creditGrade: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filledCount = FIELDS.filter((f) => !!form[f]).length;
  const isComplete = filledCount === FIELDS.length;
  const progress = Math.round((filledCount / FIELDS.length) * 100);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!isComplete || isLoading) return;
    setIsLoading(true);
    const params = new URLSearchParams({
      businessType: form.businessType,
      region: form.region,
      revenue: form.revenue,
      yearsInBusiness: form.yearsInBusiness,
      creditGrade: form.creditGrade,
    });
    router.push(`/match/result?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">

      {/* 진행률 바 */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-500">입력 진행률</span>
          <span className="text-xs font-bold text-blue-700">{filledCount} / {FIELDS.length}</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 구분선 */}
      <div className="border-t border-gray-100" />

      {/* 업종 */}
      <ChipGroup
        label="업종"
        options={BUSINESS_TYPES}
        value={form.businessType}
        onChange={(v) => setForm((f) => ({ ...f, businessType: v }))}
      />

      {/* 지역 */}
      <div>
        <SectionLabel>사업장 지역</SectionLabel>
        <select
          value={form.region}
          onChange={(e) => setForm((f) => ({ ...f, region: e.target.value as Region }))}
          className="w-full sm:w-64 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="">지역을 선택하세요</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* 월 매출 */}
      <ChipGroup
        label="월 매출 규모"
        options={REVENUE_RANGES}
        value={form.revenue}
        onChange={(v) => setForm((f) => ({ ...f, revenue: v }))}
      />

      {/* 업력 */}
      <ChipGroup
        label="창업 후 경과 기간 (업력)"
        options={YEARS_OPTIONS}
        value={form.yearsInBusiness}
        onChange={(v) => setForm((f) => ({ ...f, yearsInBusiness: v }))}
      />

      {/* 신용등급 */}
      <div>
        <SectionLabel>신용등급</SectionLabel>
        <div className="flex flex-col sm:flex-row gap-3">
          {CREDIT_GRADES.map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => setForm((f) => ({ ...f, creditGrade: grade }))}
              className={`flex-1 text-left px-4 py-3.5 rounded-xl border-2 transition-all ${
                form.creditGrade === grade
                  ? 'bg-blue-800 text-white border-blue-800 shadow-md scale-[1.02]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span>{CREDIT_GRADE_ICON[grade]}</span>
                <span className="font-bold text-sm">{grade}</span>
              </div>
              <div className={`text-xs ${form.creditGrade === grade ? 'text-blue-200' : 'text-gray-400'}`}>
                {CREDIT_GRADE_DESC[grade]}
              </div>
            </button>
          ))}
        </div>
      </div>

      {submitted && !isComplete && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          모든 항목을 선택해야 매칭이 가능합니다.
        </div>
      )}

      {/* 제출 버튼 */}
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 rounded-xl font-black text-base transition-all flex items-center justify-center gap-2.5 shadow-md ${
          isLoading
            ? 'bg-blue-600 text-white cursor-wait'
            : isComplete
            ? 'bg-blue-800 text-white hover:bg-blue-700 active:scale-95 hover:shadow-lg'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            AI가 분석 중입니다...
          </>
        ) : isComplete ? (
          <>내게 맞는 금융지원 찾기 →</>
        ) : (
          `${FIELDS.length - filledCount}개 항목을 더 선택해주세요`
        )}
      </button>

      <p className="text-center text-xs text-gray-400">
        🔒 개인정보는 수집되지 않습니다. 조건만 익명으로 분석됩니다.
      </p>
    </form>
  );
}
