/**
 * 16개 MBTI 유형의 콘텐츠 데이터.
 * 순수 데이터 모듈이며 React/Next.js에 의존하지 않는다.
 */

export type MBTICode =
  | 'ISTJ'
  | 'ISFJ'
  | 'INFJ'
  | 'INTJ'
  | 'ISTP'
  | 'ISFP'
  | 'INFP'
  | 'INTP'
  | 'ESTP'
  | 'ESFP'
  | 'ENFP'
  | 'ENTP'
  | 'ESTJ'
  | 'ESFJ'
  | 'ENFJ'
  | 'ENTJ';

export interface MBTIType {
  code: MBTICode;
  nickname: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommendedJobs: string[];
  /** 결과 카드 배경에 쓰이는 테마 컬러 (기질군별로 묶음: NT 보라 / NF 초록 / SJ 파랑 / SP 주황) */
  themeColor: string;
}

export const MBTI_TYPES: Record<MBTICode, MBTIType> = {
  INTJ: {
    code: 'INTJ',
    nickname: '용의주도한 전략가',
    description:
      '멀리 내다보고 계획을 세우는 사람입니다. 복잡한 문제 안에서 구조와 패턴을 빠르게 파악하고, 남들이 당연하게 여기는 것에도 "더 나은 방법은 없을까"를 묻습니다.',
    strengths: ['장기적인 비전을 그리는 능력', '독립적이고 논리적인 사고', '높은 기준과 추진력'],
    weaknesses: ['감정 표현에 서툴러 오해를 사기도 함', '완벽주의로 스스로를 몰아붙임', '타인의 감정적 호소에 둔감할 수 있음'],
    recommendedJobs: ['전략 기획자', '데이터 사이언티스트', '건축가', '연구원'],
    themeColor: '#6C5CE7',
  },
  INTP: {
    code: 'INTP',
    nickname: '논리적인 사색가',
    description:
      '끝없는 호기심으로 세상의 원리를 파고드는 사람입니다. 지식 자체를 좋아하고, 논리적으로 앞뒤가 맞지 않는 것을 견디지 못합니다.',
    strengths: ['뛰어난 분석력과 논리력', '창의적인 문제 해결', '독립적인 사고'],
    weaknesses: ['생각이 많아 결정이 늦어짐', '루틴한 일에 쉽게 지루해함', '감정 교류보다 개념을 우선시함'],
    recommendedJobs: ['소프트웨어 엔지니어', '연구원', '철학자', '데이터 분석가'],
    themeColor: '#7C6CF0',
  },
  ENTJ: {
    code: 'ENTJ',
    nickname: '대담한 통솔자',
    description:
      '목표를 정하면 주저 없이 밀고 나가는 타고난 리더입니다. 비효율을 참지 못하고, 팀과 조직을 더 나은 방향으로 이끄는 데서 에너지를 얻습니다.',
    strengths: ['강한 추진력과 결단력', '전체를 보는 시야', '사람을 조직하는 리더십'],
    weaknesses: ['타인의 감정을 놓치기 쉬움', '독선적으로 비칠 수 있음', '느린 진행을 답답해함'],
    recommendedJobs: ['경영자/창업가', '경영 컨설턴트', '변호사', '프로젝트 매니저'],
    themeColor: '#5B4BD6',
  },
  ENTP: {
    code: 'ENTP',
    nickname: '뜨거운 논쟁을 즐기는 변론가',
    description:
      '새로운 아이디어와 가능성에 눈이 반짝이는 사람입니다. 토론을 즐기고, 기존의 방식에 "왜 꼭 그래야 하는가"를 묻는 걸 두려워하지 않습니다.',
    strengths: ['빠른 발상 전환과 창의력', '뛰어난 언변과 설득력', '변화에 대한 적응력'],
    weaknesses: ['시작한 일을 끝까지 마무리하기 어려움', '논쟁을 위한 논쟁으로 흐를 수 있음', '세부 실행보다 아이디어에 치중'],
    recommendedJobs: ['스타트업 창업가', '마케터', '변호사', '기획자'],
    themeColor: '#8B7CF6',
  },

  INFJ: {
    code: 'INFJ',
    nickname: '선의의 옹호자',
    description:
      '깊은 통찰력으로 사람과 세상을 이해하려 하는 사람입니다. 조용하지만 확고한 신념을 가지고, 자신이 믿는 가치를 위해 꾸준히 노력합니다.',
    strengths: ['깊은 공감 능력과 통찰력', '확고한 신념과 이상', '타인을 돕고자 하는 헌신'],
    weaknesses: ['완벽주의로 쉽게 지침', '자신을 잘 드러내지 않음', '비판에 예민하게 반응'],
    recommendedJobs: ['상담사/심리학자', '작가', '사회복지사', '인사(HR) 담당자'],
    themeColor: '#2FAE7E',
  },
  INFP: {
    code: 'INFP',
    nickname: '열정적인 중재자',
    description:
      '자신만의 가치관을 소중히 여기는 이상주의자입니다. 겉으로는 조용해 보여도 내면에는 뜨거운 신념과 풍부한 상상력이 자리하고 있습니다.',
    strengths: ['풍부한 상상력과 창의성', '진심 어린 공감', '자신의 가치에 대한 확고함'],
    weaknesses: ['현실적인 실행에 약함', '비판을 지나치게 개인적으로 받아들임', '갈등 상황을 회피하려는 경향'],
    recommendedJobs: ['작가/콘텐츠 크리에이터', '심리상담사', '디자이너', '사회운동가'],
    themeColor: '#3FBF8F',
  },
  ENFJ: {
    code: 'ENFJ',
    nickname: '정의로운 사회운동가',
    description:
      '타인의 성장을 돕는 데서 보람을 느끼는 사람입니다. 뛰어난 공감 능력으로 사람들을 하나로 모으고, 함께 더 나은 방향으로 나아가도록 이끕니다.',
    strengths: ['뛰어난 공감 능력과 소통력', '사람을 이끄는 카리스마', '타인의 성장을 돕는 헌신'],
    weaknesses: ['타인의 평가에 예민함', '자신의 필요를 뒤로 미룸', '갈등 상황에서 스트레스를 크게 받음'],
    recommendedJobs: ['교사/교육자', 'HR/조직개발', '상담사', '비영리단체 활동가'],
    themeColor: '#26A377',
  },
  ENFP: {
    code: 'ENFP',
    nickname: '재기발랄한 활동가',
    description:
      '넘치는 에너지와 상상력으로 주변을 즐겁게 만드는 사람입니다. 새로운 사람과 아이디어에 열려 있고, 가능성을 발견하는 데 탁월합니다.',
    strengths: ['뛰어난 공감 능력과 친화력', '풍부한 창의력과 열정', '새로운 가능성을 포착하는 감각'],
    weaknesses: ['반복적인 일에 쉽게 지루해함', '계획을 끝까지 실행하기 어려움', '여러 일을 벌여놓고 마무리가 약함'],
    recommendedJobs: ['마케터/브랜드 기획자', '콘텐츠 크리에이터', '이벤트 기획자', '상담사'],
    themeColor: '#34C495',
  },

  ISTJ: {
    code: 'ISTJ',
    nickname: '청렴결백한 논리주의자',
    description:
      '약속과 원칙을 중요하게 여기는 믿음직한 사람입니다. 맡은 일은 끝까지 책임지고, 검증된 방식으로 꾸준히 성과를 만들어냅니다.',
    strengths: ['강한 책임감과 신뢰성', '체계적이고 꼼꼼한 일처리', '현실적인 판단력'],
    weaknesses: ['변화에 적응하는 속도가 느림', '융통성이 부족해 보일 수 있음', '감정 표현에 인색함'],
    recommendedJobs: ['회계사/재무 담당자', '공무원', '프로젝트 관리자', '품질관리 전문가'],
    themeColor: '#3B7DD8',
  },
  ISFJ: {
    code: 'ISFJ',
    nickname: '용감한 수호자',
    description:
      '주변 사람을 조용히 챙기는 따뜻한 사람입니다. 겉으로 드러내지 않아도 세심하게 배려하고, 맡은 역할에 성실하게 최선을 다합니다.',
    strengths: ['세심한 배려와 헌신', '높은 책임감', '안정적이고 꾸준한 실행력'],
    weaknesses: ['자신의 필요를 뒤로 미룸', '거절을 어려워함', '변화보다 익숙함을 선호'],
    recommendedJobs: ['간호사/의료 종사자', '초등교사', '사회복지사', '행정 담당자'],
    themeColor: '#4A8CE0',
  },
  ESTJ: {
    code: 'ESTJ',
    nickname: '엄격한 관리자',
    description:
      '규칙과 체계 속에서 조직을 효율적으로 이끄는 사람입니다. 현실적인 목표를 세우고, 그것을 실행에 옮기는 데 강한 추진력을 발휘합니다.',
    strengths: ['뛰어난 조직력과 실행력', '명확한 기준과 책임감', '현실적인 문제 해결력'],
    weaknesses: ['융통성이 부족할 수 있음', '타인의 감정보다 원칙을 우선시', '변화를 받아들이는 데 시간이 걸림'],
    recommendedJobs: ['경영관리자', '군인/경찰', '금융 관리자', '운영 책임자'],
    themeColor: '#2E6FC4',
  },
  ESFJ: {
    code: 'ESFJ',
    nickname: '사교적인 외교관',
    description:
      '사람들 사이의 조화를 만드는 데 탁월한 사람입니다. 주변을 세심하게 살피고, 모두가 편안함을 느끼도록 배려합니다.',
    strengths: ['뛰어난 대인관계 능력', '협력과 배려', '책임감 있는 실행력'],
    weaknesses: ['타인의 시선을 지나치게 의식함', '갈등을 회피하려는 경향', '비판에 쉽게 상처받음'],
    recommendedJobs: ['이벤트/홍보 담당자', '간호사', '교사', '고객 서비스 매니저'],
    themeColor: '#4F97E8',
  },

  ISTP: {
    code: 'ISTP',
    nickname: '만능 재주꾼',
    description:
      '손으로 직접 해보며 배우는 실용주의자입니다. 문제가 생기면 침착하게 원인을 파악하고, 효율적인 해결책을 찾아냅니다.',
    strengths: ['뛰어난 문제 해결 능력', '침착하고 실용적인 태도', '높은 손재주와 응용력'],
    weaknesses: ['감정 교류에 무심할 수 있음', '장기 계획보다 즉흥성을 선호', '반복적인 일을 지루해함'],
    recommendedJobs: ['엔지니어', '정비/기술직', '파일럿', '응급구조사'],
    themeColor: '#E0A429',
  },
  ISFP: {
    code: 'ISFP',
    nickname: '호기심 많은 예술가',
    description:
      '자신만의 감성으로 세상을 조용히 느끼는 사람입니다. 화려하게 드러내지 않아도 섬세한 미적 감각과 따뜻한 마음을 가지고 있습니다.',
    strengths: ['섬세한 감수성과 미적 감각', '유연하고 개방적인 태도', '진솔한 공감 능력'],
    weaknesses: ['갈등 상황을 피하려는 경향', '장기 계획 세우기를 어려워함', '자기주장이 약할 수 있음'],
    recommendedJobs: ['디자이너', '사진작가', '수의사', '물리치료사'],
    themeColor: '#E8AF3D',
  },
  ESTP: {
    code: 'ESTP',
    nickname: '모험을 즐기는 사업가',
    description:
      '지금 이 순간에 집중하는 행동파입니다. 위험을 두려워하지 않고, 상황에 빠르게 반응하며 현장에서 진가를 발휘합니다.',
    strengths: ['빠른 상황 판단력', '높은 실행력과 추진력', '뛰어난 사교성'],
    weaknesses: ['장기 계획보다 즉흥성을 선호', '위험을 과소평가할 수 있음', '세부 사항을 놓치기 쉬움'],
    recommendedJobs: ['영업/세일즈', '스포츠 트레이너', '창업가', '이벤트 기획자'],
    themeColor: '#D89620',
  },
  ESFP: {
    code: 'ESFP',
    nickname: '자유로운 영혼의 연예인',
    description:
      '주변에 즐거움과 활기를 불어넣는 사람입니다. 지금 이 순간을 마음껏 즐기고, 사람들과 함께 있을 때 가장 큰 에너지를 얻습니다.',
    strengths: ['뛰어난 친화력과 사교성', '긍정적이고 밝은 에너지', '순발력 있는 현장 대응력'],
    weaknesses: ['장기 계획 세우기를 어려워함', '비판에 예민하게 반응', '충동적으로 결정할 수 있음'],
    recommendedJobs: ['연예/방송 관련직', '이벤트 MC', '여행 가이드', '판매/서비스직'],
    themeColor: '#F0B93F',
  },
};

export const MBTI_CODES: MBTICode[] = Object.keys(MBTI_TYPES) as MBTICode[];
