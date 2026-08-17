import { PageShell } from '@/components/PageShell';
import { MBTI_TYPES, type MBTICode } from '@/lib/mbti-types';
import { getStats } from '@/lib/store';

/** 통계 페이지. 유형별 분포를 순위순 막대 목록으로 보여준다. */
export default async function StatsPage({
  searchParams,
}: {
  searchParams: Promise<{ highlight?: string }>;
}) {
  const { counts, total } = await getStats();
  const { highlight } = await searchParams;

  const ranked = (Object.entries(counts) as [MBTICode, number][]).sort((a, b) => b[1] - a[1]);

  return (
    <PageShell>
      <div className="flex flex-col gap-6">
        <header className="text-center">
          <h1 className="text-2xl font-extrabold text-ink">유형 분포 통계</h1>
          <p className="mt-1 text-sm text-ink-dim">
            {total > 0 ? (
              <>
                지금까지 <span className="font-bold text-ink">{total.toLocaleString()}명</span>이 참여했어요
              </>
            ) : (
              '아직 테스트한 사람이 없어요'
            )}
          </p>
        </header>

        {total === 0 ? (
          <p className="rounded-2xl bg-card p-6 text-center text-sm text-ink-dim ring-1 ring-border">
            첫 번째로 테스트를 완료하면 여기에 통계가 나타나요.
          </p>
        ) : (
          <ol className="flex flex-col gap-2">
            {ranked.map(([code, count], index) => {
              const percent = total === 0 ? 0 : Math.round((count / total) * 1000) / 10;
              const isHighlighted = code === highlight;
              const type = MBTI_TYPES[code];

              return (
                <li
                  key={code}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ring-1 ${
                    isHighlighted ? 'bg-accent-soft ring-accent' : 'bg-card ring-border'
                  }`}
                >
                  <span className="w-5 shrink-0 text-center text-xs font-bold text-ink-dim tabular-nums">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-bold text-ink">
                        {code}
                        <span className="ml-1.5 font-normal text-ink-dim">{type.nickname}</span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-ink-dim">{percent}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-accent-soft">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${percent}%`, backgroundColor: type.themeColor }}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </PageShell>
  );
}
