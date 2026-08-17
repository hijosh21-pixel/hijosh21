'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProgressBar } from '@/components/ProgressBar';
import { QUESTIONS, type Trait } from '@/lib/questions';
import { scoreAnswers } from '@/lib/scoring';

/**
 * 질문 화면.
 *
 * 진행 상태는 컴포넌트 state에만 두고 어디에도 저장하지 않는다 — PRD의
 * "새로고침 시 처음부터 재시작" 요구사항을 그대로 따른 것이다.
 */
export default function TestPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Trait[]>([]);
  const [selected, setSelected] = useState<Trait | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const currentIndex = answers.length;
  const question = QUESTIONS[currentIndex];
  const isLast = currentIndex === QUESTIONS.length - 1;

  async function handleSelect(trait: Trait) {
    if (selected || submitting) return; // 전환 애니메이션 도중 중복 클릭 방지
    setSelected(trait);

    const nextAnswers = [...answers, trait];

    // 선택 하이라이트를 잠깐 보여준 뒤 다음 질문으로 넘어간다 (다음 버튼 불필요)
    await wait(260);

    if (nextAnswers.length < QUESTIONS.length) {
      setAnswers(nextAnswers);
      setSelected(null);
      return;
    }

    setSubmitting(true);
    try {
      const { code } = scoreAnswers(nextAnswers);
      const response = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mbtiCode: code }),
      });

      if (!response.ok) throw new Error('결과 저장에 실패했습니다.');

      const result = await response.json();
      router.push(`/result/${result.id}`);
    } catch {
      // 저장에 실패해도 결과 자체는 계산 가능하므로, id 없이 임시 결과 화면으로 보낸다.
      router.push(`/result/local?code=${scoreAnswers(nextAnswers).code}`);
    }
  }

  if (submitting) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-20 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent-soft border-t-accent" />
        <p className="text-sm text-ink-dim">결과를 계산하고 있어요…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />

      <div className="flex flex-1 flex-col justify-center gap-8 py-10">
        <h1 className="text-balance text-center text-2xl font-bold leading-snug text-ink">{question.text}</h1>

        <div className="flex flex-col gap-3">
          <OptionButton
            text={question.optionA.text}
            active={selected === question.optionA.trait}
            disabled={selected !== null}
            onClick={() => handleSelect(question.optionA.trait)}
          />
          <OptionButton
            text={question.optionB.text}
            active={selected === question.optionB.trait}
            disabled={selected !== null}
            onClick={() => handleSelect(question.optionB.trait)}
          />
        </div>

        {isLast && <p className="text-center text-xs text-ink-dim">마지막 질문이에요!</p>}
      </div>
    </div>
  );
}

function OptionButton({
  text,
  active,
  disabled,
  onClick,
}: {
  text: string;
  active: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-h-14 rounded-2xl border-2 px-5 py-4 text-left text-sm font-semibold leading-relaxed transition ${
        active
          ? 'border-accent bg-accent text-accent-ink'
          : 'border-border bg-card text-ink hover:border-accent hover:bg-accent-soft'
      } disabled:cursor-default`}
    >
      {text}
    </button>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
