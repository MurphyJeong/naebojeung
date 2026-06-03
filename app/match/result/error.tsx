'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function ResultError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[ResultPage] error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl border border-red-100 shadow-sm px-8 py-10">
          <p className="text-4xl mb-4">⚠️</p>
          <h1 className="text-xl font-bold text-gray-900 mb-2">매칭 결과를 불러오지 못했어요</h1>
          <p className="text-sm text-gray-500 mb-6">
            일시적인 오류가 발생했습니다.<br />
            잠시 후 다시 시도해주세요.
          </p>

          {/* 에러 상세 (개발 환경에서만 노출) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="bg-red-50 border border-red-100 rounded-lg px-4 py-3 mb-6 text-left">
              <p className="text-xs font-semibold text-red-600 mb-1">개발 모드 에러 메시지</p>
              <p className="text-xs text-red-500 font-mono break-all">{error.message}</p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={reset}
              className="w-full py-3 rounded-xl bg-blue-800 text-white text-sm font-semibold hover:bg-blue-900 transition-colors"
            >
              다시 시도하기
            </button>
            <Link
              href="/match"
              className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              ← 조건 다시 입력하기
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
