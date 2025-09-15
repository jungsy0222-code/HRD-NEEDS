
import { SurveyStepData } from './types';

export const surveySteps: SurveyStepData[] = [
  {
    step: 1,
    title: '조직 현황 진단',
    description: '회사의 현재 상황과 비즈니스 목표에 대해 알려주세요.',
    questions: [
      {
        id: 'company_goals',
        type: 'textarea',
        label: '회사의 올해 가장 중요한 비즈니스 목표는 무엇인가요?',
        placeholder: '예: 신시장 개척, 매출 20% 성장, 고객 만족도 향상 등',
      },
      {
        id: 'team_challenges',
        type: 'textarea',
        label: '목표 달성 과정에서 구성원들이 겪고 있는 가장 큰 어려움은 무엇인가요?',
        placeholder: '예: 급변하는 기술 트렌드 적응, 부서 간 협업의 어려움, 실무 역량 부족 등',
      },
    ],
  },
  {
    step: 2,
    title: '교육 목표 설정',
    description: '이번 교육을 통해 달성하고자 하는 구체적인 목표를 설정합니다.',
    questions: [
      {
        id: 'training_goals',
        type: 'textarea',
        label: '교육을 통해 구성원들이 어떤 지식, 스킬, 또는 태도를 갖추길 바라나요?',
        placeholder: '예: 데이터 분석 기반의 의사결정 능력 향상, 효과적인 피드백 스킬 습득, 긍정적이고 도전적인 마인드셋 함양 등',
      },
      {
        id: 'behavior_change',
        type: 'textarea',
        label: '교육 후, 구성원들의 행동이 어떻게 변화하기를 기대하시나요?',
        placeholder: '예: 회의 시 데이터를 근거로 의견을 제시한다, 동료에게 정기적으로 건설적인 피드백을 제공한다 등',
      },
    ],
  },
  {
    step: 3,
    title: '참가자 특성 분석',
    description: '교육에 참여할 대상 그룹의 특성을 파악합니다.',
    questions: [
      {
        id: 'participant_role',
        type: 'text',
        label: '교육 대상의 주된 직무나 직급은 무엇인가요?',
        placeholder: '예: 5년차 미만 실무자, 신임 팀장, 마케팅팀 등',
      },
      {
        id: 'participant_count',
        type: 'select',
        label: '예상 교육 인원은 몇 명인가요?',
        options: ['10명 미만', '10-30명', '31-50명', '51-100명', '100명 이상'],
      },
      {
        id: 'participant_motivation',
        type: 'radio',
        label: '교육 참여에 대한 대상자들의 전반적인 동기 부여 수준은 어느 정도라고 생각하시나요?',
        options: ['매우 높음', '높은 편', '보통', '낮은 편', '매우 낮음'],
      },
    ],
  },
  {
    step: 4,
    title: '교육 환경 및 실행 요소',
    description: '교육 실행에 필요한 환경과 제약 조건에 대해 알려주세요.',
    questions: [
      {
        id: 'training_format',
        type: 'select',
        label: '선호하는 교육 형태는 무엇인가요?',
        options: ['오프라인', '온라인 라이브', '이러닝(VOD)', '블렌디드(혼합형)'],
      },
      {
        id: 'training_duration',
        type: 'text',
        label: '희망하는 총 교육 시간 또는 기간은 어느 정도인가요?',
        placeholder: '예: 1일(8시간), 2주(주 2회, 총 16시간) 등',
      },
      {
        id: 'training_budget',
        type: 'text',
        label: '고려하고 있는 예산 범위가 있다면 알려주세요. (선택 사항)',
        placeholder: '예: 총 500만원, 1인당 30만원 등',
      },
    ],
  },
];
