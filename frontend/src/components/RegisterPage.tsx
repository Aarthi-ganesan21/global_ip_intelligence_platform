import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, UserPlus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button, Input, Card } from './UI';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Container for split layout on desktop, center on mobile */}
      <div className="w-full flex">
         {/* Form Panel */}
         <div className="w-full lg:w-[60%] flex items-center justify-center p-8 lg:p-24 bg-white border-r border-slate-200">
            <div className="w-full max-w-lg space-y-12">
               <div className="flex items-center gap-3">
                  <div className="bg-slate-900 p-2 rounded-xl">
                     <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-slate-900 tracking-tight uppercase">IP Insight</span>
               </div>

               <div className="space-y-2">
                  <h2 className="text-5xl font-bold text-slate-900 tracking-tighter">Registration.</h2>
                  <p className="text-slate-400 font-serif italic">Initialize your global IP monitoring profile.</p>
               </div>

               <form onSubmit={handleRegister} className="space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                     <Input label="First Name" placeholder="Atlas" required />
                     <Input label="Last Name" placeholder="Nova" required />
                  </div>
                  
                  <div className="space-y-6">
                     <Input label="Organization" placeholder="HyperSpace Innovations Inc." required />
                     <Input label="Corporate Email" type="email" placeholder="atlas@hyperspace.io" required />
                     <Input label="Security Password" type="password" placeholder="••••••••••••" required />
                  </div>

                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                     <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Protocol Agreement</h4>
                     <label className="flex items-start gap-3 cursor-pointer group">
                        <input type="checkbox" className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" required />
                        <span className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                           I confirm access to the global patent repository and agree to the <span className="text-blue-600 font-bold">Standard Data Protection Regulation</span> policy and operative terms.
                        </span>
                     </label>
                  </div>

                  <Button type="submit" className="w-full py-8 text-lg" isLoading={loading} rightIcon={UserPlus}>
                     Initialize Account
                  </Button>
               </form>

               <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                  Existing operative? {' '}
                  <Link to="/login" className="text-blue-600 hover:text-blue-700 transition-colors">Credential Login</Link>
               </p>
            </div>
         </div>

         {/* Features Panel (Visible on Desktop) */}
         <div className="hidden lg:flex w-[40%] bg-slate-50 items-center justify-center p-12">
            <div className="max-w-sm space-y-12">
               <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] text-center mb-20 whitespace-nowrap">PLATFORM_MODELS_ACTIVE</h3>
               
               <div className="space-y-6">
                  <FeatureItem 
                    title="Neural Search" 
                    desc="Execute semantic queries across 140M+ patent documents with Gemini-powered reasoning."
                  />
                  <FeatureItem 
                    title="Real-time Alerts" 
                    desc="Receive instant notifications for status changes, litigation, and competitor filings."
                  />
                  <FeatureItem 
                    title="Visual Analytics" 
                    desc="Understand global trends through interactive heatmaps and portfolio distribution charts."
                  />
               </div>

               <div className="pt-12">
                  <Card className="bg-slate-900 border-none shadow-2xl p-8 rotate-2 hover:rotate-0 transition-transform duration-500">
                     <p className="text-xs text-slate-300 italic font-light leading-relaxed mb-6">
                       "IP Insight has revolutionized our prior art research workflow, accelerating discovery by 400%."
                     </p>
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">EM</div>
                        <div>
                           <p className="text-[10px] font-bold text-white uppercase tracking-wider">Erik Miller</p>
                           <p className="text-[8px] font-mono text-slate-500 uppercase">CTO, SolarNexus</p>
                        </div>
                     </div>
                  </Card>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ title, desc }: { title: string; desc: string }) => (
  <div className="flex gap-4">
    <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
       <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
    </div>
    <div>
       <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1">{title}</h4>
       <p className="text-[10px] text-slate-500 leading-relaxed font-light">{desc}</p>
    </div>
  </div>
);
