'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-15 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-800 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-black">내</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-black text-gray-900 tracking-tight">내보증</span>
            <span className="hidden sm:block text-[10px] text-gray-400 font-medium">소상공인 금융 종합 매칭</span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-green-600 font-semibold bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            무료 서비스
          </span>
          <Link
            href="/match"
            className="text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
          >
            매칭 시작
          </Link>
        </div>
      </div>
    </header>
  );
}
