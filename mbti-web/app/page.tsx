import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { getStats } from '@/lib/store';

const FEATURES = [
  { title: '12개 질문, 3분 완성', body: '로그인 없이 바로 시작해서 짧은 시간 안에 끝낼 수 있어요.' },
  { title: '꽤 자세한 결과', body: '유형 특징부터 강점, 약점, 추천 직업까지 한 번에 확인해요.' },
  { title: '결과 저장·공유', body: '이미지로 저장하거나 링크로 친구에게 바로 공유할 수 있어요.' },
];

/** 랜딩 페이지. 총 참여 인원을 서버에서 직접 집계해 미리보기로 보여준다. */
export default async function HomePage() {
  const { total } = await getStats();

  return (
    <PageShell>
      <section className="flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center">
        <p className="rounded-full bg-accent-soft px-4 py-1 text-xs font-semibold text-accent">
          12개 질문으로 알아보는 나의 MBTI
        </p>
        <h1 className="text-balance text-4xl font-extrabold leading-tight text-ink">
          나는 어떤 사람일까?
          <br />
          지금 바로 확인해보세요
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-ink-dim">
          질문에 답하기만 하면 16가지 유형 중 나에게 꼭 맞는 결과를 알려드려요.
        </p>
        <Link
          href="/test"
          className="mt-2 rounded-2xl bg-accent px-8 py-4 text-base font-bold text-accent-ink shadow-lg shadow-accent-soft transition hover:brightness-105 active:scale-[0.98]"
        >
          테스트 시작하기
        </Link>
        {total > 0 && (
          <p className="text-xs text-ink-dim">
            지금까지 <span className="font-bold text-ink">{total.toLocaleString()}명</span>이 테스트에 참여했어요
          </p>
        )}
      </section>

      <section className="grid gap-3 border-t border-border pt-8 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border">
            <h2 className="text-sm font-bold text-ink">{feature.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-dim">{feature.body}</p>
          </div>
        ))}
      </section>

      <p className="mt-8 text-center text-xs text-ink-dim">
        <Link href="/stats" className="underline underline-offset-2 hover:text-accent">
          지금까지의 유형 분포 통계 보기
        </Link>
      </p>
    </PageShell>
  );
}
