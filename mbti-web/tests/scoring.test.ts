/**
 * scoring.ts 로직 테스트.
 * 실행: node --experimental-strip-types --test tests/scoring.test.ts
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tallyScores, resolveType, scoreAnswers } from '../lib/scoring.ts';
import type { Trait } from '../lib/questions.ts';
import { QUESTIONS } from '../lib/questions.ts';
import { MBTI_TYPES, MBTI_CODES } from '../lib/mbti-types.ts';

test('질문은 축당 3문항씩 총 12개다', () => {
  assert.equal(QUESTIONS.length, 12);
  const counts: Record<string, number> = {};
  for (const q of QUESTIONS) counts[q.dimension] = (counts[q.dimension] ?? 0) + 1;
  assert.deepEqual(counts, { EI: 3, SN: 3, TF: 3, JP: 3 });
});

test('모든 문항의 두 선택지는 서로 다른 축의 반대 성향을 가진다', () => {
  const pairs: Record<string, [string, string]> = {
    EI: ['E', 'I'],
    SN: ['S', 'N'],
    TF: ['T', 'F'],
    JP: ['J', 'P'],
  };
  for (const q of QUESTIONS) {
    const [a, b] = pairs[q.dimension];
    assert.equal(q.optionA.trait, a, `${q.id} optionA`);
    assert.equal(q.optionB.trait, b, `${q.id} optionB`);
  }
});

test('전부 E/S/T/J를 고르면 ESTJ가 된다', () => {
  const answers: Trait[] = ['E', 'E', 'E', 'S', 'S', 'S', 'T', 'T', 'T', 'J', 'J', 'J'];
  assert.equal(scoreAnswers(answers).code, 'ESTJ');
});

test('전부 I/N/F/P를 고르면 INFP가 된다', () => {
  const answers: Trait[] = ['I', 'I', 'I', 'N', 'N', 'N', 'F', 'F', 'F', 'P', 'P', 'P'];
  assert.equal(scoreAnswers(answers).code, 'INFP');
});

test('축 점수는 선택한 방향으로 정확히 누적된다', () => {
  const detail = tallyScores(['E', 'E', 'I']); // EI 하나만 채움: E+1 E+1 I-1 = +1
  assert.equal(detail.EI, 1);
  assert.equal(detail.SN, 0);
});

test('동점(0점)일 때도 항상 16유형 중 하나로 결정된다', () => {
  const detail = { EI: 0, SN: 0, TF: 0, JP: 0 };
  const code = resolveType(detail);
  assert.ok(MBTI_CODES.includes(code), `${code}는 유효한 16유형이 아님`);
});

test('16개 유형 모두 콘텐츠 필드가 채워져 있다', () => {
  assert.equal(MBTI_CODES.length, 16);
  for (const code of MBTI_CODES) {
    const type = MBTI_TYPES[code];
    assert.equal(type.code, code);
    assert.ok(type.nickname.length > 0, `${code} nickname 없음`);
    assert.ok(type.description.length > 0, `${code} description 없음`);
    assert.ok(type.strengths.length >= 3, `${code} strengths 부족`);
    assert.ok(type.weaknesses.length >= 3, `${code} weaknesses 부족`);
    assert.ok(type.recommendedJobs.length >= 3, `${code} recommendedJobs 부족`);
    assert.match(type.themeColor, /^#[0-9A-Fa-f]{6}$/, `${code} themeColor 형식 오류`);
  }
});

test('scoreAnswers는 12개 응답 전체를 반영한다 (부분 응답으로 조기 결정되지 않음)', () => {
  // 앞 9문항은 ESTJ 방향, 마지막 JP 3문항만 P로 바꾸면 ESTP가 되어야 한다
  const answers: Trait[] = ['E', 'E', 'E', 'S', 'S', 'S', 'T', 'T', 'T', 'P', 'P', 'P'];
  assert.equal(scoreAnswers(answers).code, 'ESTP');
});
