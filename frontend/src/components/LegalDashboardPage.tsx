import React from 'react';
import { Card, Badge, SectionHeader } from './UI';
import { Gavel, Scale, FileCheck, AlertCircle, Calendar } from 'lucide-react';

export const LegalDashboardPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader 
        title="Legal Compliance" 
        subtitle="Jurisdictional Status & Regulatory Tracking"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="ACTIVE_LITIGATION_SCAN">
            <div className="space-y-4">
              <LitigationItem 
                title="Symmetry vs. GlobalTech" 
                court="USPTO / Federal Circuit"
                status="Discovery"
                date="Dec 12, 2024"
                risk="Medium"
              />
              <LitigationItem 
                title="Patent Infringement Investigation" 
                court="EPO - Munich"
                status="Response Required"
                date="Jan 05, 2025"
                risk="High"
              />
              <LitigationItem 
                title="Trademark Opposition" 
                court="IPO - London"
                status="Pending"
                date="Feb 20, 2025"
                risk="Low"
              />
            </div>
          </Card>

          <Card title="COMPLIANCE_HEALTH_REGISTRY">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ComplianceMetric label="GDPR IP Rights" score={94} />
                <ComplianceMetric label="Export Control" score={82} />
                <ComplianceMetric label="Trade Secret Protocols" score={76} />
                <ComplianceMetric label="Licensing Audits" score={100} />
             </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card title="PENDING_DEADLINES">
            <div className="space-y-6">
               <DeadlineItem label="Patent Renewal #332" date="7 Days" urgency="urgent" />
               <DeadlineItem label="Opposition Filing (CN)" date="14 Days" urgency="normal" />
               <DeadlineItem label="Trademark Renewal (JP)" date="22 Days" urgency="normal" />
               <DeadlineItem label="Liaison Meeting" date="Today" urgency="urgent" />
            </div>
          </Card>

          <Card className="bg-blue-600 text-white border-none">
             <div className="flex flex-col items-center text-center p-4">
                <Gavel className="w-12 h-12 mb-4 opacity-50" />
                <h4 className="font-bold text-lg leading-tight mb-2">Request Legal Counsel Review</h4>
                <p className="text-xs text-blue-100 mb-6">Instantly dispatch dossier to preferred partner firms for analysis.</p>
                <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl text-xs uppercase tracking-widest shadow-lg">Initiate Dispatch</button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const LitigationItem = ({ title, court, status, date, risk }: any) => (
  <div className="p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-all flex items-start gap-4">
    <div className={`p-2 rounded-lg ${risk === 'High' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
       {risk === 'High' ? <AlertCircle className="w-5 h-5" /> : <Gavel className="w-5 h-5" />}
    </div>
    <div className="flex-1">
      <div className="flex justify-between">
        <h5 className="font-bold text-slate-900 text-sm">{title}</h5>
        <Badge color={risk === 'High' ? 'red' : 'blue'}>{risk} Risk</Badge>
      </div>
      <div className="flex items-center gap-3 mt-1">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{court}</span>
        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest uppercase">{status}</span>
      </div>
    </div>
  </div>
);

const ComplianceMetric = ({ label, score }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
       <span className="text-lg font-mono font-bold text-slate-900">{score}%</span>
    </div>
    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
       <div className={`h-full ${score > 90 ? 'bg-green-500' : score > 70 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${score}%` }}></div>
    </div>
  </div>
);

const DeadlineItem = ({ label, date, urgency }: any) => (
  <div className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center">
       <div className={`w-2 h-2 rounded-full mr-3 ${urgency === 'urgent' ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`}></div>
       <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{label}</span>
    </div>
    <span className={`text-[10px] font-mono font-bold px-2 py-1 rounded bg-slate-100 ${urgency === 'urgent' ? 'text-red-600 bg-red-50' : 'text-slate-500'}`}>{date}</span>
  </div>
);
