import Header from '@/components/Header';
import MatchForm from '@/components/MatchForm';

export const metadata = {
  title: '조건 입력 | 내보증',
};

export default function MatchPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16">
          {/* 상단 안내 */}
          <div className="mb-10 text-center">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              무료 매칭 · 1분 소요
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              내 상황을 알려주세요
            </h1>
            <p className="text-gray-500 text-sm sm:text-base">
              5가지 조건을 선택하면 AI가 적격 가능성이 높은<br className="hidden sm:block" />
              지원정책·보증상품을 Top 3로 추천해드립니다.
            </p>
          </div>

          {/* 진행 단계 표시 */}
          <div className="flex items-center justify-center gap-2 mb-10 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px] font-bold">1</span>
              <span className="font-medium text-blue-800">조건 입력</span>
            </span>
            <span className="text-gray-300">──────</span>
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-[10px] font-bold">2</span>
              매칭 결과
            </span>
          </div>

          {/* 폼 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <MatchForm />
          </div>
        </div>
      </main>
    </>
  );
}
