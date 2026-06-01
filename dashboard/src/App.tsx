import { useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { useStore } from './store';
import { InputSection } from './components/InputSection';
import { KeywordChartSection } from './components/KeywordChartSection';
import { ResultSection } from './components/ResultSection';

export default function App() {
  const analyzeText = useStore((state) => state.analyzeText);

  // 첫 마운트 시 자동 분석
  useEffect(() => {
    analyzeText();
  }, [analyzeText]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-10 font-sans">
      {/* 상단 헤더 */}
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2.5">
            <BookOpen className="text-indigo-600 w-8 h-8" /> 스마트 텍스트 요약 대시보드
          </h1>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            장문의 뉴스 기사, 블로그 포스트, 또는 요약이 필요한 텍스트를 입력해 보세요. 핵심 정보만 빠르게 추출하고 시각화해 드립니다.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 왼쪽 5칸: 텍스트 입력부 + 핵심 키워드 빈도 분포 */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <InputSection />
          <KeywordChartSection />
        </section>

        {/* 오른쪽 7칸: 분석 결과 시각화 */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <ResultSection />
        </section>
      </main>
    </div>
  );
}