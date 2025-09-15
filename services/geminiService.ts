
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Answers } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const formatAnswersForPrompt = (answers: Answers): string => {
  let formatted = '';
  formatted += `[조직 현황 진단]\n`;
  formatted += `- 회사의 올해 가장 중요한 비즈니스 목표: ${answers.company_goals || '미입력'}\n`;
  formatted += `- 목표 달성을 위한 구성원들의 어려움: ${answers.team_challenges || '미입력'}\n\n`;

  formatted += `[교육 목표 설정]\n`;
  formatted += `- 교육을 통해 얻고자 하는 지식/스킬/태도: ${answers.training_goals || '미입력'}\n`;
  formatted += `- 교육 후 기대하는 행동 변화: ${answers.behavior_change || '미입력'}\n\n`;

  formatted += `[참가자 특성 분석]\n`;
  formatted += `- 교육 대상 직무/직급: ${answers.participant_role || '미입력'}\n`;
  formatted += `- 예상 교육 인원: ${answers.participant_count || '미입력'}\n`;
  formatted += `- 참여 동기 부여 수준: ${answers.participant_motivation || '미입력'}\n\n`;

  formatted += `[교육 환경 및 실행 요소]\n`;
  formatted += `- 선호 교육 형태: ${answers.training_format || '미입력'}\n`;
  formatted += `- 희망 교육 기간: ${answers.training_duration || '미입력'}\n`;
  formatted += `- 예산 범위: ${answers.training_budget || '미입력'}\n`;
  
  return formatted;
};

export const generateProposal = async (answers: Answers): Promise<string> => {
  const formattedAnswers = formatAnswersForPrompt(answers);

  const prompt = `
    당신은 최고의 기업 교육(HRD) 컨설턴트입니다. 아래에 주어진 고객사의 교육 니즈 진단 설문 결과를 바탕으로, ADDIE 모델에 따라 체계적이고 전문적인 교육 과정 제안서 초안을 작성해주세요. 결과는 마크다운 형식으로, 각 ADDIE 단계별로 명확하게 구분하여 제시해주세요.

    **[고객사 교육 니즈 진단 결과]**
    ${formattedAnswers}

    **[제안서 작성 가이드라인]**
    1.  **제목:** 진단 결과에 가장 적합하고 매력적인 교육 과정명을 제시합니다.
    2.  **분석 (Analysis):** 설문 결과를 요약하고, 핵심 교육 필요점을 1~2문장으로 명확하게 정의합니다.
    3.  **설계 (Design):**
        *   **교육 목표:** 교육 후 학습자들이 '무엇을 알게 되고, 할 수 있게 되는지' 구체적인 행동 동사로 2~3가지 제시합니다. (예: ~을 설명할 수 있다, ~을 활용하여 ~을 만들 수 있다.)
        *   **교육 대상:** 설문 결과를 바탕으로 교육 대상을 명시합니다.
        *   **교육 방법:** 가장 효과적일 교육 방법을 제안합니다. (예: 강의, 실습, 토론, 롤플레잉 등)
    4.  **개발 (Development):**
        *   **커리큘럼:** 제안하는 교육 내용을 모듈 또는 차시별로 구성하여 상세한 커리큘럼 초안을 제시합니다. 각 모듈별 주요 학습 내용을 포함해야 합니다.
        *   **교육 자료:** 필요할 교육 자료나 도구를 간략하게 언급합니다. (예: 강의안, 실습 가이드, 온라인 협업 툴 등)
    5.  **실행 (Implementation):**
        *   **교육 형태:** 고객이 선호하는 형태를 바탕으로 구체적인 실행 방안을 제안합니다.
        *   **교육 시간:** 고객의 희망 시간을 바탕으로 효과적인 시간 배분을 제안합니다. (예: 총 16시간, 2일 과정)
    6.  **평가 (Evaluation):**
        *   **평가 계획:** 교육 효과를 측정하기 위한 4단계 평가 계획(커크패트릭 모델: 반응-학습-행동-결과)을 간략하게 제안합니다.

    **[출력 형식]**
    결과는 반드시 한국어 마크다운으로 작성해주세요. 친근하면서도 전문적인 어조를 사용해주세요.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating proposal from Gemini:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};
