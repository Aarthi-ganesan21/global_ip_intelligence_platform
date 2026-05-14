import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from './UI';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-slate-100 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className="bg-blue-600 p-1.5 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-white" />
           </div>
           <span className="font-bold text-slate-900 tracking-tight flex items-center gap-2 uppercase">
             IP Insight <span className="text-[10px] bg-slate-100 py-0.5 px-2 rounded-full text-slate-500 font-mono tracking-normal">v4.2</span>
           </span>
        </div>
        <div className="flex items-center gap-6">
           <button onClick={() => navigate('/login')} className="text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">Sign In</button>
           <Button onClick={() => navigate('/register')} size="sm">Get Started</Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 pt-32 pb-20">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
           <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest animate-in fade-in slide-in-from-bottom-2 duration-700">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              Gemini 3.1 Reasoning Engine Integrated
           </div>
           <h1 className="text-8xl font-bold text-slate-900 tracking-tighter leading-[0.85] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
             protect your <br/>
             <span className="text-blue-600 italic font-serif">intellectual</span> edge.
           </h1>
           <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
             The world's most advanced platform for global patent intelligence, litigation tracking, and hyper-precise novelty analysis.
           </p>
           <div className="pt-8 flex items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Button onClick={() => navigate('/login')} size="lg" className="px-12 py-8 text-xl" rightIcon={ArrowRight}>
                 Launch Platform
              </Button>
              <Button variant="outline" size="lg" className="px-12 py-8 text-xl">View Demo</Button>
           </div>
        </div>

        <div className="mt-32 relative animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
           <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
           <div className="bg-slate-950 rounded-[40px] border border-slate-800 shadow-2xl overflow-hidden aspect-video transform perspective-1000 rotate-x-12">
              <div className="w-full h-full flex items-center justify-center relative">
                 {/* Decorative mock dashboard */}
                 <div className="absolute inset-0 opacity-20">
                    <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                 </div>
                 <div className="relative text-white flex flex-col items-center">
                    <ShieldCheck className="w-20 h-20 text-blue-500 mb-6 animate-pulse" />
                    <p className="font-mono text-xs uppercase tracking-[0.5em] text-slate-500">Secure Protocol Active</p>
                 </div>
              </div>
           </div>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-20 bg-slate-50">
         <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
               <div className="flex items-center gap-2">
                  <div className="bg-slate-900 p-1 rounded-lg">
                     <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-900 tracking-tight uppercase text-sm">IP Insight</span>
               </div>
               <p className="text-xs text-slate-500 leading-relaxed font-light">
                 Hyper-scalable intelligence for global IP holders and legal operatives.
               </p>
            </div>
            {['Product', 'Company', 'Security', 'Legal'].map(col => (
               <div key={col} className="space-y-4">
                  <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">{col}</h4>
                  <ul className="space-y-2">
                     {['Dashboard', 'Analytics', 'Filing'].map(link => (
                        <li key={link} className="text-xs text-slate-400 hover:text-slate-900 cursor-pointer transition-colors">{link}</li>
                     ))}
                  </ul>
               </div>
            ))}
         </div>
      </footer>
    </div>
  );
};
