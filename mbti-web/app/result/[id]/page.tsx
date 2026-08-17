import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { ResultActions } from '@/components/ResultActions';
import { MBTI_TYPES, MBTI_CODES, type MBTICode } from '@/lib/mbti-types';
import { getResult } from '@/lib/store';

/**
 * 결과 페이지.
 *
 * id가 'local'이면 저장에 실패했을 때의 임시 경로다 — ?code= 쿼리로 넘어온
 * 유형을 그대로 보여준다(공유 링크로는 쓸 수 없지만 결과 확인은 가능하다).
 * 그 외에는 저장된 결과를 id로 조회한다.
 */
export default async function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ code?: string }>;
}) {
  const { id } = await params;

  let mbtiCode: MBTICode | undefined;
  let sharePath: string | undefined;

  if (id === 'local') {
    const { code } = await searchParams;
    if (isValidCode(code)) mbtiCode = code;
  } else {
    const result = await getResult(id);
    if (result) {
      mbtiCode = result.mbtiCode;
      sharePath = `/result/${id}`;
    }
  }

  if (!mbtiCode) notFound();

  const type = MBTI_TYPES[mbtiCode];

  return (
    <PageShell>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col items-center gap-3 text-center">
          <span
            className="flex h-20 w-20 items-center justify-center rounded-full text-lg font-extrabold text-white"
            style={{ backgroundColor: type.themeColor }}
          >
            {type.code}
          </span>
          <div>
            <p className="text-xs font-semibold text-ink-dim">당신의 MBTI 유형은</p>
            <h1 className="text-2xl font-extrabold text-ink">{type.nickname}</h1>
          </div>
          <p className="text-sm leading-relaxed text-ink-dim">{type.description}</p>
        </header>

        <div className="flex flex-col gap-2">
          <DetailSection title="강점" items={type.strengths} defaultOpen />
          <DetailSection title="약점" items={type.weaknesses} />
          <DetailSection title="추천 직업" items={type.recommendedJobs} />
        </div>

        <ResultActions type={type} sharePath={sharePath ?? '/'} />

        {!sharePath && (
          <p className="text-center text-xs text-ink-dim">
            결과 저장에 문제가 있어 이 링크는 다른 사람과 공유할 수 없어요. 다시 테스트하면 공유 가능한 링크가
            만들어져요.
          </p>
        )}
      </div>
    </PageShell>
  );
}

function DetailSection({ title, items, defaultOpen }: { title: string; items: string[]; defaultOpen?: boolean }) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-2xl bg-card px-4 py-3 ring-1 ring-border open:pb-4 [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-sm font-bold text-ink">
        {title}
        <span className="text-ink-dim transition group-open:rotate-180">⌄</span>
      </summary>
      <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-ink-dim">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-accent">·</span>
            {item}
          </li>
        ))}
      </ul>
    </details>
  );
}

function isValidCode(value: string | undefined): value is MBTICode {
  return !!value && (MBTI_CODES as string[]).includes(value);
}
