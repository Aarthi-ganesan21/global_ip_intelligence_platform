import React, { useState } from 'react';
import { Card, Button, Input, SectionHeader, Badge } from './UI';
import { 
  User, 
  Mail, 
  Shield, 
  Key, 
  Globe, 
  Camera, 
  CheckCircle2, 
  Building 
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="User Settings" 
        subtitle="Manage your operative identity and security protocols"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Avatar & Basic Info */}
        <div className="space-y-8">
           <Card className="text-center p-8">
              <div className="relative inline-block mb-6">
                 <div className="w-24 h-24 rounded-3xl bg-slate-950 flex items-center justify-center shadow-2xl shadow-slate-900/40 border-4 border-white transition-transform hover:scale-105 duration-500">
                    <span className="text-2xl font-bold font-mono text-white">JD</span>
                 </div>
                 <button className="absolute -bottom-1 -right-1 p-2 bg-blue-600 rounded-xl shadow-lg hover:bg-blue-700 transition-colors border-2 border-white">
                    <Camera className="w-3.5 h-3.5 text-white" />
                 </button>
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">John Doe</h3>
              <p className="text-xs font-mono text-slate-400 mt-1 uppercase">ID: IP-OPS-0822-X</p>
              
              <div className="flex justify-center gap-2 mt-6">
                 <Badge color="blue">Senior Operative</Badge>
                 <Badge color="green">Verified</Badge>
              </div>
           </Card>

           <Card title="SECURITY_STATUS">
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Shield className="w-4 h-4 text-emerald-500" />
                       <span className="text-xs font-bold text-slate-700">2FA Status</span>
                    </div>
                    <Badge color="green">Active</Badge>
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Key className="w-4 h-4 text-blue-500" />
                       <span className="text-xs font-bold text-slate-700">Encryption</span>
                    </div>
                    <Badge color="indigo">AES-256</Badge>
                 </div>
                 <Button variant="outline" className="w-full text-xs py-2 mt-2">Reset Security Key</Button>
              </div>
           </Card>
        </div>

        {/* Right Column: Detailed Form */}
        <div className="lg:col-span-2 space-y-8">
           <Card title="OPERATIVE_PROFILE_DATA">
              <form onSubmit={handleUpdate} className="space-y-8">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input label="Full Identity" defaultValue="John Doe" leftIcon={User} />
                    <Input label="Comm Channel" defaultValue="john.doe@ip-insight.com" leftIcon={Mail} />
                    <Input label="Organization" defaultValue="International Patent Analytics Group" leftIcon={Building} />
                    <Input label="Jurisdiction" defaultValue="Global / EMEA" leftIcon={Globe} />
                 </div>

                 <div className="space-y-4 pt-4">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Analysis Preferences</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer hover:bg-white hover:border-blue-200 transition-all group">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                          <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors uppercase tracking-tight">Real-time Filing Alerts</span>
                       </label>
                       <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer hover:bg-white hover:border-blue-200 transition-all group">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                          <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors uppercase tracking-tight">Auto-execute Novelty Scan</span>
                       </label>
                    </div>
                 </div>

                 <div className="flex justify-end pt-4 border-t border-slate-100 items-center gap-4">
                    {success && (
                      <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold animate-in fade-in slide-in-from-right-2 duration-300">
                         <CheckCircle2 className="w-4 h-4" />
                         PROFILE SYNCHRONIZED
                      </div>
                    )}
                    <Button type="submit" isLoading={loading} className="px-10">
                       Update Identity
                    </Button>
                 </div>
              </form>
           </Card>
        </div>
      </div>
    </div>
  );
};
