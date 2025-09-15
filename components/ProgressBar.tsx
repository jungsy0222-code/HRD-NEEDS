import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-[#2E86AB] dark:text-[#5ab1d3]">
          Step {current} / {total}
        </span>
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
          {Math.round(percentage)}%
        </span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
        <div
          className="bg-gradient-to-r from-[#2E86AB] to-[#5ab1d3] h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;