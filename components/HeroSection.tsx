import Link from 'next/link';

const PAIN_POINTS = [
  {
    icon: '😤',
    title: '은행 가면 "안 된다"는 말만',
    desc: '내 조건이 어떤 상품에 맞는지 알고 가야 시간을 아낄 수 있습니다',
  },
  {
    icon: '😵',
    title: '이지원? 온택트? 원스탑? 뭐가 뭔지',
    desc: 'IBK 신용보증부대출 5종의 가입요건·제외요건을 한눈에 비교합니다',
  },
  {
    icon: '📦',
    title: '서류 준비가 막막하다',
    desc: '각 질문마다 어떤 서류를 미리 챙겨야 하는지 바로 안내해드립니다',
  },
];

const STEPS = [
  {
    num: '1',
    title: '8가지 조건 입력',
    desc: '업종 · 사업자 구분 · 지역 · 연매출 · 업력 · 신용점수 · 연체여부 · 온라인판매',
    color: 'bg-blue-600',
  },
  {
    num: '2',
    title: '가입요건 자동 분석',
    desc: '각 상품의 가입요건·제외요건과 내 조건을 자동으로 대조합니다',
    color: 'bg-blue-700',
  },
  {
    num: '3',
    title: '가능 상품 + 서류 안내',
    desc: '신청 가능한 상품 목록과 준비 서류를 즉시 확인합니다',
    color: 'bg-blue-800',
  },
];

const PRODUCTS = [
  { name: '이지원', point: '680점+', period: '1년+', amount: '5천만원' },
  { name: '온택트', point: '710점+', period: '1년+', amount: '5천만원', badge: '비대면' },
  { name: '원스탑플러스', point: '680점+', period: '1년+', amount: '1억원', badge: '신보/기보 선택' },
  { name: '성장촉진', point: '710점+', period: '1년+', amount: '1억원' },
  { name: 'e커머스', point: '기준없음', period: '6개월+', amount: '1억원', badge: '스마트스토어 전용' },
];

export default function HeroSection() {
  return (
    <main className="overflow-hidden">

      {/* ── Hero ──────────────────────────────────────── */}
      <section className="bg-gray-950 text-white relative overflow-hidden">
        {/* 배경 그라디언트 */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-gray-950 to-gray-950 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full -translate-y-1/3 translate-x-1/3 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-5 pt-16 pb-20 sm:pt-24 sm:pb-28">
          {/* 배지 */}
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            IBK 신용보증부대출 5종 · 무료 · 1분 소요
          </div>

          {/* 헤드라인 */}
          <h1 className="text-4xl sm:text-6xl font-black leading-[1.1] tracking-tight text-white mb-6">
            내 조건에 맞는<br />
            <span className="text-blue-400">보증부대출</span>,<br />
            지금 바로 확인
          </h1>

          <p className="text-gray-300 text-lg sm:text-xl leading-[1.8] mb-10 max-w-xl">
            이지원 · 온택트 · 원스탑플러스 · 성장촉진 · e커머스<br />
            <strong className="text-white">5종의 가입요건·제외요건</strong>을 내 조건과 자동 대조.
            <br className="hidden sm:block" />
            은행 가기 전에 미리 확인하세요.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14">
            <Link
              href="/match"
              className="inline-flex items-center gap-2.5 bg-blue-500 hover:bg-blue-400 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-blue-900/40 active:scale-95 transition-all"
            >
              무료로 매칭받기
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
            <span className="text-sm text-gray-400">회원가입 없음 · 개인정보 저장 안 함</span>
          </div>

          {/* 상품 미리보기 칩 */}
          <div className="flex flex-wrap gap-2">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
                <span className="text-sm font-bold text-white">{p.name}</span>
                {p.badge && (
                  <span className="text-[10px] bg-blue-500/30 text-blue-300 border border-blue-500/20 px-1.5 py-0.5 rounded-full font-semibold">
                    {p.badge}
                  </span>
                )}
                <span className="text-xs text-gray-400">최대 {p.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 공감 섹션 ──────────────────────────────────── */}
      <section className="bg-white py-20 px-5 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-bold mb-3 tracking-widest uppercase">이런 분들에게</p>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              이런 어려움, 겪고 있지 않으신가요?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PAIN_POINTS.map((p) => (
              <div key={p.title} className="bg-gray-50 rounded-2xl border border-gray-200 p-6 hover:border-blue-200 hover:bg-blue-50/30 transition-colors">
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-snug">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 이용 방법 ──────────────────────────────────── */}
      <section className="bg-gray-50 py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-bold mb-3 tracking-widest uppercase">사용 방법</p>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              3단계면 충분합니다
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
            {STEPS.map((s, i) => (
              <div key={s.num} className="relative bg-white rounded-2xl border border-gray-200 p-7 shadow-sm">
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:flex absolute top-10 -right-3 z-10 w-6 h-6 bg-white border border-gray-200 rounded-full items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className={`w-9 h-9 ${s.color} rounded-xl flex items-center justify-center mb-5`}>
                  <span className="text-white text-sm font-black">{s.num}</span>
                </div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/match"
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-md shadow-blue-200"
            >
              지금 바로 시작하기 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 상품 소개 ──────────────────────────────────── */}
      <section className="bg-white py-20 px-5 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-bold mb-3 tracking-widest uppercase">매칭 대상 상품</p>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              IBK 신용보증부대출 5종
            </h2>
            <p className="text-gray-500 mt-3">각 상품의 핵심 조건을 비교해보세요</p>
          </div>

          <div className="overflow-x-auto -mx-5 px-5">
            <div className="flex gap-4 min-w-max sm:min-w-0 sm:grid sm:grid-cols-5 pb-2 sm:pb-0">
              {[
                { name: '이지원', score: '680점+', years: '1년+', entity: '개인·법인', method: '영업점', amount: '5,000만원', color: 'border-t-blue-500' },
                { name: '온택트', score: '710점+', years: '1년+', entity: '개인만', method: '비대면', amount: '5,000만원', color: 'border-t-cyan-500', highlight: true },
                { name: '원스탑플러스', score: '680점+', years: '1년+', entity: '개인·법인', method: '영업점', amount: '1억원', color: 'border-t-violet-500' },
                { name: '성장촉진', score: '710점+', years: '1년+', entity: '개인·법인', method: '영업점', amount: '1억원', color: 'border-t-green-500' },
                { name: 'e커머스', score: '기준없음', years: '6개월+', entity: '개인만', method: '비대면', amount: '1억원', color: 'border-t-orange-500' },
              ].map((p) => (
                <div key={p.name} className={`w-44 sm:w-auto bg-gray-50 rounded-xl border-t-4 ${p.color} border border-gray-200 p-4 flex flex-col gap-2`}>
                  <p className="font-black text-gray-900 text-sm leading-tight">{p.name}</p>
                  <div className="flex flex-col gap-1.5 mt-1">
                    {[
                      { label: '신용점수', val: p.score },
                      { label: '업력', val: p.years },
                      { label: '사업자', val: p.entity },
                      { label: '신청방법', val: p.method },
                    ].map((r) => (
                      <div key={r.label} className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">{r.label}</span>
                        <span className="text-xs font-semibold text-gray-800">{r.val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-500">최대 한도</p>
                    <p className="text-sm font-black text-blue-700">{p.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 최종 CTA ──────────────────────────────────── */}
      <section className="bg-blue-700 py-16 px-5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            지금 바로 확인해보세요
          </h2>
          <p className="text-blue-200 text-base mb-8">
            회원가입 없이 · 1분 이내 · 완전 무료
          </p>
          <Link
            href="/match"
            className="inline-flex items-center gap-2.5 bg-white text-blue-700 font-black text-base px-9 py-4 rounded-xl hover:bg-blue-50 active:scale-95 transition-all shadow-lg"
          >
            내 조건으로 매칭 시작하기 →
          </Link>
        </div>
      </section>

      {/* ── 푸터 ──────────────────────────────────────── */}
      <footer className="bg-gray-950 text-gray-500 py-10 px-5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="font-bold text-gray-200 text-sm mb-1">내보증</p>
            <p>소상공인 신용보증부대출 매칭 서비스</p>
          </div>
          <p className="text-center sm:text-right text-gray-600 leading-relaxed">
            본 서비스는 정보 제공 목적이며,<br />
            실제 보증·대출 여부는 각 기관 심사 결과에 따릅니다.
          </p>
        </div>
      </footer>
    </main>
  );
}
