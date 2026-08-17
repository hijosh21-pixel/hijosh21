import { NextRequest, NextResponse } from 'next/server';
import { addResult, getStats } from '@/lib/store';
import { MBTI_CODES } from '@/lib/mbti-types';

/** 유형별 통계 집계를 반환한다. 통계 페이지에서 사용한다. */
export async function GET() {
  const stats = await getStats();
  return NextResponse.json(stats);
}

/** 테스트 완료 시 결과를 저장하고 공유 가능한 id를 반환한다. */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const mbtiCode = body?.mbtiCode;

  if (typeof mbtiCode !== 'string' || !MBTI_CODES.includes(mbtiCode as (typeof MBTI_CODES)[number])) {
    return NextResponse.json({ error: '유효하지 않은 MBTI 코드입니다.' }, { status: 400 });
  }

  const result = await addResult(mbtiCode as (typeof MBTI_CODES)[number]);
  return NextResponse.json(result, { status: 201 });
}
