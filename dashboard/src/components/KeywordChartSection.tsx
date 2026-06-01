import { memo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart2 } from 'lucide-react';
import { useStore } from '../store';

export const KeywordChartSection = memo(function KeywordChartSection() {
  const parsedData = useStore((state) => state.parsedData);
  
  if (!parsedData || parsedData.keywords.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
      <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-3">
        <BarChart2 size={16} className="text-indigo-600" />
        문서 핵심 키워드 빈도 분포
      </h3>
      
      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={parsedData.keywords} layout="vertical" margin={{ top: 15, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
            <XAxis type="number" stroke="#94a3b8" fontSize={10} />
            <YAxis 
              dataKey="name" 
              type="category" 
              stroke="#94a3b8" 
              fontSize={9} 
              width={80} 
              interval={0} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
              {parsedData.keywords.map((_, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#4f46e5' : '#818cf8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-col gap-2 mt-2">
        <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded w-fit">
          주요 핵심 태그
        </span>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {parsedData.keywords.map((k, idx) => (
            <span 
              key={idx} 
              className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded text-[11px] border border-slate-200 flex items-center gap-1 cursor-default hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
            >
              #{k.name} ({k.value})
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});
