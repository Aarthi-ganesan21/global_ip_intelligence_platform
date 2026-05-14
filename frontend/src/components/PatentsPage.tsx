import React, { useState, useEffect } from 'react';
import { Card, Button, Badge, SectionHeader } from '../components/UI';
import { FileText, Download, Plus, Search, Shield, Copyright } from 'lucide-react';
import { IPAsset } from '../types';
import { getAssets } from '../api/ipAssets';

export const PatentsPage: React.FC = () => {
  const [assets, setAssets] = useState<IPAsset[]>([]);
  const [filterType, setFilterType] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await getAssets();
        setAssets(response.data);
      } catch (error) {
        console.error('Failed to fetch assets:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAssets();
  }, []);

  const filteredAssets = assets.filter(asset => {
    const matchesType = filterType === 'All' || asset.type === filterType;
    const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          asset.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <SectionHeader 
            title="Portfolio" 
            subtitle="My IP Assets" 
            className="mb-0"
          />
          <p className="text-slate-500 mt-1">Manage your patents, trademarks, and copyrights.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden md:flex bg-white">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" /> New Asset
          </Button>
        </div>
      </div>

      <Card>
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by title or ID..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all focus:bg-white text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
            {['All', 'Patent', 'Trademark', 'Copyright'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                  filterType === type 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {type.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 min-h-[200px] flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredAssets.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-500">
               <Shield className="w-12 h-12 mb-4 opacity-10" />
               <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">No assets found</p>
               <p className="text-[10px] mt-1">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400">Asset Details</th>
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400">Type</th>
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400">Jurisdiction</th>
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400">Filing Date</th>
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400 text-right">Status</th>
                  <th className="py-4 px-5 font-serif italic text-[10px] uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {filteredAssets.map((asset) => (
                  <tr key={asset.id} className="border-b border-slate-100 hover:bg-slate-900 hover:text-white transition-all cursor-pointer group">
                    <td className="py-4 px-5">
                      <div className="font-bold text-sm tracking-tight">{asset.title}</div>
                      <div className="text-[10px] font-mono text-slate-400 group-hover:text-blue-400 transition-colors mt-0.5">{asset.id}</div>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        {asset.type === 'Patent' && <Shield className="w-3.5 h-3.5 text-purple-600" />}
                        {asset.type === 'Trademark' && <FileText className="w-3.5 h-3.5 text-orange-500" />}
                        {asset.type === 'Copyright' && <Copyright className="w-3.5 h-3.5 text-blue-500" />}
                        {asset.type}
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-mono bg-slate-100 group-hover:bg-white/10 px-2 py-0.5 rounded text-[10px] border border-slate-200 group-hover:border-white/20 transition-colors uppercase">{asset.jurisdiction}</span>
                    </td>
                    <td className="py-4 px-5 text-xs font-mono">{asset.filingDate}</td>
                    <td className="py-4 px-5 text-right">
                      <Badge color={
                        asset.status === 'Granted' ? 'green' : 
                        asset.status === 'Pending' ? 'yellow' : 
                        asset.status === 'Expired' ? 'red' : 'blue'
                      }>
                        {asset.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="p-2 text-slate-400 group-hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
};
