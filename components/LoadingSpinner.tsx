import React from 'react';

const LoadingSpinner: React.FC = () => {
    const messages = [
        "AI가 최적의 교육 솔루션을 분석하고 있습니다...",
        "성공적인 조직 개발을 위한 맞춤 제안서를 생성 중입니다...",
        "잠시만 기다려주세요, 최고의 결과를 위해 노력하고 있습니다..."
    ];
    
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = messages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % messages.length;
                return messages[nextIndex];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-12">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-[#2E86AB]"></div>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 font-semibold transition-opacity duration-500">{message}</p>
        </div>
    );
};

export default LoadingSpinner;