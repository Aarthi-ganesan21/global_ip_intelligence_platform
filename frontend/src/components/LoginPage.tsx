import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button, Input } from './UI';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left side: Hero/Branding */}
      <div className="hidden lg:flex w-1/2 bg-slate-950 relative overflow-hidden items-center justify-center p-20">
        <div className="absolute inset-0 z-0 opacity-20">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] -mr-64 -mt-64"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full blur-[80px] -ml-32 -mb-32"></div>
        </div>
        
        <div className="relative z-10 max-w-lg space-y-12">
           <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl">
                 <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight uppercase">IP Insight</span>
           </div>
           
           <div className="space-y-6">
              <h1 className="text-6xl font-bold text-white tracking-tighter leading-none">
                the future of <br/>
                <span className="text-blue-500 italic font-serif">intelligence.</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md font-light">
                Secure your global IP assets with hyper-precise neural analytics and real-time legal monitoring.
              </p>
           </div>
           
           <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/10">
              <div>
                <div className="text-3xl font-mono font-bold text-white tracking-tighter">1.2M+</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Global Patents Tracked</div>
              </div>
              <div>
                <div className="text-3xl font-mono font-bold text-white tracking-tighter">99.9%</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Analysis Accuracy</div>
              </div>
           </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-slate-50">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="bg-blue-600 p-1.5 rounded-lg">
               <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight uppercase">IP Insight</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tighter">Welcome Back.</h2>
            <p className="text-slate-400 font-serif italic">Enter your authentication tokens to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <Input 
                label="Identity Access" 
                type="email" 
                placeholder="operator@domain.com"
                required
              />
              <Input 
                label="Secure Key" 
                type="password" 
                placeholder="••••••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Persist Session</span>
              </label>
              <a href="#" className="text-xs font-bold text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">Recovery Key?</a>
            </div>

            <Button type="submit" className="w-full py-6 text-base" isLoading={loading} rightIcon={ArrowRight}>
              Authenticate Access
            </Button>
          </form>

          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
            New operative? {' '}
            <Link to="/register" className="text-blue-600 hover:text-blue-700 transition-colors">Request Credentials</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
