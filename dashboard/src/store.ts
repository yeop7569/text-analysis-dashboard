import { create } from 'zustand';
import { parseAndSummarizeText, type TextAnalysisResult } from './types';

// 초기 뉴스/텍스트 기본 샘플
const DEFAULT_PLACEHOLDER = `인공지능(AI) 에이전트 시대가 다가오고 있습니다. AI 에이전트는 사용자의 간단한 지시를 받아 스스로 판단하고 복잡한 작업을 수행하는 소프트웨어를 의미합니다. 기존의 챗봇이 단순히 질문에 대답하는 수준에 그쳤다면, 에이전트는 이메일 전송, 일정 조율, 데이터 분석 등 실질적인 업무 처리를 도맡아 할 수 있습니다. 

빅테크 기업들은 이러한 AI 에이전트 주도권을 잡기 위해 대규모 투자를 단행하고 있습니다. 구글, 마이크로소프트, 오픈AI 등 주요 글로벌 기술 기업들은 자사의 대형언어모델(LLM)을 기반으로 한 에이전트 생태계를 확장하고 있습니다. 

하지만 에이전트의 오작동 및 개인정보 보호 등의 문제도 함께 대두되고 있습니다. AI가 자율적으로 개인 계정에 접근해 작업을 처리하는 과정에서 보안 유출 우려가 있기 때문입니다. 전문가들은 에이전트 도입에 맞춰 보안 프레임워크와 거버넌스 가이드라인을 함께 구축해야 한다고 조언합니다.`;

interface TextSummaryState {
  inputText: string;
  parsedData: TextAnalysisResult | null;
  setInputText: (text: string) => void;
  analyzeText: () => void;
  resetStore: () => void;
}

export const useStore = create<TextSummaryState>((set, get) => ({
  inputText: DEFAULT_PLACEHOLDER,
  parsedData: null,
  
  setInputText: (text) => set({ inputText: text }),
  
  analyzeText: () => {
    const text = get().inputText;
    if (!text.trim()) return;
    const result = parseAndSummarizeText(text);
    set({ parsedData: result });
  },
  
  resetStore: () => set({ inputText: '', parsedData: null })
}));
