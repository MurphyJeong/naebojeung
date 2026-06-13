'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BUSINESS_TYPES, BUSINESS_ENTITIES, REGIONS,
  ANNUAL_REVENUES, YEARS_OPTIONS, CREDIT_SCORES,
  DELINQUENCY_OPTIONS, ONLINE_SALES_OPTIONS, FIELD_DOCS,
  type BusinessType, type BusinessEntity, type Region,
  type AnnualRevenue, type YearsInBusiness, type CreditScore,
  type HasDelinquency, type OnlineSales,
} from '@/data/mockData';

interface FormState {
  businessType: BusinessType | '';
  businessEntity: BusinessEntity | '';
  region: Region | '';
  annualRevenue: AnnualRevenue | '';
  yearsInBusiness: YearsInBusiness | '';
  creditScore: CreditScore | '';
  hasDelinquency: HasDelinquency | '';
  onlineSales: OnlineSales | '';
}

const FIELDS = [
  'businessType', 'businessEntity', 'region', 'annualRevenue',
  'yearsInBusiness', 'creditScore', 'hasDelinquency', 'onlineSales',
] as const;

// 신용점수 안내 문구
const CREDIT_SCORE_DESC: Record<CreditScore, string> = {
  '680점 미만':  '신보 특별보증(저신용 전용)만 가능 · 일반 보증부대출 불가',
  '680~709점':  '이지원·원스탑플러스 가능 · 온택트·성장촉진 불가',
  '710~749점':  '이지원·온택트·원스탑·성장촉진 모두 가능',
  '750점 이상':  '전 상품 가능 · 우대금리 혜택 가능성 높음',
};

// 업력 안내 문구
const YEARS_DESC: Record<YearsInBusiness, string> = {
  '6개월 미만':   '소진공 정책자금·신보 특별보증만 가능',
  '6개월~1년':   'e커머스 보증부대출 가능 (이지원·원스탑은 1년 이상 필요)',
  '1~3년':       '이지원·온택트·원스탑플러스·성장촉진 가능',
  '3년 이상':    '전 상품 신청 가능',
};

// 연체 안내
const DELINQUENCY_DESC: Record<HasDelinquency, string> = {
  '없음':  '정상 심사 진행',
  '있음':  '대부분 보증부대출 불가 · 새출발기금 검토 필요',
};

// ── 공통 컴포넌트 ──────────────────────────────────────────────────────────

function DocHint({ fieldKey }: { fieldKey: string }) {
  const info = FIELD_DOCS[fieldKey];
  if (!info) return null;
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {info.docs.map((doc) => (
        <span
          key={doc}
          className="inline-flex items-center gap-1 text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
          {doc}
        </span>
      ))}
    </div>
  );
}

function QuestionLabel({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-800 text-white text-xs font-black flex items-center justify-center">
        {num}
      </span>
      <p className="text-base font-bold text-gray-900">
        {children}
        <span className="text-blue-500 ml-1 text-sm">*</span>
      </p>
    </div>
  );
}

function ChipGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T | '';
  onChange: (v: T) => void;
}) {
  return (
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
  );
}

// ── 메인 컴포넌트 ──────────────────────────────────────────────────────────

export default function MatchForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    businessType: '', businessEntity: '', region: '',
    annualRevenue: '', yearsInBusiness: '', creditScore: '',
    hasDelinquency: '', onlineSales: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filledCount = FIELDS.filter((f) => !!form[f]).length;
  const isComplete = filledCount === FIELDS.length;
  const progress = Math.round((filledCount / FIELDS.length) * 100);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!isComplete || isLoading) return;
    setIsLoading(true);
    const params = new URLSearchParams({
      businessType: form.businessType,
      businessEntity: form.businessEntity,
      region: form.region,
      annualRevenue: form.annualRevenue,
      yearsInBusiness: form.yearsInBusiness,
      creditScore: form.creditScore,
      hasDelinquency: form.hasDelinquency,
      onlineSales: form.onlineSales,
    });
    router.push(`/match/result?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-0">

      {/* 진행률 바 */}
      <div className="px-6 pt-6 pb-5 border-b border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600">입력 진행률</span>
          <span className="text-sm font-black text-blue-700">{filledCount} / {FIELDS.length}</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-700 to-blue-400 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        {isComplete && (
          <p className="text-xs text-green-600 font-semibold mt-2 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            모든 항목 입력 완료 · 매칭을 시작할 수 있어요
          </p>
        )}
      </div>

      {/* Q1 업종 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={1}>사업 업종이 무엇인가요?</QuestionLabel>
        <ChipGroup options={BUSINESS_TYPES} value={form.businessType} onChange={(v) => set('businessType', v)} />
        {form.businessType === '기타' && (
          <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>기타 업종 주의:</strong> 유흥·사행업, 부동산임대업, 금융·보험업, 도박·복권업 등은 모든 보증부대출에서 제외됩니다. 해당 여부는 영업점에서 사전 확인하세요.
            </p>
          </div>
        )}
        <DocHint fieldKey="businessType" />
      </div>

      {/* Q2 사업자 구분 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={2}>사업자 유형은 무엇인가요?</QuestionLabel>
        <div className="flex gap-3">
          {BUSINESS_ENTITIES.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => set('businessEntity', opt)}
              className={`flex-1 py-3.5 rounded-xl border-2 text-sm font-bold transition-all ${
                form.businessEntity === opt
                  ? 'bg-blue-800 text-white border-blue-800 shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              {opt}
              <div className={`text-xs font-normal mt-0.5 ${form.businessEntity === opt ? 'text-blue-200' : 'text-gray-500'}`}>
                {opt === '개인사업자' ? '1인 · 가족 운영' : '법인등기 완료'}
              </div>
            </button>
          ))}
        </div>
        {form.businessEntity === '법인' && (
          <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>법인 주의:</strong> 온택트·e커머스 보증부대출은 개인사업자 전용입니다. 법인은 이지원·원스탑플러스·성장촉진만 신청 가능합니다.
            </p>
          </div>
        )}
        <DocHint fieldKey="businessEntity" />
      </div>

      {/* Q3 지역 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={3}>사업장 소재지는 어디인가요?</QuestionLabel>
        <select
          value={form.region}
          onChange={(e) => set('region', e.target.value as Region)}
          className="w-full sm:w-72 border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="">지역을 선택하세요</option>
          {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <DocHint fieldKey="region" />
      </div>

      {/* Q4 연 매출 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={4}>연간 매출 규모는 어느 정도인가요?</QuestionLabel>
        <p className="text-xs text-gray-500 mb-3">직전 연도 기준 · 창업 첫 해라면 예상 매출로 입력 · 성장촉진 상품은 연매출 3천만원 이상 필요</p>
        <ChipGroup options={ANNUAL_REVENUES} value={form.annualRevenue} onChange={(v) => set('annualRevenue', v)} />
        {form.annualRevenue === '3천만원 미만' && (
          <div className="mt-3 flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-blue-800 leading-relaxed">
              연매출 3천만원 미만은 <strong>성장촉진 보증부대출 신청 불가</strong>합니다. 이지원·원스탑플러스·e커머스 상품은 매출 제한 없습니다.
            </p>
          </div>
        )}
        {form.annualRevenue === '3억원 이상' && (
          <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-amber-800 leading-relaxed">
              연매출 3억원 이상은 <strong>소진공 정책자금 신청 불가</strong>(소상공인 매출 기준 초과 가능성)합니다. 업종별로 소상공인 기준이 다를 수 있으니 영업점 확인을 권장합니다.
            </p>
          </div>
        )}
        <DocHint fieldKey="annualRevenue" />
      </div>

      {/* Q5 업력 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={5}>창업 후 얼마나 됐나요? (업력)</QuestionLabel>
        <div className="flex flex-col sm:flex-row gap-2.5 mb-1">
          {YEARS_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => set('yearsInBusiness', opt)}
              className={`flex-1 text-left px-4 py-3 rounded-xl border-2 transition-all ${
                form.yearsInBusiness === opt
                  ? 'bg-blue-800 text-white border-blue-800'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="font-bold text-sm">{opt}</div>
              <div className={`text-xs mt-0.5 leading-tight ${form.yearsInBusiness === opt ? 'text-blue-200' : 'text-gray-500'}`}>
                {YEARS_DESC[opt]}
              </div>
            </button>
          ))}
        </div>
        <DocHint fieldKey="yearsInBusiness" />
      </div>

      {/* Q6 신용점수 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={6}>현재 신용점수 구간은?</QuestionLabel>
        <p className="text-xs text-gray-500 mb-3">NICE 또는 KCB 기준 · 모르시면 아래 서류로 조회 후 입력</p>
        <div className="flex flex-col sm:flex-row gap-2.5">
          {CREDIT_SCORES.map((score) => (
            <button
              key={score}
              type="button"
              onClick={() => set('creditScore', score)}
              className={`flex-1 text-left px-4 py-3 rounded-xl border-2 transition-all ${
                form.creditScore === score
                  ? 'bg-blue-800 text-white border-blue-800'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="font-bold text-sm">{score}</div>
              <div className={`text-xs mt-0.5 leading-tight ${form.creditScore === score ? 'text-blue-200' : 'text-gray-500'}`}>
                {CREDIT_SCORE_DESC[score]}
              </div>
            </button>
          ))}
        </div>
        <DocHint fieldKey="creditScore" />
      </div>

      {/* Q7 연체 여부 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={7}>현재 금융기관 연체가 있나요?</QuestionLabel>
        <div className="flex gap-3">
          {DELINQUENCY_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => set('hasDelinquency', opt)}
              className={`flex-1 py-3.5 rounded-xl border-2 text-sm font-bold transition-all ${
                form.hasDelinquency === opt
                  ? opt === '있음'
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-blue-800 text-white border-blue-800'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              }`}
            >
              {opt}
              <div className={`text-xs font-normal mt-0.5 ${form.hasDelinquency === opt ? 'text-white/80' : 'text-gray-500'}`}>
                {DELINQUENCY_DESC[opt]}
              </div>
            </button>
          ))}
        </div>
        {form.hasDelinquency === '있음' && (
          <div className="mt-3 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-red-700 leading-relaxed">
              <strong>연체 중에는 대부분의 보증부대출 신청이 불가합니다.</strong> 연체 정리 후 재신청을 권장드리며, 소진공 새출발기금(채무조정) 검토를 권장합니다.
            </p>
          </div>
        )}
        <DocHint fieldKey="hasDelinquency" />
      </div>

      {/* Q8 온라인 판매 */}
      <div className="px-6 py-6 border-b border-gray-100">
        <QuestionLabel num={8}>온라인(인터넷) 판매를 하고 계신가요?</QuestionLabel>
        <p className="text-xs text-gray-500 mb-3">네이버 스마트스토어 6개월 이상 운영 시 신용점수 없이도 e커머스 보증부대출 신청 가능</p>
        <div className="flex flex-col gap-2">
          {ONLINE_SALES_OPTIONS.map((opt) => {
            const desc: Record<string, string> = {
              '네이버 스마트스토어 6개월 이상': '스마트스토어 매출 데이터로 보증 심사 → 신용점수 기준 없음',
              '기타 온라인몰': '쿠팡·11번가·자사몰 등 — e커머스 전용 보증 미해당',
              '온라인 판매 없음': 'e커머스 보증부대출 미해당 · 일반 보증부대출만 매칭',
            };
            return (
              <button
                key={opt}
                type="button"
                onClick={() => set('onlineSales', opt)}
                className={`text-left px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                  form.onlineSales === opt
                    ? 'bg-blue-800 text-white border-blue-800'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="font-semibold">{opt}</div>
                <div className={`text-xs mt-0.5 leading-tight ${form.onlineSales === opt ? 'text-blue-200' : 'text-gray-500'}`}>
                  {desc[opt]}
                </div>
              </button>
            );
          })}
        </div>
        <DocHint fieldKey="onlineSales" />
      </div>

      {/* 에러 메시지 */}
      {submitted && !isComplete && (
        <div className="mx-6 mt-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {FIELDS.length - filledCount}개 항목이 남았습니다. 모두 선택 후 매칭을 시작해주세요.
        </div>
      )}

      {/* 제출 버튼 */}
      <div className="px-6 py-6">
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
              AI가 맞춤 상품을 분석 중입니다...
            </>
          ) : isComplete ? (
            <>내게 맞는 보증부대출 찾기 →</>
          ) : (
            `${FIELDS.length - filledCount}개 항목을 더 선택해주세요`
          )}
        </button>
        <p className="text-center text-xs text-gray-500 mt-3">
          🔒 입력하신 정보는 서버에 저장되지 않으며, 매칭 분석에만 사용됩니다.
        </p>
      </div>
    </form>
  );
}
