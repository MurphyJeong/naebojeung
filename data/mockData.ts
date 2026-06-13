// ── 타입 정의 ───────────────────────────────────────────────────────────────

export type BusinessType =
  | '음식업'
  | '소매업'
  | '서비스업'
  | '제조업'
  | '온라인판매'
  | '도매업'
  | '기타';

export type BusinessEntity = '개인사업자' | '법인';

export type Region =
  | '서울' | '경기' | '인천' | '부산' | '대구' | '광주'
  | '대전' | '울산' | '강원' | '충북' | '충남'
  | '전북' | '전남' | '경북' | '경남' | '제주';

export type AnnualRevenue =
  | '3천만원 미만'
  | '3천만~1억원'
  | '1억~3억원'
  | '3억원 이상';

export type YearsInBusiness =
  | '6개월 미만'
  | '6개월~1년'
  | '1~3년'
  | '3년 이상';

export type CreditScore =
  | '680점 미만'
  | '680~709점'
  | '710~749점'
  | '750점 이상';

export type HasDelinquency = '없음' | '있음';

export type OnlineSales =
  | '네이버 스마트스토어 6개월 이상'
  | '기타 온라인몰'
  | '온라인 판매 없음';

// ── 상품 타입 ─────────────────────────────────────────────────────────────

export type ProductCategory = 'loan' | 'guarantee' | 'policy';

export interface MatchProduct {
  id: string;
  category: ProductCategory;
  bank: string;         // 취급 은행
  agency: string;       // 보증기관
  agencyTag: string;
  name: string;
  description: string;
  feature: string;      // 핵심 특징 한 줄
  maxAmount: string;
  condition: string;    // 금리 또는 보증료
  period: string;
  eligibility: {
    businessTypes: BusinessType[] | null;        // null = 전업종 (제외업종 제외)
    businessEntities: BusinessEntity[] | null;   // null = 개인/법인 모두
    minYearsInBusiness: YearsInBusiness;         // 최소 업력
    regions: Region[] | null;                    // null = 전국
    creditScores: CreditScore[];
    annualRevenues: AnnualRevenue[] | null;      // null = 제한 없음
    onlineSales: OnlineSales[] | null;           // null = 제한 없음
    allowDelinquency: boolean;                   // 연체자 허용 여부
  };
  exclusions: string[];   // 제외 요건 (사용자에게 표시)
  requiredDocs: string[];
  applyUrl: string;
  score?: number;
}

// ── 상품 데이터 ────────────────────────────────────────────────────────────

export const PRODUCTS: MatchProduct[] = [
  {
    id: 'ibk-easyhelp',
    category: 'loan',
    bank: 'IBK기업은행',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: 'IBK 이지원 보증부대출',
    description: '신용보증기금(신보) 보증서를 담보로 IBK기업은행에서 대출받는 기본형 보증부대출. 신용점수 680점 이상·업력 1년 이상이면 신청 가능. 개인·법인 모두 가능하며 가까운 IBK 영업점 방문 신청.',
    feature: '신용점수 680점+ · 업력 1년+ · 개인·법인 · 최대 5천만원',
    maxAmount: '5,000만원',
    condition: '연 4.5~6.5% (변동)',
    period: '5년 (거치 1년)',
    eligibility: {
      businessTypes: null,
      businessEntities: null,
      minYearsInBusiness: '1~3년',
      regions: null,
      creditScores: ['680~709점', '710~749점', '750점 이상'],
      annualRevenues: null,
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업', '비영리단체·공공기관',
      '업력 1년 미만',
      '기보(기술보증기금) 보증 잔액 보유 시 복보증 원칙적 불가',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '부가가치세 과세표준증명원', '신용정보조회동의서', '소득확인증명서'],
    applyUrl: 'https://kiup.ibk.co.kr',  // IBK 소상공인 특화 지점 — 영업점 방문 신청
  },
  {
    id: 'ibk-ontact',
    category: 'loan',
    bank: 'IBK기업은행',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: 'IBK 온택트 보증부대출',
    description: 'IBK 인터넷·모바일뱅킹으로 100% 비대면 신청. 개인사업자 전용이며 신용점수 710점 이상 필요. 신보 보증 발급부터 대출 실행까지 영업점 방문 없이 완결.',
    feature: '비대면 100% · 개인사업자 전용 · 신용점수 710점+ · 최대 5천만원',
    maxAmount: '5,000만원',
    condition: '연 4.0~6.0% (변동)',
    period: '5년 (거치 1년)',
    eligibility: {
      businessTypes: null,
      businessEntities: ['개인사업자'],
      minYearsInBusiness: '1~3년',
      regions: null,
      creditScores: ['710~749점', '750점 이상'],
      annualRevenues: null,
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업',
      '법인사업자', '업력 1년 미만',
      '기보(기술보증기금) 보증 잔액 보유 시 복보증 원칙적 불가',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증 (사진 촬영)', '부가가치세 과세표준증명원 (전자 제출)', '신용정보조회동의서'],
    applyUrl: 'https://mybank.ibk.co.kr',  // IBK 인터넷뱅킹 — 비대면 신청
  },
  {
    id: 'ibk-onestop',
    category: 'loan',
    bank: 'IBK기업은행',
    agency: '신보 / 기보 선택',
    agencyTag: '원스탑',
    name: 'IBK 원스탑플러스 보증부대출',
    description: '신보·기보 두 기관의 보증 심사를 동시에 진행해 유리한 기관을 선택. 기술력 기반 업종은 기보, 일반 업종은 신보 경로가 일반적. 단, 신보·기보 중 하나만 최종 선택(복보증 불가).',
    feature: '신보·기보 동시 심사 후 선택 · 업력 1년+ · 최대 1억원',
    maxAmount: '1억원',
    condition: '연 4.0~6.5% (보증기관별 상이)',
    period: '7년 (거치 2년)',
    eligibility: {
      businessTypes: null,
      businessEntities: null,
      minYearsInBusiness: '1~3년',
      regions: null,
      creditScores: ['680~709점', '710~749점', '750점 이상'],
      annualRevenues: null,
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업', '비영리단체·공공기관',
      '업력 1년 미만',
      '신보·기보 중 하나만 선택 가능 (동시 이용 불가 — 복보증 금지)',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '부가가치세 과세표준증명원', '최근 3개월 매출 내역', '신용정보조회동의서'],
    applyUrl: 'https://365.ibkbox.net',  // IBK BOX — 원스탑플러스 신청
  },
  {
    id: 'ibk-growth',
    category: 'loan',
    bank: 'IBK기업은행',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: 'IBK 성장촉진 보증부대출',
    description: '성장 잠재력이 있는 소상공인 전용 고한도 상품. 신용점수 710점 이상·연매출 3천만원 이상·업력 1년 이상 필요. 매출성장 근거 서류(계약서·발주서 등) 제출 필수.',
    feature: '신용점수 710점+ · 연매출 3천만원+ · 업력 1년+ · 최대 1억원',
    maxAmount: '1억원 (법인) / 5,000만원 (개인)',
    condition: '연 3.8~5.5% (우대금리 적용)',
    period: '10년 (거치 3년)',
    eligibility: {
      businessTypes: null,
      businessEntities: null,
      minYearsInBusiness: '1~3년',
      regions: null,
      creditScores: ['710~749점', '750점 이상'],
      annualRevenues: ['3천만~1억원', '1억~3억원', '3억원 이상'],
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업', '비영리단체·공공기관',
      '업력 1년 미만', '신용점수 710점 미만',
      '기보(기술보증기금) 보증 잔액 보유 시 복보증 원칙적 불가',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '부가가치세 과세표준증명원', '최근 2개년 종합소득세 신고서', '매출 증가 근거 자료 (계약서·발주서 등)'],
    applyUrl: 'https://365.ibkbox.net',  // IBK BOX — 성장촉진 신청
  },
  {
    id: 'ibk-ecommerce',
    category: 'loan',
    bank: 'IBK기업은행',
    agency: '신용보증기금 + 네이버파이낸셜',
    agencyTag: '신보',
    name: 'IBK e커머스 소상공인 성공 보증부대출',
    description: '네이버 스마트스토어 6개월 이상 운영 중인 개인사업자 전용. 신용점수 기준 없음 — 스마트스토어 매출 데이터가 보증 심사 기준. 재무제표·세금계산서 없어도 신청 가능.',
    feature: '스마트스토어 전용 · 신용점수 기준 無 · 개인사업자 · 최대 1억원',
    maxAmount: '1억원 (신보 보증잔액 포함)',
    condition: '연 3.5~5.5%',
    period: '8년 (거치 3년)',
    eligibility: {
      businessTypes: null,          // 전업종 가능 — onlineSales 조건이 실질 필터
      businessEntities: ['개인사업자'],
      minYearsInBusiness: '6개월~1년',
      regions: null,
      creditScores: ['680점 미만', '680~709점', '710~749점', '750점 이상'],
      annualRevenues: null,
      onlineSales: ['네이버 스마트스토어 6개월 이상'],
      allowDelinquency: false,
    },
    exclusions: [
      '스마트스토어 미입점 또는 운영 6개월 미만',
      '법인사업자', '유흥·사행업종',
      '기보(기술보증기금) 보증 잔액 보유 시 복보증 원칙적 불가',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '네이버 스마트스토어 사업자 인증 화면', '스마트스토어 최근 6개월 매출 내역 (스토어 관리자 캡처)'],
    applyUrl: 'https://mybank.ibk.co.kr',  // IBK 인터넷뱅킹 — e커머스 비대면 신청
  },
  {
    id: 'sbiz-policy',
    category: 'policy',
    bank: '시중은행 (소진공 연계)',
    agency: '소상공인시장진흥공단',
    agencyTag: '소진공',
    name: '소진공 소상공인 성장촉진 융자',
    description: '정부 재원으로 직접 융자하는 저금리 정책자금. 창업 3년 이내 소상공인 우선. 별도 보증기관 없이 소진공이 직접 심사.',
    feature: '정책자금 직접 융자 · 창업 3년 이내 우선 · 연 3.4% 고정',
    maxAmount: '7,000만원',
    condition: '고정금리 연 3.4%',
    period: '5년 (거치 2년)',
    eligibility: {
      businessTypes: null,
      businessEntities: null,
      minYearsInBusiness: '6개월 미만',
      regions: null,
      creditScores: ['680점 미만', '680~709점', '710~749점', '750점 이상'],
      annualRevenues: ['3천만원 미만', '3천만~1억원', '1억~3억원'],
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업',
      '연매출 3억원 이상 (소상공인 매출 기준 초과)',
      '현재 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '부가가치세 과세표준증명원', '소상공인 확인서 (소진공 발급)', '사업계획서'],
    applyUrl: 'https://ols.sbiz.or.kr',  // 소진공 온라인 신청 시스템
  },
  {
    id: 'kodit-special',
    category: 'guarantee',
    bank: '시중은행',
    agency: '신용보증기금',
    agencyTag: '신보',
    name: '신보 소상공인 특별보증 (저신용)',
    description: '신용점수 680점 미만 소상공인 전용. 은행 창구에서 거절된 후에도 신청 가능. 보증비율 85~90%.',
    feature: '저신용 전용 · 은행 거절 후 신청 가능 · 최대 2천만원',
    maxAmount: '2,000만원',
    condition: '보증료 연 1.5~2.0%',
    period: '1년 (갱신 가능)',
    eligibility: {
      businessTypes: null,
      businessEntities: null,
      minYearsInBusiness: '6개월 미만',
      regions: null,
      creditScores: ['680점 미만'],
      annualRevenues: ['3천만원 미만', '3천만~1억원'],
      onlineSales: null,
      allowDelinquency: false,
    },
    exclusions: [
      '유흥·사행업종', '부동산임대업', '금융·보험업', '도박·복권업',
      '신용점수 680점 이상 (이지원 등 일반 보증 상품 이용 권장)',
      '기보(기술보증기금) 보증 잔액 보유 시 복보증 원칙적 불가',
      '90일 이상 연체 중인 경우',
    ],
    requiredDocs: ['사업자등록증', '신용정보조회동의서', '최근 6개월 매출 내역 (통장 사본)', '은행 거절 확인서 (있는 경우)'],
    applyUrl: 'https://www.kodit.or.kr',  // 신보 ON-Biz 디지털 플랫폼
  },
];

// ── 선택지 목록 ────────────────────────────────────────────────────────────

export const BUSINESS_TYPES: BusinessType[] = ['음식업', '소매업', '서비스업', '제조업', '온라인판매', '도매업', '기타'];
export const BUSINESS_ENTITIES: BusinessEntity[] = ['개인사업자', '법인'];
export const REGIONS: Region[] = ['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
export const ANNUAL_REVENUES: AnnualRevenue[] = ['3천만원 미만', '3천만~1억원', '1억~3억원', '3억원 이상'];
export const YEARS_OPTIONS: YearsInBusiness[] = ['6개월 미만', '6개월~1년', '1~3년', '3년 이상'];
export const CREDIT_SCORES: CreditScore[] = ['680점 미만', '680~709점', '710~749점', '750점 이상'];
export const DELINQUENCY_OPTIONS: HasDelinquency[] = ['없음', '있음'];
export const ONLINE_SALES_OPTIONS: OnlineSales[] = ['네이버 스마트스토어 6개월 이상', '기타 온라인몰', '온라인 판매 없음'];

// ── 각 질문별 참고 서류 ────────────────────────────────────────────────────

export const FIELD_DOCS: Record<string, { label: string; docs: string[] }> = {
  businessType: {
    label: '업종',
    docs: ['사업자등록증 (업태·종목 확인)'],
  },
  businessEntity: {
    label: '사업자 구분',
    docs: ['사업자등록증 (법인/개인 구분)'],
  },
  region: {
    label: '사업장 지역',
    docs: ['사업자등록증 (사업장 주소)'],
  },
  annualRevenue: {
    label: '연 매출 규모',
    docs: ['부가가치세 과세표준증명원', '종합소득세 신고서 (홈택스 발급)'],
  },
  yearsInBusiness: {
    label: '업력',
    docs: ['사업자등록증 (개업일자 확인)'],
  },
  creditScore: {
    label: '신용점수',
    docs: ['NICE 신용점수 조회 (www.credit.co.kr)', 'KCB 올크레딧 조회 (www.allcredit.co.kr)'],
  },
  hasDelinquency: {
    label: '현재 연체 여부',
    docs: ['금융거래확인서 (주거래 은행 발급)', '신용정보조회서'],
  },
  onlineSales: {
    label: '온라인 판매',
    docs: ['스마트스토어 관리자 화면 (입점일·매출 캡처)', '통신판매업 신고증'],
  },
};
