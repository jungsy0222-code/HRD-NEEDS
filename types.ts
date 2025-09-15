
export interface Question {
  id: string;
  type: 'text' | 'textarea' | 'radio' | 'select';
  label: string;
  options?: string[];
  placeholder?: string;
}

export interface SurveyStepData {
  step: number;
  title: string;
  description: string;
  questions: Question[];
}

export interface Answers {
  [questionId: string]: string;
}
