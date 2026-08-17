/** 질문 진행률 표시줄. current/total을 백분율 바 + 텍스트로 함께 보여준다. */
export function ProgressBar({ current, total }: { current: number; total: number }) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="sticky top-0 z-10 -mx-5 bg-bg/95 px-5 pb-4 pt-1 backdrop-blur">
      <div className="mb-1.5 flex items-baseline justify-between text-xs font-semibold text-ink-dim">
        <span>진행률</span>
        <span className="tabular-nums">
          {current} / {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-accent-soft">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
