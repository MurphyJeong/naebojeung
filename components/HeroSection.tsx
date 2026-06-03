import Link from 'next/link';

const STATS = [
  { value: '20+', label: '연계 금융기관' },
  { value: '1분', label: '매칭 소요시간' },
  { value: '무료', label: '소상공인 비용' },
];

const FEATURES = [
  {
    icon: '📋',
    title: '정책 매칭',
    desc: '중기부·소진공·지자체 지원정책 중 내게 해당되는 것만',
    color: 'bg-green-50 border-green-100',
    iconBg: 'bg-green-100',
  },
  {
    icon: '🛡',
    title: '보증 매칭',
    desc: '기보·신보·16개 지역신보 보증상품 적격 판단',
    color: 'bg-blue-50 border-blue-100',
    iconBg: 'bg-blue-100',
  },
  {
    icon: '💰',
    title: '대출 비교',
    desc: '정책자금·시중은행 대출상품 조건 한눈에 비교',
    color: 'bg-purple-50 border-purple-100',
    iconBg: 'bg-purple-100',
  },
];

const AGENCIES = ['기보', '신보', '서울신보', '경기신보', '소진공', '중기부'];

const STEPS = [
  { num: '01', title: '조건 입력', desc: '업종·매출·업력·지역·신용등급' },
  { num: '02', title: 'AI 분석', desc: '적격 가능성 자동 계산' },
  { num: '03', title: '결과 확인', desc: 'Top 3 + 신청 절차 안내' },
];

export default function HeroSection() {
  return (
    <main>
      {/* ── Hero ──────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white overflow-hidden hero-pattern">
        {/* 장식용 원 */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-2xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28">
          <div className="max-w-2xl">
            {/* 배지 */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-blue-100 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              AI Founders 1기 · IBK 보증대출 전문가 제작
            </div>

            <h1 className="text-4xl sm:text-6xl font-black leading-[1.1] tracking-tight mb-6">
              내게 맞는<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                금융지원
              </span>을<br />
              1분 만에
            </h1>
            <p className="text-blue-100 text-lg sm:text-xl leading-relaxed mb-8 max-w-lg">
              기보·신보·지역신보·소진공·중기부까지 분산된 지원정보를
              <strong className="text-white"> 한 번에</strong> 매칭.
              은행 창구를 돌아다닐 필요 없어요.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <Link
                href="/match"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 font-bold text-base px-7 py-4 rounded-xl shadow-lg hover:bg-blue-50 active:scale-95 transition-all"
              >
                무료로 매칭받기
                <span className="text-blue-600">→</span>
              </Link>
              <span className="inline-flex items-center justify-center text-sm text-blue-300 px-4">
                회원가입 없음 · 완전 무료
              </span>
            </div>

            {/* 통계 */}
            <div className="flex gap-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-white">{s.value}</div>
                  <div className="text-xs text-blue-300 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 연계 기관 스트립 */}
        <div className="relative border-t border-white/10 bg-white/5">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4 overflow-x-auto">
            <span className="text-xs text-blue-300 font-semibold flex-shrink-0">연계 기관</span>
            <div className="flex gap-3">
              {AGENCIES.map((a) => (
                <span key={a} className="text-xs text-white/70 font-medium bg-white/10 px-3 py-1.5 rounded-full flex-shrink-0">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 핵심 기능 ──────────────────────────────────── */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
              한 번 입력으로 세 가지 한꺼번에
            </h2>
            <p className="text-gray-500">정책·보증·대출을 따로 알아볼 필요 없습니다</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className={`card-hover rounded-2xl border p-6 ${f.color}`}>
                <div className={`w-12 h-12 ${f.iconBg} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 이용 방법 ──────────────────────────────────── */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
              3단계로 끝납니다
            </h2>
            <p className="text-gray-500">복잡한 서류 조회 없이, 5가지 조건만 입력하세요</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {STEPS.map((s, i) => (
              <div key={s.num} className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:block absolute top-8 -right-3 text-gray-300 text-xl z-10">→</div>
                )}
                <div className="text-3xl font-black text-blue-100 mb-3">{s.num}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/match"
              className="inline-flex items-center gap-2 bg-blue-800 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-900 active:scale-95 transition-all shadow-md"
            >
              지금 바로 시작하기 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 신뢰 섹션 ──────────────────────────────────── */}
      <section className="bg-blue-900 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-blue-300 text-sm font-semibold mb-3 tracking-widest uppercase">Why 내보증</p>
          <h2 className="text-2xl sm:text-3xl font-black mb-4">
            보증대출을 설계한 사람이 만들었습니다
          </h2>
          <p className="text-blue-200 max-w-xl mx-auto text-base leading-relaxed">
            IBK기업은행 여신기획부에서 신용보증부대출 상품기획·운영을 직접 담당.
            기보·신보 실무 협업과 보증계수·보증료율 관리 경험.
            <strong className="text-white"> 설계자 관점의 정확한 정보</strong>가 차별점입니다.
          </p>
        </div>
      </section>

      {/* ── 푸터 ──────────────────────────────────────── */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <p className="font-bold text-slate-200 text-sm mb-1">내보증</p>
            <p>소상공인 금융 종합 매칭 플랫폼 · AI Founders 1기 · 정효균</p>
          </div>
          <p className="text-center sm:text-right">
            본 서비스는 정보 제공 목적이며,<br />
            실제 보증·대출 여부는 각 기관 심사 결과에 따릅니다.
          </p>
        </div>
      </footer>
    </main>
  );
}
