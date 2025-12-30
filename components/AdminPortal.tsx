
import React, { useState } from 'react';
import { AdminConfig, LedgerEntry } from '../types';
import { Save, AlertTriangle, Users, History, Settings2 } from 'lucide-react';

interface AdminPortalProps {
  config: AdminConfig;
  ledger: LedgerEntry[];
  onSaveConfig: (newConfig: AdminConfig) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ config, ledger, onSaveConfig }) => {
  const [localConfig, setLocalConfig] = useState<AdminConfig>(config);
  const [activeTab, setActiveTab] = useState<'settings' | 'ledger'>('settings');

  const totalCollected = ledger.reduce((acc, curr) => acc + curr.totalPaid, 0);
  const activeSubs = ledger.filter(e => e.status === 'ACTIVE').length;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold heading-font">Admin Command</h2>
        <div className="flex bg-white rounded-xl p-1 border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'settings' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Settings2 className="w-4 h-4" />
            Pricing
          </button>
          <button 
            onClick={() => setActiveTab('ledger')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'ledger' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <History className="w-4 h-4" />
            System Ledger
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Assets Managed</p>
          <p className="text-3xl font-black text-slate-900">${totalCollected.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Active Savers</p>
          <p className="text-3xl font-black text-slate-900">{activeSubs}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pending Deliveries</p>
          <p className="text-3xl font-black text-amber-500">{ledger.filter(e => e.status === 'COMPLETED').length}</p>
        </div>
      </div>

      {activeTab === 'settings' ? (
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <AlertTriangle className="text-amber-500 w-5 h-5" />
            Premium Configurator
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700">Gold Premium (%)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={Math.round(localConfig.goldPremium * 100)}
                  onChange={(e) => setLocalConfig({ ...localConfig, goldPremium: parseInt(e.target.value) / 100 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-xl font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 text-xl">%</span>
              </div>
              <p className="text-xs text-slate-400">Current market standard: 20-30%</p>
            </div>
            
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700">Silver Premium (%)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={Math.round(localConfig.silverPremium * 100)}
                  onChange={(e) => setLocalConfig({ ...localConfig, silverPremium: parseInt(e.target.value) / 100 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-xl font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 text-xl">%</span>
              </div>
              <p className="text-xs text-slate-400">Current market standard: 15-25%</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700">Membership Activation Fee ($)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={localConfig.membershipFee}
                  onChange={(e) => setLocalConfig({ ...localConfig, membershipFee: parseInt(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-xl font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">$</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onSaveConfig(localConfig)}
            className="flex items-center gap-2 bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-2xl font-bold transition-all"
          >
            <Save className="w-5 h-5" />
            Save Global Pricing
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Target</th>
                <th className="px-6 py-4">Progress</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ledger.map(entry => (
                <tr key={entry.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-bold text-slate-600">...{entry.userId.slice(-4)}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{entry.productName}</td>
                  <td className="px-6 py-4 font-mono">${entry.targetTotalPrice.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-500" 
                        style={{ width: `${(entry.totalPaid / entry.targetTotalPrice) * 100}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${entry.status === 'ACTIVE' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
