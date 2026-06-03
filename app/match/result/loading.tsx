import Header from '@/components/Header';

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
      <div className="flex items-center gap-2 px-6 pt-5 pb-4 border-b border-gray-50">
        <div className="w-6 h-6 rounded-full bg-gray-200" />
        <div className="w-12 h-5 rounded-full bg-gray-200" />
        <div className="w-10 h-5 rounded-full bg-gray-200" />
        <div className="ml-auto w-24 h-4 rounded bg-gray-100" />
      </div>
      <div className="px-6 py-4">
        <div className="w-3/4 h-5 rounded bg-gray-200 mb-3" />
        <div className="w-full h-4 rounded bg-gray-100 mb-1.5" />
        <div className="w-5/6 h-4 rounded bg-gray-100" />
      </div>
      <div className="grid grid-cols-3 gap-px bg-gray-100 mx-6 mb-4 rounded-xl overflow-hidden">
        {[0, 1, 2].map((i) => (
          <div key={i} className="bg-gray-50 py-3 px-2 flex flex-col items-center gap-1.5">
            <div className="w-10 h-3 rounded bg-gray-200" />
            <div className="w-14 h-4 rounded bg-gray-200" />
          </div>
        ))}
      </div>
      <div className="px-6 mb-5">
        <div className="w-16 h-3 rounded bg-gray-200 mb-2" />
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => <div key={i} className="w-20 h-6 rounded-full bg-gray-100" />)}
        </div>
      </div>
      <div className="px-6 pb-5">
        <div className="w-full h-11 rounded-xl bg-gray-200" />
      </div>
    </div>
  );
}

export default function ResultLoading() {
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

          {/* 분석 중 메시지 */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              AI가 맞춤 금융지원을 분석하고 있어요
            </div>
            <p className="text-sm text-gray-400">보증기관·정책·지원금 데이터와 비교 중...</p>
          </div>

          {/* 스켈레톤 카드 3장 */}
          <div className="flex flex-col gap-5">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </main>
    </>
  );
}
