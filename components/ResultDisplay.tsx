import React, { useRef, useState } from 'react';

// These will be available on the window object from the CDN scripts
declare const jspdf: any;
declare const html2canvas: any;


interface ResultDisplayProps {
  result: string;
  onReset: () => void;
}

// Simple markdown to HTML converter
const MarkdownViewer: React.FC<{ content: string }> = ({ content }) => {
    // Basic Markdown to HTML conversion
    const htmlContent = content
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*)\*/g, '<em>$1</em>')
        .replace(/^- (.*$)/gim, '<li>$1</li>')
        .replace(/\n/g, '<br />');

    // This regex is a bit simplistic and might incorrectly wrap adjacent lists.
    // For a real-world app, a proper markdown library would be better.
    const finalHtml = htmlContent.replace(/(<li.*<\/li>)/gs, '<ul>$1</ul>');

    return (
        <div
            className="prose prose-slate max-w-none dark:prose-invert 
                       prose-headings:text-[#2E86AB] dark:prose-headings:text-[#5ab1d3]
                       prose-h1:text-2xl prose-h1:font-extrabold 
                       prose-h2:text-xl prose-h2:font-bold
                       prose-h3:text-lg prose-h3:font-semibold"
            dangerouslySetInnerHTML={{ __html: finalHtml }}
        />
    );
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const resultContentRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSavePdf = async () => {
    const content = resultContentRef.current;
    if (!content || isSaving) {
      return;
    }

    setIsSaving(true);
    try {
      const { jsPDF } = jspdf;
      const canvas = await html2canvas(content, {
        scale: 2, // Higher resolution for better quality
        useCORS: true,
        backgroundColor: null, // Capture with element's background color
      });

      const contentWidth = canvas.width;
      const contentHeight = canvas.height;

      const pdf = new jsPDF('p', 'mm', 'a4');
      const A4_WIDTH = pdf.internal.pageSize.getWidth();
      const A4_HEIGHT = pdf.internal.pageSize.getHeight();
      const MARGIN = 15;

      const pdfImageWidth = A4_WIDTH - MARGIN * 2;
      const pdfImageHeight = (contentHeight * pdfImageWidth) / contentWidth;

      let heightLeft = pdfImageHeight;
      let position = 0;

      pdf.addImage(canvas, 'PNG', MARGIN, MARGIN, pdfImageWidth, pdfImageHeight);
      heightLeft -= (A4_HEIGHT - MARGIN);

      while (heightLeft > 0) {
        position -= (A4_HEIGHT - MARGIN * 2);
        pdf.addPage();
        pdf.addImage(canvas, 'PNG', MARGIN, position, pdfImageWidth, pdfImageHeight);
        heightLeft -= (A4_HEIGHT - MARGIN);
      }
      
      pdf.save('HRD_진단_결과.pdf');
    } catch (error) {
      console.error('PDF 저장 중 오류 발생:', error);
      alert('PDF를 저장하는 데 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <div className="animate-fade-in p-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-[#2E86AB] dark:text-[#5ab1d3]">
          AI 기반 교육 니즈 진단 결과
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          귀사의 성공을 위한 맞춤형 교육 솔루션 제안서입니다.
        </p>
      </div>

      <div ref={resultContentRef}>
        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
          <MarkdownViewer content={result} />
        </div>
      </div>

      <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onReset}
          className="bg-[#2E86AB] text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-[#256a8a] transition-transform transform hover:scale-105 shadow-lg w-full sm:w-auto"
        >
          새로운 진단 시작하기
        </button>
        <button
          onClick={handleSavePdf}
          disabled={isSaving}
          className="bg-[#F18F01] text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-[#d97f01] transition-transform transform hover:scale-105 shadow-lg disabled:bg-orange-300 dark:disabled:bg-orange-800 disabled:cursor-not-allowed disabled:scale-100 w-full sm:w-auto"
        >
          {isSaving ? 'PDF 저장 중...' : 'PDF로 저장하기'}
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;