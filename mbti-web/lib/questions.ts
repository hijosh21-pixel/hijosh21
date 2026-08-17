/**
 * 12문항 데이터. E-I / S-N / T-F / J-P 각 축당 3문항씩 구성한다.
 * 순수 데이터 모듈이며 React/Next.js에 의존하지 않는다.
 */

export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';
export type Trait = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface QuestionOption {
  text: string;
  trait: Trait;
}

export interface Question {
  id: string;
  dimension: Dimension;
  text: string;
  optionA: QuestionOption;
  optionB: QuestionOption;
}

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    dimension: 'EI',
    text: '새로운 모임에 가면 나는',
    optionA: { text: '여러 사람과 자연스럽게 어울린다', trait: 'E' },
    optionB: { text: '몇몇 사람과 깊은 대화를 나눈다', trait: 'I' },
  },
  {
    id: 'q2',
    dimension: 'EI',
    text: '주말을 보내는 방법으로 더 끌리는 것은',
    optionA: { text: '친구들과 왁자지껄 놀러 나가기', trait: 'E' },
    optionB: { text: '집에서 혼자 조용히 쉬기', trait: 'I' },
  },
  {
    id: 'q3',
    dimension: 'EI',
    text: '나는 에너지를 얻는 순간은',
    optionA: { text: '사람들과 함께 어울릴 때', trait: 'E' },
    optionB: { text: '혼자만의 시간을 가질 때', trait: 'I' },
  },
  {
    id: 'q4',
    dimension: 'SN',
    text: '새로운 것을 배울 때 나는',
    optionA: { text: '구체적인 사례와 절차부터 확인한다', trait: 'S' },
    optionB: { text: '전체적인 개념과 가능성부터 그려본다', trait: 'N' },
  },
  {
    id: 'q5',
    dimension: 'SN',
    text: '대화할 때 더 흥미로운 주제는',
    optionA: { text: '실제로 있었던 일, 경험담', trait: 'S' },
    optionB: { text: '아이디어, 가능성, 미래에 대한 이야기', trait: 'N' },
  },
  {
    id: 'q6',
    dimension: 'SN',
    text: '문제를 해결할 때 나는',
    optionA: { text: '검증된 방법을 그대로 따른다', trait: 'S' },
    optionB: { text: '새로운 방식을 시도해본다', trait: 'N' },
  },
  {
    id: 'q7',
    dimension: 'TF',
    text: '결정을 내릴 때 더 중요한 기준은',
    optionA: { text: '논리와 원칙', trait: 'T' },
    optionB: { text: '사람들의 감정과 관계', trait: 'F' },
  },
  {
    id: 'q8',
    dimension: 'TF',
    text: '친구가 고민을 털어놓으면 나는',
    optionA: { text: '해결책을 먼저 제시한다', trait: 'T' },
    optionB: { text: '먼저 공감하고 위로한다', trait: 'F' },
  },
  {
    id: 'q9',
    dimension: 'TF',
    text: '갈등 상황에서 나는',
    optionA: { text: '사실관계를 명확히 따진다', trait: 'T' },
    optionB: { text: '분위기와 감정을 먼저 살핀다', trait: 'F' },
  },
  {
    id: 'q10',
    dimension: 'JP',
    text: '여행을 갈 때 나는',
    optionA: { text: '일정을 미리 촘촘히 계획한다', trait: 'J' },
    optionB: { text: '그때그때 즉흥적으로 정한다', trait: 'P' },
  },
  {
    id: 'q11',
    dimension: 'JP',
    text: '마감이 있는 일을 할 때 나는',
    optionA: { text: '미리미리 끝내놔야 마음이 편하다', trait: 'J' },
    optionB: { text: '마감 직전에 몰아서 해도 괜찮다', trait: 'P' },
  },
  {
    id: 'q12',
    dimension: 'JP',
    text: '내 책상이나 방 상태는',
    optionA: { text: '정리정돈이 잘 되어 있는 편이다', trait: 'J' },
    optionB: { text: '다소 어수선해도 신경 쓰지 않는다', trait: 'P' },
  },
];
