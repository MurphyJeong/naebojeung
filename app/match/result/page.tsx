import Link from 'next/link';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import ResultCard from '@/components/ResultCard';
import { getTopMatches } from '@/lib/matcher';
import { saveMatchLog } from '@/lib/supabase';
import {
  BUSINESS_TYPES, BUSINESS_ENTITIES, REGIONS,
  ANNUAL_REVENUES, YEARS_OPTIONS, CREDIT_SCORES,
  DELINQUENCY_OPTIONS, ONLINE_SALES_OPTIONS,
  type BusinessType, type BusinessEntity, type Region,
  type AnnualRevenue, type YearsInBusiness, type CreditScore,
  type HasDelinquency, type OnlineSales,
} from '@/data/mockData';

export const metadata = { title: '매칭 결과 | 내보증' };

const REQUIRED_PARAMS = [
  'businessType', 'businessEntity', 'region', 'annualRevenue',
  'yearsInBusiness', 'creditScore', 'hasDelinquency', 'onlineSales',
];

function isValidInput(p: Record<string, string>): boolean {
  return (
    REQUIRED_PARAMS.every((k) => !!p[k]) &&
    (BUSINESS_TYPES as readonly string[]).includes(p.businessType) &&
    (BUSINESS_ENTITIES as readonly string[]).includes(p.businessEntity) &&
    (REGIONS as readonly string[]).includes(p.region) &&
    (ANNUAL_REVENUES as readonly string[]).includes(p.annualRevenue) &&
    (YEARS_OPTIONS as readonly string[]).includes(p.yearsInBusiness) &&
    (CREDIT_SCORES as readonly string[]).includes(p.creditScore) &&
    (DELINQUENCY_OPTIONS as readonly string[]).includes(p.hasDelinquency) &&
    (ONLINE_SALES_OPTIONS as readonly string[]).includes(p.onlineSales)
  );
}

interface PageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function ResultPage({ searchParams }: PageProps) {
  const params = await searchParams;
  if (!isValidInput(params)) redirect('/match');

  const input = {
    businessType:    params.businessType    as BusinessType,
    businessEntity:  params.businessEntity  as BusinessEntity,
    region:          params.region          as Region,
    annualRevenue:   params.annualRevenue   as AnnualRevenue,
    yearsInBusiness: params.yearsInBusiness as YearsInBusiness,
    creditScore:     params.creditScore     as CreditScore,
    hasDelinquency:  params.hasDelinquency  as HasDelinquency,
    onlineSales:     params.onlineSales     as OnlineSales,
  };

  const results = getTopMatches(input);
  await saveMatchLog(input, results.length);

  const summaryItems = [
    { label: '업종',     value: input.businessType },
    { label: '사업자',   value: input.businessEntity },
    { label: '지역',     value: input.region },
    { label: '연매출',   value: input.annualRevenue },
    { label: '업력',     value: input.yearsInBusiness },
    { label: '신용점수', value: input.creditScore },
    { label: '온라인판매', value: input.onlineSales },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">

          {/* 진행 단계 */}
          <div className="flex items-center justify-center gap-2 mb-8 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-[10px] font-bold">1</span>
              조건 입력
            </span>
            <span className="text-gray-300">──────</span>
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px] font-bold">2</span>
              <span className="font-medium text-blue-800">매칭 결과</span>
            </span>
          </div>

          {/* 입력 조건 요약 */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 mb-8">
            <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wide">입력하신 조건</p>
            <div className="flex flex-wrap gap-2">
              {summaryItems.map((item) => (
                <span key={item.label} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                  <span className="text-blue-600 font-semibold mr-1">{item.label}</span>{item.value}
                </span>
              ))}
              {input.hasDelinquency === '있음' && (
                <span className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-full border border-red-100">⚠ 연체 있음</span>
              )}
            </div>
          </div>

          {results.length > 0 ? (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-xl sm:text-2xl font-black text-gray-900 mb-2">
                  <span className="text-blue-700">{results.length}개</span>의 보증부대출 상품을 찾았어요
                </h1>
                <p className="text-sm text-gray-600">가입 가능성 높은 순서로 정렬했습니다</p>
              </div>

              <div className="flex flex-col gap-5 mb-10">
                {results.map((product, i) => (
                  <ResultCard key={product.id} product={product} rank={i + 1} />
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-8 text-sm text-amber-800">
                <p className="font-bold mb-1">유의사항</p>
                <p className="leading-relaxed">위 결과는 입력 조건 기반의 참고 정보입니다. 실제 보증·대출 여부는 각 기관의 심사 결과에 따라 달라질 수 있으며, 추가 서류 요청이 있을 수 있습니다.</p>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-14 px-8 mb-8">
              <p className="text-4xl mb-4">😔</p>
              <h1 className="text-xl font-black text-gray-900 mb-3">현재 조건에 맞는 상품이 없어요</h1>
              {input.hasDelinquency === '있음' ? (
                <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                  <p>현재 연체 중이면 모든 보증부대출 신청이 원칙적으로 불가합니다.</p>
                  <p className="font-semibold text-red-600">연체를 먼저 해소한 뒤 재신청을 권장합니다.</p>
                  <p className="mt-3 text-gray-500">채무조정이 필요하다면 <strong className="text-gray-700">소진공 새출발기금</strong>을 검토해보세요.</p>
                </div>
              ) : (
                <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                  <p>입력하신 조건의 조합으로는 현재 매칭되는 상품이 없습니다.</p>
                  <p className="text-gray-500">조건을 다시 확인하거나, 아래 방법을 시도해보세요.</p>
                  <div className="mt-4 text-left bg-gray-50 rounded-xl px-5 py-4 space-y-2">
                    <p className="text-xs text-gray-700">✓ 신용점수 구간을 다시 확인해보세요 (NICE·KCB 조회)</p>
                    <p className="text-xs text-gray-700">✓ 업력 기준이 충족되는지 사업자등록증 개업일로 확인하세요</p>
                    <p className="text-xs text-gray-700">✓ 가까운 IBK기업은행 영업점 방문 상담을 권장합니다</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 하단 버튼 */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/match" className="flex-1 text-center py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-50 transition-colors">
              ← 조건 다시 입력하기
            </Link>
            <Link href="/" className="flex-1 text-center py-3.5 rounded-xl bg-blue-800 text-white text-sm font-bold hover:bg-blue-900 transition-colors">
              홈으로 돌아가기
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
