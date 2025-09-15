import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import SurveyStep from './components/SurveyStep';
import ProgressBar from './components/ProgressBar';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { surveySteps } from './constants';
import { Answers } from './types';
import { generateProposal } from './services/geminiService';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme') as Theme;
      if (storedTheme) return storedTheme;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const totalSteps = surveySteps.length;

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleAnswerChange = useCallback((questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const proposal = await generateProposal(answers);
      setResult(proposal);
    } catch (e) {
      setError('진단 결과 생성에 실패했습니다. 잠시 후 다시 시도해주세요.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsStarted(false);
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
    setError(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (result) {
      return <ResultDisplay result={result} onReset={handleReset} />;
    }
    if(error) {
       return (
        <div className="text-center text-red-500 dark:text-red-400 bg-red-100 dark:bg-red-900/20 p-8 rounded-lg">
          <p className="text-xl font-bold mb-4">오류 발생</p>
          <p>{error}</p>
          <button
            onClick={handleReset}
            className="mt-6 bg-[#2E86AB] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#256a8a] transition-colors"
          >
            처음으로 돌아가기
          </button>
        </div>
      );
    }
    if (!isStarted) {
      return <WelcomeScreen onStart={handleStart} />;
    }
    return (
      <div className="w-full">
        <ProgressBar current={currentStep + 1} total={totalSteps} />
        <SurveyStep
          stepData={surveySteps[currentStep]}
          answers={answers}
          onAnswerChange={handleAnswerChange}
        />
        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-400 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            이전
          </button>
          {currentStep < totalSteps - 1 ? (
            <button
              onClick={handleNext}
              className="bg-[#2E86AB] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#256a8a] transition-colors"
            >
              다음
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-[#F18F01] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#d97f01] transition-colors"
            >
              진단 결과 보기
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 sm:p-10 transition-all duration-300">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 dark:text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} HRD Needs Diagnosis System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;