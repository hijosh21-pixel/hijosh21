import type { ReactNode } from 'react';
import Link from 'next/link';

/** 모든 페이지 공통 폭 제한 + 로고 헤더. 360px~PC까지 중앙 정렬 레이아웃을 담당한다. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-xl items-center px-5 py-4">
          <Link href="/" className="text-sm font-bold tracking-tight text-ink">
            나의 MBTI 찾기
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 py-8">{children}</main>
    </div>
  );
}
