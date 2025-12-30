
import React from 'react';
import { LedgerEntry } from '../types';
import { CheckCircle, Truck, Clock, RefreshCcw, ArrowRight, Wallet, TrendingUp } from 'lucide-react';

interface DashboardProps {
  ledger: LedgerEntry[];
  onTriggerPayment: (entry: LedgerEntry) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ ledger, onTriggerPayment }) => {
  const activeEntries = ledger.filter(e => e.status === 'ACTIVE');
  const completedEntries = ledger.filter(e => e.status === 'COMPLETED' || e.status === 'SHIPPED');

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5"><Clock className="w-3 h-3" /> In Progress</span>;
      case 'COMPLETED': return <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5"><CheckCircle className="w-3 h-3" /> Ready to Ship</span>;
      case 'SHIPPED': return <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5"><Truck className="w-3 h-3" /> Shipped</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
      <div className="mb-12">
        <h2 className="text-4xl font-bold heading-font mb-2">Private Vault</h2>
        <p className="text-slate-500 font-medium">Manage your precious metal accumulations and tracking.</p>
      </div>

      {activeEntries.length === 0 && completedEntries.length === 0 ? (
        <div className="bg-white p-20 rounded-[40px] text-center card-shadow border border-slate-100">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wallet className="text-slate-300 w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold heading-font mb-2">Vault is Empty</h3>
          <p className="text-slate-400 max-w-sm mx-auto mb-8">Start your first gold or silver savings plan to see your progress here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {activeEntries.map(entry => {
              const progress = (entry.totalPaid / entry.targetTotalPrice) * 100;
              const remaining = entry.targetTotalPrice - entry.totalPaid;
              
              return (
                <div key={entry.id} className="bg-white rounded-[32px] card-shadow border border-slate-100 overflow-hidden">
                  <div className="p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                      <div className="flex gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-[#050A14] flex items-center justify-center">
                          <TrendingUp className="text-[#D4AF37] w-8 h-8" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold heading-font">{entry.productName}</h3>
                          <p className="text-slate-400 font-semibold text-xs uppercase tracking-widest">Target: ${entry.targetTotalPrice.toLocaleString()}</p>
                        </div>
                      </div>
                      {getStatusBadge(entry.status)}
                    </div>

                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between items-end mb-3">
                          <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">Accumulation</span>
                          <span className="text-2xl font-black heading-font">{Math.min(100, progress).toFixed(1)}%</span>
                        </div>
                        <div className="h-4 w-full bg-slate-100 rounded-full p-1">
                          <div 
                            className="h-full bg-[#D4AF37] rounded-full transition-all duration-1000 shadow-sm" 
                            style={{ width: `${Math.min(100, progress)}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-50">
                        <div>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Stashed</p>
                          <p className="text-xl font-bold">${entry.totalPaid.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Remaining</p>
                          <p className="text-xl font-bold">${remaining.toLocaleString()}</p>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <button 
                            onClick={() => onTriggerPayment(entry)}
                            className="w-full bg-[#050A14] hover:bg-black text-white py-3 px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                          >
                            Add Funds <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-8">
            <div className="bg-[#050A14] rounded-[32px] p-8 text-white shadow-2xl">
              <h4 className="text-xl font-bold heading-font mb-6 text-[#D4AF37]">Vault Stats</h4>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Active Plans</p>
                  <p className="text-3xl font-black">{activeEntries.length}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Total Vault Value</p>
                  <p className="text-3xl font-black text-[#D4AF37]">${ledger.reduce((a,c) => a+c.totalPaid, 0).toLocaleString()}</p>
                </div>
              </div>
            </div>

            {completedEntries.length > 0 && (
              <div className="bg-white rounded-[32px] p-8 card-shadow border border-slate-100">
                <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Past Success</h4>
                <div className="space-y-4">
                  {completedEntries.map(entry => (
                    <div key={entry.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="font-bold text-sm">{entry.productName}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{entry.status}</p>
                      </div>
                      <p className="font-black text-sm">${entry.totalPaid.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
