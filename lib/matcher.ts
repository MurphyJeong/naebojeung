import {
  PRODUCTS,
  type BusinessType,
  type BusinessEntity,
  type Region,
  type AnnualRevenue,
  type YearsInBusiness,
  type CreditScore,
  type HasDelinquency,
  type OnlineSales,
  type MatchProduct,
} from '@/data/mockData';

export interface UserInput {
  businessType: BusinessType;
  businessEntity: BusinessEntity;
  region: Region;
  annualRevenue: AnnualRevenue;
  yearsInBusiness: YearsInBusiness;
  creditScore: CreditScore;
  hasDelinquency: HasDelinquency;
  onlineSales: OnlineSales;
}

// 업력 수치 변환 (비교용)
const YEARS_ORDER: Record<YearsInBusiness, number> = {
  '6개월 미만': 0,
  '6개월~1년': 1,
  '1~3년': 2,
  '3년 이상': 3,
};

function scoreProduct(product: MatchProduct, input: UserInput): number {
  const { eligibility } = product;

  // ── 필수 탈락 조건 ─────────────────────────────────

  // 연체 있으면 무조건 탈락
  if (input.hasDelinquency === '있음' && !eligibility.allowDelinquency) return -1;

  // 신용점수 미충족
  if (!eligibility.creditScores.includes(input.creditScore)) return -1;

  // 업종 제한
  if (eligibility.businessTypes !== null && !eligibility.businessTypes.includes(input.businessType)) return -1;

  // 사업자 구분 제한
  if (eligibility.businessEntities !== null && !eligibility.businessEntities.includes(input.businessEntity)) return -1;

  // 지역 제한
  if (eligibility.regions !== null && !eligibility.regions.includes(input.region)) return -1;

  // 업력 미충족 (입력 업력 < 최소 업력)
  if (YEARS_ORDER[input.yearsInBusiness] < YEARS_ORDER[eligibility.minYearsInBusiness]) return -1;

  // 매출 제한
  if (eligibility.annualRevenues !== null && !eligibility.annualRevenues.includes(input.annualRevenue)) return -1;

  // 온라인 판매 조건 (e커머스 상품 등)
  if (eligibility.onlineSales !== null && !eligibility.onlineSales.includes(input.onlineSales)) return -1;

  // ── 점수 계산 (높을수록 더 맞춤화된 상품) ────────────

  let score = 10; // 기본 통과 점수

  // 업종 특화 상품 가산점
  if (eligibility.businessTypes !== null) score += 15;

  // 지역 특화 상품 가산점
  if (eligibility.regions !== null) score += 20;

  // 온라인 판매 특화 가산점
  if (eligibility.onlineSales !== null) score += 25;

  // 사업자 구분 특화 가산점
  if (eligibility.businessEntities !== null) score += 10;

  // 매출 구간 특화 가산점
  if (eligibility.annualRevenues !== null) score += 10;

  return score;
}

export function getTopMatches(input: UserInput, topN = 3): MatchProduct[] {
  const scored = PRODUCTS.map((p) => ({ ...p, score: scoreProduct(p, input) }))
    .filter((p) => p.score >= 0);

  scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  return scored.slice(0, topN);
}
