import type { MatchProduct } from '@/data/mockData';

const RANK_STYLE = [
  { border: 'border-t-amber-400',  badge: 'bg-amber-50 text-amber-700 border-amber-200',  label: '1순위' },
  { border: 'border-t-slate-400',  badge: 'bg-slate-50 text-slate-600 border-slate-200',  label: '2순위' },
  { border: 'border-t-orange-300', badge: 'bg-orange-50 text-orange-600 border-orange-200', label: '3순위' },
];

const CATEGORY_STYLE = {
  loan:      { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200',    label: '보증부대출' },
  policy:    { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', label: '정책자금' },
  guarantee: { bg: 'bg-violet-50',  text: 'text-violet-700',  border: 'border-violet-200',  label: '보증상품' },
};

const AGENCY_COLOR: Record<string, string> = {
  신보:   'bg-blue-50 text-blue-700 border-blue-200',
  기보:   'bg-indigo-50 text-indigo-700 border-indigo-200',
  소진공: 'bg-orange-50 text-orange-700 border-orange-200',
  중기부: 'bg-red-50 text-red-700 border-red-200',
  지역신보:'bg-teal-50 text-teal-700 border-teal-200',
  지자체: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  원스탑: 'bg-purple-50 text-purple-700 border-purple-200',
};

export default function ResultCard({ product, rank }: { product: MatchProduct; rank: number }) {
  const r = RANK_STYLE[rank - 1] ?? RANK_STYLE[2];
  const cat = CATEGORY_STYLE[product.category];
  const agencyColor = AGENCY_COLOR[product.agencyTag] ?? 'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <article className={`bg-white rounded-2xl border-t-4 ${r.border} border border-gray-100 shadow-sm overflow-hidden card-hover`}>

      {/* 헤더 */}
      <div className="px-6 pt-5 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${r.badge}`}>
              {r.label}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${agencyColor}`}>
              {product.agencyTag}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}>
              {cat.label}
            </span>
          </div>
          <span className="text-xs text-gray-500 pt-0.5 flex-shrink-0">{product.agency}</span>
        </div>

        <h3 className="font-black text-gray-900 text-lg leading-tight mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      {/* 핵심 조건 */}
      <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-b border-gray-100 bg-gray-50/50">
        {[
          { label: '최대 한도', value: product.maxAmount, highlight: false },
          { label: '금리·보증료', value: product.condition, highlight: true },
          { label: '기간', value: product.period, highlight: false },
        ].map((item) => (
          <div key={item.label} className="py-4 px-3 text-center">
            <div className="text-xs text-gray-500 mb-1">{item.label}</div>
            <div className={`font-bold text-sm leading-tight ${item.highlight ? 'text-blue-700' : 'text-gray-800'}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* 제외 요건 */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-500 mb-2">제외 요건 (해당 시 신청 불가)</p>
        <ul className="flex flex-col gap-1">
          {product.exclusions.map((ex) => (
            <li key={ex} className="flex items-start gap-1.5 text-xs text-gray-600">
              <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
              {ex}
            </li>
          ))}
        </ul>
      </div>

      {/* 필요 서류 */}
      <div className="px-6 pt-4 pb-5">
        <p className="text-xs font-semibold text-gray-500 mb-2.5">필요 서류</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {product.requiredDocs.map((doc) => (
            <span key={doc} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg">
              {doc}
            </span>
          ))}
        </div>

        {/* 신청 버튼 */}
        <a
          href={product.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-blue-800 hover:bg-blue-700 text-white text-sm font-bold py-3.5 rounded-xl active:scale-95 transition-all shadow-sm"
        >
          신청 페이지 바로가기
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </article>
  );
}
