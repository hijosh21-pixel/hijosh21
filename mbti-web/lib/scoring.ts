/**
 * 채점 로직 (순수 함수).
 * 12개 응답(trait 배열)을 받아 4개 축 점수를 누적하고 최종 MBTI 코드를 계산한다.
 * React/Next.js/DOM에 의존하지 않으며, node --test로 직접 검증할 수 있다.
 */

import type { Trait } from './questions';
import type { MBTICode } from './mbti-types';

export interface ScoreDetail {
  EI: number; // 양수일수록 E, 음수일수록 I
  SN: number; // 양수일수록 S, 음수일수록 N
  TF: number; // 양수일수록 T, 음수일수록 F
  JP: number; // 양수일수록 J, 음수일수록 P
}

const AXIS_BY_TRAIT: Record<Trait, keyof ScoreDetail> = {
  E: 'EI',
  I: 'EI',
  S: 'SN',
  N: 'SN',
  T: 'TF',
  F: 'TF',
  J: 'JP',
  P: 'JP',
};

// 각 trait가 해당 축 점수에 더하는 방향 (+1 또는 -1)
const SIGN_BY_TRAIT: Record<Trait, 1 | -1> = {
  E: 1,
  I: -1,
  S: 1,
  N: -1,
  T: 1,
  F: -1,
  J: 1,
  P: -1,
};

/** 응답(trait) 배열로부터 4개 축의 누적 점수를 계산한다. */
export function tallyScores(answers: Trait[]): ScoreDetail {
  const detail: ScoreDetail = { EI: 0, SN: 0, TF: 0, JP: 0 };

  for (const trait of answers) {
    const axis = AXIS_BY_TRAIT[trait];
    detail[axis] += SIGN_BY_TRAIT[trait];
  }

  return detail;
}

/** 축 점수가 0일 때(동점) 어느 쪽으로 기울지 결정하는 기본값. 통계적으로 더 흔한 유형 쪽을 택한다. */
const TIE_BREAK: Record<keyof ScoreDetail, Trait> = {
  EI: 'I',
  SN: 'N',
  TF: 'F',
  JP: 'P',
};

/** 점수 하나를 해당 축의 문자로 변환한다. 0(동점)은 TIE_BREAK 기본값을 따른다. */
function resolveAxis(axis: keyof ScoreDetail, score: number): Trait {
  if (score > 0) return axis === 'EI' ? 'E' : axis === 'SN' ? 'S' : axis === 'TF' ? 'T' : 'J';
  if (score < 0) return axis === 'EI' ? 'I' : axis === 'SN' ? 'N' : axis === 'TF' ? 'F' : 'P';
  return TIE_BREAK[axis];
}

/** 4개 축 점수로부터 16유형 중 하나의 코드를 만든다. */
export function resolveType(detail: ScoreDetail): MBTICode {
  const code =
    resolveAxis('EI', detail.EI) +
    resolveAxis('SN', detail.SN) +
    resolveAxis('TF', detail.TF) +
    resolveAxis('JP', detail.JP);

  return code as MBTICode;
}

/** 12개 응답으로부터 최종 유형과 축별 점수를 한 번에 계산한다. */
export function scoreAnswers(answers: Trait[]): { code: MBTICode; detail: ScoreDetail } {
  const detail = tallyScores(answers);
  return { code: resolveType(detail), detail };
}
