import { useState, memo } from 'react';
import { FileText, BookOpen, Clock, Activity, CheckSquare } from 'lucide-react';
import { useStore } from '../store';
import { SimpleMarkdown } from './SimpleMarkdown';

export const ResultSection = memo(function ResultSection() {
  const parsedData = useStore((state) => state.parsedData);
  const [activeReportTab, setActiveReportTab] = useState<'summary' | 'suggestions'>('summary');

  if (!parsedData) {
    return (
      <div className="flex-grow bg-white border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-slate-400 p-8 min-h-[400px]">
        <BookOpen size={48} className="stroke-1 text-slate-300 mb-2" />
        <p className="font-semibold text-slate-700">텍스트 입력 대기 중</p>
        <p className="text-xs text-slate-400 mt-1 max-w-sm text-center">
          왼쪽 입력창에 내용을 넣고 요약 버튼을 누르면 문서 통계 및 핵심 내용 리포트가 생성됩니다.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* 통계 메트릭 카드 그리드 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">글자 수</span>
            <FileText size={16} />
          </div>
          <div className="mt-3">
            <div className="text-lg font-bold text-slate-900">{parsedData.stats.charCount.toLocaleString()}자</div>
            <span className="text-[10px] text-slate-400">공백 포함 기준</span>
          </div>
        </div>

        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">단어 수</span>
            <Activity size={16} />
          </div>
          <div className="mt-3">
            <div className="text-lg font-bold text-slate-900">{parsedData.stats.wordCount.toLocaleString()}개</div>
            <span className="text-[10px] text-slate-400">띄어쓰기 기준</span>
          </div>
        </div>

        <div className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">문장 수</span>
            <CheckSquare size={16} />
          </div>
          <div className="mt-3">
            <div className="text-lg font-bold text-slate-950">{parsedData.stats.sentenceCount}개</div>
            <span className="text-[10px] text-slate-400">종결 어미 기준</span>
          </div>
        </div>

        <div className="bg-indigo-50/60 p-4.5 rounded-2xl border border-indigo-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold">읽기 시간</span>
            <Clock size={16} />
          </div>
          <div className="mt-3">
            <div className="text-lg font-extrabold text-indigo-900">약 {parsedData.stats.readingTimeMin}분</div>
            <span className="text-[10px] text-indigo-600/70">500자/분 기준 정독</span>
          </div>
        </div>
      </div>

      {/* 탭 인터페이스 */}
      <div className="flex bg-slate-200/60 p-1.5 rounded-2xl w-fit self-start border border-slate-200">
        <button
          onClick={() => setActiveReportTab('summary')}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${activeReportTab === 'summary' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-600'}`}
        >
          요약 분석 리포트
        </button>
        <button
          onClick={() => setActiveReportTab('suggestions')}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${activeReportTab === 'suggestions' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-600'} flex items-center gap-1.5`}
        >
          문장 교정 제안
          {parsedData.suggestions.length > 0 && (
            <span className="bg-rose-500 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-full flex items-center justify-center min-w-[16px]">
              {parsedData.suggestions.length}
            </span>
          )}
        </button>
      </div>

      {activeReportTab === 'summary' ? (
        /* 핵심 요약 리포트 (Markdown) */
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
            <h3 className="font-bold text-slate-900 text-sm">요약 분석 리포트</h3>
          </div>
          
          <SimpleMarkdown content={parsedData.summaryMarkdown} />
        </div>
      ) : (
        /* 문장 교정 및 수정 제안 리포트 */
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="w-2.5 h-2.5 bg-rose-500 rounded-full"></div>
            <h3 className="font-bold text-slate-900 text-sm">문장 교정 및 수정 제안</h3>
          </div>
          
          {parsedData.suggestions.length > 0 ? (
            <div className="flex flex-col gap-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                문서의 가독성과 문맥 정확도를 높이기 위해 도출된 총 <strong>{parsedData.suggestions.length}개</strong>의 문장 수정 제안 사항입니다.
              </p>
              
              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                {parsedData.suggestions.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`p-4.5 rounded-xl border flex flex-col gap-3 transition-all text-xs ${item.type === 'warning' ? 'bg-amber-50/40 border-amber-200' : 'bg-blue-50/40 border-blue-200'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded font-extrabold text-[10px] uppercase tracking-wider ${item.type === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                        {item.type === 'warning' ? '⚠️ 주의 권고' : 'ℹ️ 권장 요망'}
                      </span>
                      <span className="text-slate-400 font-bold text-[10px]">#문장 {idx + 1}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-slate-400 text-[10px]">🔴 원문 문장</span>
                      <p className="text-slate-800 bg-white p-2.5 rounded-lg border border-slate-200/60 leading-relaxed">{item.sentence}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-1 pt-2 border-t border-slate-200/50">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-slate-500 text-[10px]">❓ 진단 및 원인</span>
                        <p className="text-slate-600 font-medium leading-relaxed">{item.issue}</p>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-indigo-700 text-[10px]">💡 추천 조치</span>
                        <p className="text-indigo-900/80 font-medium leading-relaxed">{item.suggestion}</p>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-emerald-700 text-[10px]">🔵 수정 결과 예시</span>
                        <p className="text-emerald-950 font-bold leading-relaxed bg-emerald-50/50 p-2 rounded border border-emerald-100/50">
                          {item.convertedSentence}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 gap-3.5">
              <span className="bg-emerald-100 text-emerald-700 font-bold px-3 py-1.5 rounded-full text-xs animate-pulse">✨ 진단 우수</span>
              <p className="font-bold text-slate-800 text-sm">특별히 개선할 문법이나 결함이 없습니다!</p>
              <p className="text-xs text-slate-400 text-center max-w-xs leading-relaxed">
                번역투 표현, 지나치게 긴 장문, 이중 피동형이 검출되지 않았으며, 문맥이 대단히 명료하게 잘 작성된 문서입니다.
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
});
