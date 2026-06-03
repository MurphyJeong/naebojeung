export type BusinessType = '음식업' | '소매업' | '서비스업' | '제조업' | '도매업' | '기타';
export type Region = '서울' | '경기' | '인천' | '부산' | '대구' | '광주' | '대전' | '울산' | '강원' | '충북' | '충남' | '전북' | '전남' | '경북' | '경남' | '제주';
export type RevenueRange = '500만원 미만' | '500~1000만원' | '1000~3000만원' | '3000만원 이상';
export type YearsInBusiness = '1년 미만' | '1~2년' | '2~3년';
export type CreditGrade = '1~3등급' | '4~6등급' | '7~10등급';

export type ProductCategory = 'policy' | 'guarantee';

export interface MatchProduct {
  id: string;
  category: ProductCategory;
  agency: string;
  agencyTag: string;
  name: string;
  description: string;
  maxAmount: string;
  condition: string;
  period: string;
  eligibility: {
    businessTypes: BusinessType[] | null; // null = 전업종
    maxYearsInBusiness: number | null;    // null = 제한없음
    regions: Region[] | null;             // null = 전국
    creditGrades: CreditGrade[];
    revenues: RevenueRange[] | null;      // null = 제한없음
  };
  requiredDocs: string[];
  applyUrl: string;
  score?: number; // 매칭 후 계산
}

export const PRODUCTS: MatchProduct[] = [
  // ── 정책 상품 (Policy) ──────────────────────────────
  {
    id: 'policy-001',
    category: 'policy',
    agency: '소상공인시장진흥공단',
    agencyTag: '소진공',
    name: '소상공인 성장촉진 융자',
    description: '창업 초기 소상공인에게 저금리 정책자금을 직접 대출. 사업화 자금·시설 구입에 활용 가능.',
    maxAmount: '7,000만원',
    condition: '고정금리 연 3.4%',
    period: '5년 (거치 2년 포함)',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: null,
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: ['500만원 미만', '500~1000만원', '1000~3000만원'],
    },
    requiredDocs: ['사업자등록증', '부가가치세 과세표준증명', '최근 6개월 매출 내역'],
    applyUrl: 'https://www.sbiz.or.kr',
  },
  {
    id: 'policy-002',
    category: 'policy',
    agency: '중소벤처기업부',
    agencyTag: '중기부',
    name: '청년창업사관학교 졸업자 전용 사업화 지원',
    description: '창업 3년 이내 소상공인·자영업자 대상. 사업화 비용(마케팅·인건비·임차료)의 70% 지원.',
    maxAmount: '1억원',
    condition: '무이자 지원금 (대출 아님)',
    period: '12개월',
    eligibility: {
      businessTypes: ['서비스업', '제조업', '소매업'],
      maxYearsInBusiness: 3,
      regions: null,
      creditGrades: ['1~3등급', '4~6등급'],
      revenues: null,
    },
    requiredDocs: ['사업자등록증', '사업계획서', '매출세금계산서'],
    applyUrl: 'https://www.mss.go.kr',
  },
  {
    id: 'policy-003',
    category: 'policy',
    agency: '소상공인시장진흥공단',
    agencyTag: '소진공',
    name: '새출발기금 (채무조정 + 재기자금)',
    description: '코로나 피해 소상공인 대상 채무조정 후 재기 지원. 최대 90% 원금 감면 가능.',
    maxAmount: '5,000만원',
    condition: '연 1.5% 고정금리',
    period: '10년',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: null,
      regions: null,
      creditGrades: ['7~10등급'],
      revenues: ['500만원 미만', '500~1000만원'],
    },
    requiredDocs: ['사업자등록증', '폐업확인서 또는 영업중 확인서', '부채증명서'],
    applyUrl: 'https://www.sbiz.or.kr/newstart',
  },
  {
    id: 'policy-004',
    category: 'policy',
    agency: '서울시',
    agencyTag: '지자체',
    name: '서울형 소상공인 경영안정자금',
    description: '서울시 소재 소상공인 전용. 임차료·인건비·운영비 등 경영안정 목적 저금리 융자.',
    maxAmount: '5,000만원',
    condition: '연 2.0% (시 이차보전)',
    period: '3년',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: ['서울'],
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: ['500만원 미만', '500~1000만원', '1000~3000만원'],
    },
    requiredDocs: ['사업자등록증', '임대차계약서', '최근 3개월 매출 내역'],
    applyUrl: 'https://sba.seoul.kr',
  },
  {
    id: 'policy-005',
    category: 'policy',
    agency: '경기도',
    agencyTag: '지자체',
    name: '경기도 소상공인 금융지원',
    description: '경기도 내 소상공인 대상. 운전자금·시설자금 모두 지원. 경기신용보증재단 보증 연계.',
    maxAmount: '3,000만원',
    condition: '연 2.5% (도 이차보전)',
    period: '3년',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: ['경기'],
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: ['500만원 미만', '500~1000만원', '1000~3000만원'],
    },
    requiredDocs: ['사업자등록증', '사업장 임대차 계약서', '부가세 신고서'],
    applyUrl: 'https://www.gbsa.or.kr',
  },

  // ── 보증 상품 (Guarantee) ──────────────────────────
  {
    id: 'guarantee-001',
    category: 'guarantee',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: '스타트업 네스트 보증',
    description: '창업 3년 이내 소상공인에게 무담보 보증 제공. 보증비율 100%, 보증료 0.5% 우대.',
    maxAmount: '1억원',
    condition: '보증료 연 0.5% (우대)',
    period: '1년 (매년 갱신)',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: null,
      creditGrades: ['1~3등급', '4~6등급'],
      revenues: null,
    },
    requiredDocs: ['사업자등록증', '결산서 또는 매출 증빙', '대표자 신분증'],
    applyUrl: 'https://www.kodit.co.kr',
  },
  {
    id: 'guarantee-002',
    category: 'guarantee',
    agency: '기술보증기금',
    agencyTag: '기보',
    name: '소상공인 기술·아이디어 보증',
    description: '기술력·아이디어 기반 소상공인 전용. 재무제표 없어도 기술력으로 보증 심사.',
    maxAmount: '5,000만원',
    condition: '보증료 연 1.0%',
    period: '2년',
    eligibility: {
      businessTypes: ['제조업', '서비스업'],
      maxYearsInBusiness: 3,
      regions: null,
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: null,
    },
    requiredDocs: ['사업자등록증', '기술 관련 서류(특허·인증 등)', '대표자 신분증'],
    applyUrl: 'https://www.kibo.or.kr',
  },
  {
    id: 'guarantee-003',
    category: 'guarantee',
    agency: '서울신용보증재단',
    agencyTag: '지역신보',
    name: '서울 소상공인 긴급경영안정보증',
    description: '서울 소재 소상공인 긴급 운전자금 보증. 당일~3일 내 신속 처리. 저신용자도 신청 가능.',
    maxAmount: '3,000만원',
    condition: '보증료 연 0.8%',
    period: '1년',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: ['서울'],
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: ['500만원 미만', '500~1000만원', '1000~3000만원'],
    },
    requiredDocs: ['사업자등록증', '임대차계약서', '최근 3개월 매출 내역', '대표자 신분증'],
    applyUrl: 'https://www.seoulshinbo.co.kr',
  },
  {
    id: 'guarantee-004',
    category: 'guarantee',
    agency: '경기신용보증재단',
    agencyTag: '지역신보',
    name: '경기 소상공인 창업초기 보증',
    description: '경기도 창업 1~3년 소상공인 전용. 보증비율 95%, 창업 초기 부족한 담보를 보완.',
    maxAmount: '5,000만원',
    condition: '보증료 연 0.7% (창업 우대)',
    period: '2년',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: 3,
      regions: ['경기'],
      creditGrades: ['1~3등급', '4~6등급', '7~10등급'],
      revenues: null,
    },
    requiredDocs: ['사업자등록증', '임대차계약서', '대표자 신분증', '부가세 신고서'],
    applyUrl: 'https://www.gbsa.or.kr',
  },
  {
    id: 'guarantee-005',
    category: 'guarantee',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: '소상공인 특별보증 (저신용)',
    description: '신용등급 7등급 이하 소상공인 전용 특별보증. 은행 거절 후에도 신청 가능.',
    maxAmount: '2,000만원',
    condition: '보증료 연 1.5%',
    period: '1년 (갱신 가능)',
    eligibility: {
      businessTypes: null,
      maxYearsInBusiness: null,
      regions: null,
      creditGrades: ['7~10등급'],
      revenues: ['500만원 미만', '500~1000만원'],
    },
    requiredDocs: ['사업자등록증', '신용조회 동의서', '최근 6개월 매출 내역', '대표자 신분증'],
    applyUrl: 'https://www.kodit.co.kr/special',
  },
];

export const BUSINESS_TYPES: BusinessType[] = ['음식업', '소매업', '서비스업', '제조업', '도매업', '기타'];
export const REGIONS: Region[] = ['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
export const REVENUE_RANGES: RevenueRange[] = ['500만원 미만', '500~1000만원', '1000~3000만원', '3000만원 이상'];
export const YEARS_OPTIONS: YearsInBusiness[] = ['1년 미만', '1~2년', '2~3년'];
export const CREDIT_GRADES: CreditGrade[] = ['1~3등급', '4~6등급', '7~10등급'];
