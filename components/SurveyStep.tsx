import React from 'react';
import type { SurveyStepData, Answers } from '../types';
import { Question } from '../types';

interface SurveyStepProps {
  stepData: SurveyStepData;
  answers: Answers;
  onAnswerChange: (questionId: string, value: string) => void;
}

const renderQuestion = (question: Question, value: string, onChange: (id: string, val: string) => void) => {
  const commonInputClasses = "w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#2E86AB] focus:border-transparent transition-shadow shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 dark:placeholder:text-slate-400";
  
  switch (question.type) {
    case 'text':
      return (
        <input
          type="text"
          id={question.id}
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          placeholder={question.placeholder}
          className={commonInputClasses}
        />
      );
    case 'textarea':
      return (
        <textarea
          id={question.id}
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          placeholder={question.placeholder}
          rows={4}
          className={commonInputClasses}
        />
      );
    case 'select':
      return (
        <select
          id={question.id}
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          className={`${commonInputClasses} bg-white dark:bg-slate-700`}
        >
          <option value="">선택해주세요</option>
          {question.options?.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    case 'radio':
      return (
        <div className="flex flex-wrap gap-3">
          {question.options?.map((option) => (
            <label key={option} className="flex items-center space-x-2 bg-slate-100 p-3 rounded-lg cursor-pointer hover:bg-slate-200 transition-colors dark:bg-slate-700 dark:hover:bg-slate-600">
              <input
                type="radio"
                name={question.id}
                value={option}
                checked={value === option}
                onChange={(e) => onChange(question.id, e.target.value)}
                className="form-radio h-4 w-4 text-[#2E86AB] focus:ring-[#2E86AB] dark:bg-slate-600 border-slate-400"
              />
              <span className="dark:text-slate-200">{option}</span>
            </label>
          ))}
        </div>
      );
    default:
      return null;
  }
};


const SurveyStep: React.FC<SurveyStepProps> = ({ stepData, answers, onAnswerChange }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#2E86AB] dark:text-[#5ab1d3] mb-2">{stepData.title}</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8">{stepData.description}</p>
      <div className="space-y-6">
        {stepData.questions.map((question) => (
          <div key={question.id}>
            <label htmlFor={question.id} className="block text-md font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {question.label}
            </label>
            {renderQuestion(question, answers[question.id] || '', onAnswerChange)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurveyStep;