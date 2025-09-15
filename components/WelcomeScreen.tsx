import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center p-4">
      <h2 className="text-3xl font-extrabold text-[#2E86AB] dark:text-[#5ab1d3] mb-4">
        우리 조직에 꼭 맞는 교육을 찾고 계신가요?
      </h2>
      <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
        몇 가지 간단한 질문에 답변하고, AI가 분석한 맞춤 교육 솔루션을 받아보세요.
        성공적인 조직 개발의 첫 걸음을 HRD 니즈 진단 시스템과 함께 시작하세요.
      </p>
      <button
        onClick={onStart}
        className="bg-[#F18F01] text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-[#d97f01] transition-transform transform hover:scale-105 shadow-lg"
      >
        진단 시작하기
      </button>
    </div>
  );
};

export default WelcomeScreen;