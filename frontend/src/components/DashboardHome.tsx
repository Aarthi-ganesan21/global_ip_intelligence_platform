import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Briefcase, 
  Globe2, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  ShieldCheck,
  FileText,
  Search,
  Map,
  Bell,
  AlertTriangle
} from 'lucide-react';
import { Card, Button, Badge, SectionHeader } from '../components/UI';
import { analyzeAsset } from '../api/ipAssets';
import { IPAnalysisResult } from '../types';
import axios from 'axios';

const CHART_DATA = [
  { name: 'Jan', value: 400, secondary: 240 },
  { name: 'Feb', value: 300, secondary: 139 },
  { name: 'Mar', value: 200, secondary: 980 },
  { name: 'Apr', value: 278, secondary: 390 },
  { name: 'May', value: 189, secondary: 480 },
  { name: 'Jun', value: 239, secondary: 380 },
  { name: 'Jul', value: 349, secondary: 430 },
];

export const DashboardHome: React.FC = () => {
  const [inventionDesc, setInventionDesc] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<IPAnalysisResult | null>(null);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/dashboard/stats');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };
    fetchStats();
  }, []);

  const handleAnalyze = async () => {
    if (!inventionDesc.trim()) return;
    setIsAnalyzing(true);
    try {
      const response = await analyzeAsset(inventionDesc);
      setAnalysisResult(response.data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionHeader 
            title="Overview" 
            subtitle="Good Morning, John Doe." 
            className="mb-0"
          />
          <p className="text-slate-500 mt-1">Here is your daily intellectual property intelligence digest.</p>
        </div>
        
        {/* In-page Search Bar */}
        <div className="max-w-md w-full relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 pl-12 pr-4 py-3 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 placeholder-slate-400 transition-all"
            placeholder="Quick search assets..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Stats & Overview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard 
              icon={FileText} 
              label="ACTIVE SUBSCRIPTIONS" 
              value={stats?.totalAssets || "0"} 
              subtext="Monitoring your IP portfolio"
              color="blue"
            />
            <StatCard 
              icon={Clock} 
              label="RECENT FILINGS" 
              value="45" 
              subtext="Last 24 hours: 5 new"
              color="indigo"
            />
            <StatCard 
              icon={AlertTriangle} 
              label="PENDING ALERTS" 
              value={stats?.unreadNotifications || "0"} 
              subtext="Actions required"
              color="amber"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="PORTFOLIO VALUE">
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-slate-900 tracking-tighter">$1.2M</span>
                <span className="ml-3 text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md self-center">
                  +7.8%
                </span>
              </div>
              <div className="h-[180px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={CHART_DATA}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" tick={{fill: '#64748b', fontSize: 10}} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', border: '1px solid #f1f5f9' }}
                        itemStyle={{ color: '#0f172a' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
              </div>
            </Card>

            <Card title="GLOBAL REACH" className="p-0">
               <div className="w-full h-full min-h-[250px] bg-slate-50 relative overflow-hidden group cursor-pointer">
                 {/* Simulated Map Background */}
                 <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover bg-center grayscale scale-125"></div>
                 <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="relative group-hover:scale-110 transition-transform duration-500">
                      <div className="absolute -inset-4 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-colors"></div>
                      <Map className="w-10 h-10 text-blue-600 relative z-10" />
                    </div>
                    <h3 className="font-bold text-slate-900 mt-4">Hotspot Map</h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-[150px]">Analyze filings by geographical clusters</p>
                    <Button variant="ghost" className="mt-4 text-xs h-8 px-3">View Full Map</Button>
                 </div>
               </div>
            </Card>
          </div>
        </div>

        {/* Right Column: AI Scanner */}
        <div className="space-y-6">
           <Card className="bg-slate-900 text-white border-none shadow-2xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -ml-16 -mb-16"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-blue-600/20 p-2 rounded-lg">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                  </div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">AI Novelty Scanner</h3>
                </div>
                
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  Analyze invention disclosure for prior-art conflicts using Gemini Pro.
                </p>

                <div className="space-y-4">
                  <textarea
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:outline-none resize-none h-40 transition-all"
                    placeholder="Input detailed technical disclosure..."
                    value={inventionDesc}
                    onChange={(e) => setInventionDesc(e.target.value)}
                  />
                  <Button 
                    className="w-full py-6 text-base"
                    onClick={handleAnalyze} 
                    isLoading={isAnalyzing}
                    disabled={!inventionDesc}
                  >
                    Generate IP Forecast
                  </Button>
                </div>

                {analysisResult && (
                  <div className="mt-8 pt-8 border-t border-slate-800 animate-in fade-in zoom-in-95 duration-500">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <h4 className="font-serif italic text-xs text-slate-500 mb-1">Capped Novelty Estimate</h4>
                        <div className="text-3xl font-mono font-bold text-blue-400">
                          {analysisResult.noveltyScore}%
                        </div>
                      </div>
                      <Badge color={analysisResult.noveltyScore > 70 ? 'green' : 'yellow'}>
                        {analysisResult.noveltyScore > 70 ? 'HIGH POTENTIAL' : 'FURTHER SEARCH REQ'}
                      </Badge>
                    </div>
                    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
                       <p className="text-xs text-slate-400 leading-relaxed italic">
                         {analysisResult.summary}
                       </p>
                    </div>
                  </div>
                )}
              </div>
           </Card>

           <Card title="ASSET DISTRIBUTION">
              <div className="space-y-6 pt-2">
                 <DistributionRow label="Utility Patents" value={64} color="bg-blue-500" />
                 <DistributionRow label="Registered Trademarks" value={28} color="bg-indigo-500" />
                 <DistributionRow label="Design Rights" value={8} color="bg-amber-500" />
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

const DistributionRow = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-xs font-mono">
       <span className="text-slate-500 uppercase tracking-wider">{label}</span>
       <span className="text-slate-900 font-bold">{value}%</span>
    </div>
    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
       <div className={`${color} h-full rounded-full`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const StatCard = ({ icon: Icon, label, value, subtext, color }: any) => {
  const iconColors: any = {
    blue: "text-blue-600 bg-blue-500/10",
    indigo: "text-indigo-600 bg-indigo-500/10",
    amber: "text-amber-600 bg-amber-500/10",
  };
  
  return (
    <Card className="hover:border-blue-200 transition-all group">
      <div className={`w-10 h-10 rounded-lg mb-4 flex items-center justify-center ${iconColors[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-serif italic text-[10px] uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-500 transition-colors">{label}</h3>
      <div className="text-4xl font-bold text-slate-900 my-1 font-mono tracking-tighter">{value}</div>
      <p className="text-[11px] text-slate-400 font-medium">{subtext}</p>
    </Card>
  );
};
