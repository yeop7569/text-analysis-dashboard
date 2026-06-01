export interface SuggestionItem {
  type: "warning" | "info" | "success";
  sentence: string;
  issue: string;
  suggestion: string;
  convertedSentence: string;
}

export interface TextAnalysisResult {
  title: string;
  summaryMarkdown: string;
  keywords: { name: string; value: number }[];
  stats: {
    charCount: number;
    wordCount: number;
    sentenceCount: number;
    readingTimeMin: number;
  };
  keySentences: string[];
  suggestions: SuggestionItem[];
}

const STOPWORDS = new Set([
  "은", "는", "이", "가", "을", "를", "의", "에", "게", "과", "와", "도", 
  "으로", "로", "에서", "보다", "부터", "까지", "하고", "그리고", "하지만", 
  "그러나", "그래서", "또한", "등", "및", "이러한", "대한", "통해", "위해", 
  "하며", "있다", "하는", "했다", "한다", "것이다", "것", "수", "적", "그", 
  "이", "저", "하는", "이다", "있다", "없다", "합니다", "있습니다", "하는", 
  "많은", "대해", "위한", "때문에", "이를", "현재", "따라", "경우", "함께", 
  "그동안", "최근", "올해", "지난", "이에", "매우", "가장", "어떤", "통해"
]);

// 조사 제거 정규식
const JOSA_REGEX = /(은|는|이|가|을|를|의|에|과|와|으로|로|에서|도|만|부터|까지|하고|이다|하며|하여)$/;

export const parseAndSummarizeText = (text: string): TextAnalysisResult => {
  const result: TextAnalysisResult = {
    title: "",
    summaryMarkdown: "",
    keywords: [],
    stats: {
      charCount: text.length,
      wordCount: 0,
      sentenceCount: 0,
      readingTimeMin: 0
    },
    keySentences: [],
    suggestions: []
  };

  if (!text.trim()) {
    return result;
  }

  // 1. 기본 통계량 계산
  const words = text.split(/\s+/).filter(w => w.length > 0);
  result.stats.wordCount = words.length;
  result.stats.readingTimeMin = Math.max(1, Math.ceil(text.length / 500));

  // 제목 추출
  const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length > 0) {
    const candidate = lines[0];
    result.title = candidate.length > 40 ? candidate.substring(0, 40) + "..." : candidate;
  } else {
    result.title = "요약 분석 리포트";
  }

  // 문장 분할
  const rawSentences = text.split(/([.?!]\s+)/);
  const sentences: string[] = [];
  let tempSentence = "";
  
  for (let i = 0; i < rawSentences.length; i++) {
    const chunk = rawSentences[i];
    if (i % 2 === 0) {
      tempSentence = chunk;
    } else {
      tempSentence += chunk.trim();
      if (tempSentence.trim().length > 5) {
        sentences.push(tempSentence.trim());
      }
      tempSentence = "";
    }
  }
  if (tempSentence.trim().length > 5) {
    sentences.push(tempSentence.trim());
  }
  
  result.stats.sentenceCount = sentences.length;

  // 2. 키워드 분석
  const wordFrequency: Record<string, number> = {};
  const rawWords = text.toLowerCase().split(/[^a-zA-Z0-9가-힣]+/);
  
  rawWords.forEach(rawWord => {
    if (rawWord.length < 2) return;
    
    let cleaned = rawWord;
    if (/[가-힣]/.test(rawWord)) {
      cleaned = rawWord.replace(JOSA_REGEX, "");
    }
    
    if (cleaned.length < 2 || STOPWORDS.has(cleaned)) return;
    
    wordFrequency[cleaned] = (wordFrequency[cleaned] || 0) + 1;
  });

  const sortedKeywords = Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name, value }));

  result.keywords = sortedKeywords;

  // 3. 중요도 기반 문장 요약
  const keywordMap = new Map(sortedKeywords.map(k => [k.name, k.value]));
  const sentenceScores = sentences.map((sentence, idx) => {
    const sentenceWords = sentence.toLowerCase().split(/[^a-zA-Z0-9가-힣]+/);
    let score = 0;

    sentenceWords.forEach(w => {
      let cleaned = w;
      if (/[가-힣]/.test(w)) {
        cleaned = w.replace(JOSA_REGEX, "");
      }
      if (keywordMap.has(cleaned)) {
        score += keywordMap.get(cleaned) || 0;
      }
    });

    const lengthFactor = Math.sqrt(sentenceWords.length || 1);
    const normalizedScore = score / (lengthFactor || 1);

    return {
      index: idx,
      sentence,
      score: normalizedScore,
    };
  });

  const summaryCount = Math.min(4, Math.max(2, Math.ceil(sentences.length * 0.15)));
  const topSentences = [...sentenceScores]
    .sort((a, b) => b.score - a.score)
    .slice(0, summaryCount);

  topSentences.sort((a, b) => a.index - b.index);
  result.keySentences = topSentences.map(s => s.sentence);

  // 4. 마크다운 요약 리포트 생성
  const top3Keywords = sortedKeywords.slice(0, 3).map(k => `**#${k.name}**`).join(", ");
  
  let md = `### 📌 핵심 요약 브리핑\n\n`;
  if (topSentences.length > 0) {
    topSentences.forEach((s, idx) => {
      md += `> **${idx + 1}.** ${s.sentence}\n>\n`;
    });
  } else {
    md += `> 분석된 핵심 문장이 없습니다.\n`;
  }

  md += `\n***\n\n`;
  md += `### 🏷️ 주요 키워드 테마\n`;
  md += `본문에서 가장 빈번하게 사용된 핵심 테마는 ${top3Keywords} 입니다.\n\n`;

  md += `### 📊 텍스트 데이터 프로필\n`;
  md += `* **문서 구조**: 전체 ${result.stats.sentenceCount}개의 문장과 ${result.stats.wordCount.toLocaleString()}개의 단어로 구성되어 있습니다.\n`;
  md += `* **분량 분석**: 총 글자 수 ${result.stats.charCount.toLocaleString()}자이며, 정독 시 약 **${result.stats.readingTimeMin}분**이 소요됩니다.\n`;
  
  if (sortedKeywords.length > 0) {
    md += `\n### 💡 핵심 키워드 출현 통계\n`;
    sortedKeywords.slice(0, 5).forEach((k, idx) => {
      md += `${idx + 1}. **${k.name}** (총 ${k.value}회 언급)\n`;
    });
  }

  result.summaryMarkdown = md;

  // 5. 문장 교정 피드백 (수정 방안 제안)
  const suggestions: SuggestionItem[] = [];

  sentences.forEach(sentence => {
    // A. 문장 길이 검사 (75자 초과)
    if (sentence.length > 75) {
      // 접속사나 쉼표를 기준으로 문장을 쪼개주는 수정 제안 예시 생성
      let splitExample = sentence
        .replace(/(하며|하고),\s*/g, "$1니다. 그리고 ")
        .replace(/(하는데|하지만),\s*/g, "$1합니다. 그러나 ");
      
      suggestions.push({
        type: "warning",
        sentence: sentence,
        issue: `문장의 길이가 다소 길어 집중도가 떨어질 수 있습니다. (글자 수: ${sentence.length}자)`,
        suggestion: "문장을 두 개 이상의 단문으로 분할하거나 불필요한 장황한 연결어미를 축소해보세요.",
        convertedSentence: splitExample
      });
    }

    // B. 이중 피동 및 번역투 피동 검사
    if (/되어진|되어져|보여진|보여져|생각되어|느껴진/.test(sentence)) {
      let matched = "";
      if (sentence.includes("되어진") || sentence.includes("되어져")) matched = "되어진/되어져";
      else if (sentence.includes("보여진") || sentence.includes("보여져")) matched = "보여진/보여져";
      else if (sentence.includes("생각되어")) matched = "생각되어";
      else matched = "느껴진";

      // 실제 보정된 문장 계산
      let converted = sentence
        .replace(/생각되어집니다/g, "생각합니다")
        .replace(/생각되어진다/g, "생각한다")
        .replace(/생각되어/g, "생각해")
        .replace(/보여집니다/g, "보입니다")
        .replace(/보여진다/g, "보인다")
        .replace(/보여져/g, "보여")
        .replace(/되어집니다/g, "됩니다")
        .replace(/되어진다/g, "된다")
        .replace(/되어져/g, "되어")
        .replace(/느껴집니다/g, "느낍니다")
        .replace(/느껴진다/g, "느낀다")
        .replace(/느껴져/g, "느껴");
      
      suggestions.push({
        type: "warning",
        sentence: sentence,
        issue: `이중 피동이나 번역투 성향의 피동 표현('${matched}')이 감지되었습니다.`,
        suggestion: "능동태 표현(예: '한', '보이는', '생각하는', '느끼는')으로 고쳐 쓰면 의미가 더욱 명료해집니다.",
        convertedSentence: converted
      });
    }

    // C. 일본어식 조사 번역투 검사
    if (/에\s*있어서|의\s*경우|에\s*대한|에\s*의해|로\s*인한/.test(sentence)) {
      let matched = "";
      if (/에\s*있어서/.test(sentence)) matched = "~에 있어서";
      else if (/의\s*경우/.test(sentence)) matched = "~의 경우";
      else if (/에\s*대한/.test(sentence)) matched = "~에 대한";
      else matched = "~에 의해/로 인한";

      // 실제 보정된 문장 계산
      let converted = sentence
        .replace(/에\s*있어서/g, "에서")
        .replace(/의\s*경우/g, "일 때")
        .replace(/에\s*대한/g, "의")
        .replace(/에\s*의해/g, "로")
        .replace(/로\s*인한/g, "로 발생한");

      suggestions.push({
        type: "info",
        sentence: sentence,
        issue: `의존성이 높은 일본어식 조사 번역투 표현('${matched}')이 사용되었습니다.`,
        suggestion: "불필요한 조사를 생략하거나 자연스러운 한국어 조사(예: '~의', '~에', '~할 때')로 간소화해 보세요.",
        convertedSentence: converted
      });
    }

    // D. 주관적 및 모호한 종결 어미 검사
    if (/것\s*같|라\s*생각|라\s*판단/.test(sentence)) {
      let converted = sentence
        .replace(/일\s*것\s*같습니다/g, "일 것입니다")
        .replace(/일\s*것\s*같다/g, "일 것이다")
        .replace(/것\s*같습니다/g, "합니다")
        .replace(/것\s*같다/g, "하다")
        .replace(/라\s*생각합니다/g, "입니다")
        .replace(/라\s*생각한다/g, "이다")
        .replace(/라\s*판단합니다/g, "입니다")
        .replace(/라\s*판단한다/g, "이다");

      suggestions.push({
        type: "info",
        sentence: sentence,
        issue: "주관적이거나 단정적이지 않은 종결 표현(~것 같다, ~라 생각한다)이 감지되었습니다.",
        suggestion: "설득력이 필요한 문서라면 모호한 어조를 걷어내고 명확한 단정형(예: '~다', '~이다')으로 마쳐 보세요.",
        convertedSentence: converted
      });
    }
  });

  result.suggestions = suggestions;

  return result;
};
