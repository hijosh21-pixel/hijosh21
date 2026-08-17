'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { MBTIType } from '@/lib/mbti-types';

const CARD_WIDTH = 640;
const CARD_HEIGHT = 640;

/**
 * 결과 카드 이미지 저장 + 공유 버튼.
 *
 * 카드는 Canvas 2D로 직접 그린다. 처음에는 html-to-image로 DOM을 캡처했지만,
 * 이 환경(헤드리스/자동화 브라우저)에서 내부 폰트 임베딩 단계가 응답 없이
 * 멈추는 문제가 있어 제거했다 — 외부 라이브러리 없이 카드를 직접 그리면
 * 그런 실패 지점 자체가 없다.
 */
export function ResultActions({ type, sharePath }: { type: MBTIType; sharePath: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    drawCard(canvasRef.current, type);
  }, [type]);

  function handleSaveImage() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        setStatus('이미지 저장에 실패했어요. 다시 시도해주세요.');
        window.setTimeout(() => setStatus(null), 2500);
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `mbti-${type.code}.png`;
      link.click();
      URL.revokeObjectURL(url);

      setStatus('이미지가 저장됐어요!');
      window.setTimeout(() => setStatus(null), 2000);
    }, 'image/png');
  }

  async function handleShare() {
    const shareUrl = new URL(sharePath, window.location.origin).toString();
    const shareData = {
      title: '나의 MBTI 찾기',
      text: `나의 MBTI는 ${type.code} · ${type.nickname}! 너의 MBTI도 확인해봐`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // 사용자가 공유를 취소한 경우 — 별도 처리 없음
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus('링크가 복사됐어요!');
    } catch {
      setStatus('링크 복사에 실패했어요.');
    } finally {
      window.setTimeout(() => setStatus(null), 2000);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <canvas
        ref={canvasRef}
        width={CARD_WIDTH}
        height={CARD_HEIGHT}
        aria-label={`${type.code} ${type.nickname} 결과 카드`}
        className="w-full rounded-3xl"
      />

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleSaveImage}
          className="rounded-xl border-2 border-border bg-card px-4 py-3 text-sm font-bold text-ink transition hover:border-accent"
        >
          이미지로 저장
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="rounded-xl bg-accent px-4 py-3 text-sm font-bold text-accent-ink transition hover:brightness-105"
        >
          공유하기
        </button>
      </div>

      {status && <p className="text-center text-xs text-ink-dim">{status}</p>}

      <div className="mt-2 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:justify-center">
        <Link
          href={`/stats?highlight=${type.code}`}
          className="rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-ink-dim underline underline-offset-2 hover:text-accent"
        >
          통계 보기
        </Link>
        <Link
          href="/test"
          className="rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-ink-dim underline underline-offset-2 hover:text-accent"
        >
          다시 테스트하기
        </Link>
      </div>
    </div>
  );
}

/** 카드 배경(테마 컬러) 위에 유형 코드/닉네임을 그린다. */
function drawCard(canvas: HTMLCanvasElement | null, type: MBTIType) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;

  ctx.fillStyle = type.themeColor;
  ctx.fillRect(0, 0, width, height);

  // 은은한 대각선 하이라이트로 밋밋함을 덜어낸다
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, 'rgba(255,255,255,0.14)');
  gradient.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.fillText('나의 MBTI', width / 2, height / 2 - 90);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 96px system-ui, sans-serif';
  ctx.fillText(type.code, width / 2, height / 2 + 10);

  ctx.font = '700 32px system-ui, sans-serif';
  ctx.fillText(type.nickname, width / 2, height / 2 + 70);
}
