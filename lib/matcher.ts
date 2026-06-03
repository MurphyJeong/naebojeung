import {
  PRODUCTS,
  type BusinessType,
  type Region,
  type RevenueRange,
  type YearsInBusiness,
  type CreditGrade,
  type MatchProduct,
} from '@/data/mockData';

export interface UserInput {
  businessType: BusinessType;
  region: Region;
  revenue: RevenueRange;
  yearsInBusiness: YearsInBusiness;
  creditGrade: CreditGrade;
}

function yearsToNumber(years: YearsInBusiness): number {
  if (years === '1년 미만') return 0.5;
  if (years === '1~2년') return 1.5;
  return 2.5;
}

function scoreProduct(product: MatchProduct, input: UserInput): number {
  const { eligibility } = product;
  let score = 0;

  // 신용등급 — 필수 조건 (불일치 시 탈락)
  if (!eligibility.creditGrades.includes(input.creditGrade)) return -1;

  // 업종 — 필수 조건 (불일치 시 탈락)
  if (eligibility.businessTypes !== null && !eligibility.businessTypes.includes(input.businessType)) return -1;

  // 지역 — 필수 조건 (불일치 시 탈락)
  if (eligibility.regions !== null && !eligibility.regions.includes(input.region)) return -1;

  // 업력 — 필수 조건 (불일치 시 탈락)
  if (eligibility.maxYearsInBusiness !== null) {
    const years = yearsToNumber(input.yearsInBusiness);
    if (years > eligibility.maxYearsInBusiness) return -1;
  }

  // 매출 — 필수 조건 (불일치 시 탈락)
  if (eligibility.revenues !== null && !eligibility.revenues.includes(input.revenue)) return -1;

  // 점수 계산 (조건이 구체적일수록 높은 점수 — 더 맞춤화된 상품)
  score += 10; // 기본 통과 점수

  // 지역 특화 상품은 가산점
  if (eligibility.regions !== null) score += 20;

  // 업종 특화 상품은 가산점
  if (eligibility.businessTypes !== null) score += 15;

  // 신용등급이 좁을수록 더 맞춤 (등급 수가 적을수록 가산점)
  if (eligibility.creditGrades.length === 1) score += 10;

  return score;
}

export function getTopMatches(input: UserInput, topN = 3): MatchProduct[] {
  const scored = PRODUCTS.map((product) => ({
    ...product,
    score: scoreProduct(product, input),
  })).filter((p) => p.score >= 0);

  scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  return scored.slice(0, topN);
}
