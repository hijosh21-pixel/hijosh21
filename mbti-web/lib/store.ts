/**
 * 결과 저장소 (서버 전용).
 *
 * PRD는 PostgreSQL/Redis를 제안하지만, 로컬 1인 개발 환경에서는 계정 생성 없이
 * 바로 쓸 수 있는 로컬 JSON 파일로 대체했다. 동시 다중 사용자 트래픽을 받는
 * 실제 배포에는 적합하지 않으므로(파일 쓰기 경합, Vercel 서버리스 환경의
 * 휘발성 파일시스템), 프로덕션 배포 시에는 실제 DB로 교체가 필요하다.
 *
 * 이 모듈만 파일시스템에 접근한다 — 다른 곳에서 직접 fs를 쓰지 않는다.
 */

import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { MBTICode } from './mbti-types';
import { MBTI_CODES } from './mbti-types';

export interface TestResult {
  id: string;
  mbtiCode: MBTICode;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_PATH = path.join(DATA_DIR, 'results.json');

async function readAll(): Promise<TestResult[]> {
  try {
    const raw = await readFile(DATA_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    console.warn('[store] 결과 파일을 읽는 데 실패했습니다:', error);
    return [];
  }
}

async function writeAll(results: TestResult[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_PATH, JSON.stringify(results, null, 2), 'utf-8');
}

/** 새 테스트 결과를 저장하고 생성된 레코드를 반환한다. */
export async function addResult(mbtiCode: MBTICode): Promise<TestResult> {
  const result: TestResult = {
    id: randomUUID(),
    mbtiCode,
    createdAt: new Date().toISOString(),
  };

  const results = await readAll();
  results.push(result);
  await writeAll(results);

  return result;
}

/** id로 결과 하나를 조회한다. 없으면 null. */
export async function getResult(id: string): Promise<TestResult | null> {
  const results = await readAll();
  return results.find((r) => r.id === id) ?? null;
}

/** 유형별 누적 집계와 전체 응답 수를 반환한다. */
export async function getStats(): Promise<{ counts: Record<MBTICode, number>; total: number }> {
  const results = await readAll();
  const counts = Object.fromEntries(MBTI_CODES.map((code) => [code, 0])) as Record<MBTICode, number>;

  for (const result of results) {
    if (result.mbtiCode in counts) counts[result.mbtiCode] += 1;
  }

  return { counts, total: results.length };
}
