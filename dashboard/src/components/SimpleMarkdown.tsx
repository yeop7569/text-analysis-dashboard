import { memo } from 'react';

interface SimpleMarkdownProps {
  content: string;
}

export const SimpleMarkdown = memo(function SimpleMarkdown({ content }: SimpleMarkdownProps) {
  if (!content) return null;

  const lines = content.split('\n');
  return (
    <div className="space-y-3 text-slate-700 leading-relaxed text-sm">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-2" />;

        // 1. 구분선 ***
        if (trimmed === '***') {
          return <hr key={idx} className="border-slate-200 my-4" />;
        }

        // 2. 제목 ###
        if (trimmed.startsWith('###')) {
          const title = trimmed.replace('###', '').trim();
          return (
            <h4 key={idx} className="text-base font-bold text-slate-900 mt-4 mb-2 flex items-center gap-1.5 border-b border-slate-100 pb-1">
              <span className="w-1 h-3.5 bg-indigo-600 rounded-full"></span>
              {title}
            </h4>
          );
        }

        // 3. 인용구 >
        if (trimmed.startsWith('>')) {
          const text = trimmed.replace(/^>\s*/, '');
          if (!text.trim()) return null;

          const parts = text.split(/\*\*(.*?)\*\*/g);
          return (
            <div key={idx} className="bg-indigo-50/40 border-l-4 border-indigo-500 p-3 rounded-r-xl my-2 text-indigo-900/90 text-xs md:text-sm font-medium">
              {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-indigo-700">{part}</strong> : part)}
            </div>
          );
        }

        // 4. 불릿 포인트 *
        if (trimmed.startsWith('*')) {
          const text = trimmed.replace(/^\*\s*/, '');
          const parts = text.split(/\*\*(.*?)\*\*/g);
          return (
            <li key={idx} className="list-none pl-4 relative before:content-['•'] before:absolute before:left-1 before:text-indigo-500 font-semibold before:font-bold text-xs text-slate-600 py-0.5">
              {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-slate-900">{part}</strong> : part)}
            </li>
          );
        }

        // 5. 번호 매기기 리스트 1.
        if (/^\d+\./.test(trimmed)) {
          const parts = trimmed.split(/\*\*(.*?)\*\*/g);
          return (
            <div key={idx} className="pl-1 text-xs text-slate-600 py-0.5 font-medium">
              {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-slate-950">{part}</strong> : part)}
            </div>
          );
        }

        // 일반 텍스트 라인
        const parts = trimmed.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={idx}>
            {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-slate-950">{part}</strong> : part)}
          </p>
        );
      })}
    </div>
  );
});
