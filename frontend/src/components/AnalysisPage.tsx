import React, { useState } from 'react';
import { Card, Button, Badge, SectionHeader } from './UI';
import { Sparkles, BarChart2, Search, BrainCircuit, Zap } from 'lucide-react';
import { analyzeAsset } from '../api/ipAssets';
import { IPAnalysisResult } from '../types';

export const AnalysisPage: React.FC = () => {
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<IPAnalysisResult | null>(null);

  const startAnalysis = async () => {
    if (!description) return;
    setIsAnalyzing(true);
    try {
      const response = await analyzeAsset(description);
      setResult(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader 
        title="AI Intelligence Lab" 
        subtitle="Harness neural search for prior-art discovery"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card title="TECHNICAL_DISCLOSURE_INPUT">
             <div className="space-y-4">
                <p className="text-xs text-slate-500 italic">Describe your invention in detail, including technical mechanisms and novel components.</p>
                <textarea 
                  className="w-full h-80 bg-slate-50 border border-slate-200 rounded-2xl p-6 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white transition-all text-sm leading-relaxed"
                  placeholder="The system comprises a modular sensory array..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <div className="flex justify-between items-center pt-4">
                   <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                           <BrainCircuit className="w-4 h-4 text-slate-400" />
                        </div>
                      ))}
                      <div className="ml-4 pl-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center">Gemini 3.1 Reasoning Engine Active</div>
                   </div>
                   <Button onClick={startAnalysis} isLoading={isAnalyzing} className="px-8 py-6">
                      Execute Novelty Scan
                   </Button>
                </div>
             </div>
          </Card>
        </div>

        <div className="space-y-6">
           {result ? (
             <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-700">
                <Card title="NOVELTY_SCORECARD" className="bg-slate-950 text-white border-none">
                   <div className="flex flex-col items-center py-6">
                      <div className="relative mb-6">
                         <div className="text-6xl font-mono font-bold text-blue-400 tracking-tighter">
                            {result.noveltyScore}%
                         </div>
                         <div className="absolute -top-4 -right-4">
                            <Zap className="w-6 h-6 text-amber-400 animate-pulse" />
                         </div>
                      </div>
                      <Badge color="green">High Potential Filing</Badge>
                   </div>
                </Card>

                <Card title="STRATEGIC_RECOMMENDATIONS">
                   <ul className="space-y-4">
                     {result.recommendations.map((rec, i) => (
                       <li key={i} className="flex gap-3 text-xs leading-relaxed text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {rec}
                       </li>
                     ))}
                   </ul>
                </Card>

                <Card title="CLASSIFICATION_MAP">
                   <div className="flex flex-wrap gap-2">
                     {result.potentialCategories.map((cat, i) => (
                       <span key={i} className="px-2 py-1 bg-slate-100 text-[10px] font-mono font-bold text-slate-600 rounded border border-slate-200 uppercase tracking-tighter">{cat}</span>
                     ))}
                   </div>
                </Card>
             </div>
           ) : (
             <Card className="h-full flex flex-col items-center justify-center p-12 text-center border-dashed border-2 border-slate-200 bg-transparent shadow-none">
                <Sparkles className="w-10 h-10 text-slate-200 mb-6" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Awaiting Disclosure Data</p>
                <p className="text-[10px] text-slate-300 mt-2">Initialize scan to generate intelligence report.</p>
             </Card>
           )}
        </div>
      </div>
    </div>
  );
};

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
