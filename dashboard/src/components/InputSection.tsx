import { memo } from 'react';
import { FileText, RefreshCw } from 'lucide-react';
import { useStore } from '../store';

export const InputSection = memo(function InputSection() {
  const inputText = useStore((state) => state.inputText);
  const setInputText = useStore((state) => state.setInputText);
  const resetStore = useStore((state) => state.resetStore);
  const analyzeText = useStore((state) => state.analyzeText);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="font-bold text-lg flex items-center gap-2 text-slate-800">
          <FileText size={20} className="text-indigo-600" /> 분석 대상 입력
        </h2>
        <button 
          onClick={resetStore}
          className="text-xs font-semibold text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors cursor-pointer"
          title="입력 초기화"
        >
          <RefreshCw size={14} /> 초기화
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <textarea
          className="w-full h-[380px] p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-sans text-sm leading-relaxed resize-none bg-slate-50/50"
          placeholder="뉴스 기사, 아티클, 혹은 요약이 필요한 텍스트를 복사하여 붙여넣으세요."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button
          onClick={analyzeText}
          disabled={!inputText.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          텍스트 요약 및 분석 실행
        </button>
      </div>
    </div>
  );
});
