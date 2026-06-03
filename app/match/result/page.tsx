import Link from 'next/link';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import ResultCard from '@/components/ResultCard';
import { getTopMatches } from '@/lib/matcher';
import { saveMatchLog } from '@/lib/supabase';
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

export const metadata = { title: '매칭 결과 | 내보증' };

const REQUIRED_PARAMS = ['businessType', 'region', 'revenue', 'yearsInBusiness', 'creditGrade'];

function isValidInput(params: Record<string, string>): boolean {
  return (
    REQUIRED_PARAMS.every((k) => !!params[k]) &&
    (BUSINESS_TYPES as readonly string[]).includes(params.businessType) &&
    (REGIONS as readonly string[]).includes(params.region) &&
    (REVENUE_RANGES as readonly string[]).includes(params.revenue) &&
    (YEARS_OPTIONS as readonly string[]).includes(params.yearsInBusiness) &&
    (CREDIT_GRADES as readonly string[]).includes(params.creditGrade)
  );
}

interface PageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function ResultPage({ searchParams }: PageProps) {
  const params = await searchParams;

  if (!isValidInput(params)) redirect('/match');

  const input = {
    businessType: params.businessType as BusinessType,
    region: params.region as Region,
    revenue: params.revenue as RevenueRange,
    yearsInBusiness: params.yearsInBusiness as YearsInBusiness,
    creditGrade: params.creditGrade as CreditGrade,
  };

  const results = getTopMatches(input);

  // 매칭 완료 시 익명 로그 저장 (실패해도 페이지는 정상 동작)
  await saveMatchLog(input, results.length);

  const summaryItems = [
    { label: '업종', value: input.businessType },
    { label: '지역', value: input.region },
    { label: '월매출', value: input.revenue },
    { label: '업력', value: input.yearsInBusiness },
    { label: '신용등급', value: input.creditGrade },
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
            <p className="text-xs font-semibold text-gray-400 mb-3">입력하신 조건</p>
            <div className="flex flex-wrap gap-2">
              {summaryItems.map((item) => (
                <span key={item.label} className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  <span className="text-blue-400">{item.label}</span> {item.value}
                </span>
              ))}
            </div>
          </div>

          {/* 결과 헤더 */}
          {results.length > 0 ? (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  <span className="text-blue-700">{results.length}개</span>의 맞춤 금융지원을 찾았어요
                </h1>
                <p className="text-sm text-gray-500">적격 가능성 높은 순서로 정렬했습니다</p>
              </div>

              {/* 결과 카드 목록 */}
              <div className="flex flex-col gap-5 mb-10">
                {results.map((product, i) => (
                  <ResultCard key={product.id} product={product} rank={i + 1} />
                ))}
              </div>

              {/* 안내 문구 */}
              <div className="bg-yellow-50 border border-yellow-100 rounded-xl px-5 py-4 mb-8 text-sm text-yellow-800">
                <span className="font-semibold">유의사항</span> 위 결과는 입력 조건 기반의 참고 정보입니다.
                실제 보증·대출 여부는 각 기관의 심사 결과에 따라 달라질 수 있습니다.
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">😔</p>
              <h1 className="text-xl font-bold text-gray-800 mb-3">조건에 맞는 상품이 없어요</h1>
              <p className="text-sm text-gray-500 mb-6">
                조건을 조정하거나, 전문 상담을 통해 더 많은 옵션을 확인해보세요.
              </p>
            </div>
          )}

          {/* 하단 버튼 */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/match"
              className="flex-1 text-center py-3.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-100 transition-colors"
            >
              ← 조건 다시 입력하기
            </Link>
            <Link
              href="/"
              className="flex-1 text-center py-3.5 rounded-xl bg-blue-800 text-white text-sm font-semibold hover:bg-blue-900 transition-colors"
            >
              홈으로 돌아가기
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
