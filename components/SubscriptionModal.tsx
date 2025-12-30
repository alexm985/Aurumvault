
import React, { useState } from 'react';
import { MetalProduct, AdminConfig, SpotPrices } from '../types';
// Added TrendingUp to the imports
import { X, ShieldCheck, Zap, Info, ArrowRight, TrendingUp } from 'lucide-react';

interface SubscriptionModalProps {
  product: MetalProduct;
  config: AdminConfig;
  spotPrices: SpotPrices;
  onClose: () => void;
  onConfirm: (duration: number, monthlyAmount: number) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ product, config, spotPrices, onClose, onConfirm }) => {
  const [duration, setDuration] = useState<number>(6);
  
  const currentSpot = product.type === 'GOLD' ? spotPrices.gold : spotPrices.silver;
  const premium = product.type === 'GOLD' ? config.goldPremium : config.silverPremium;
  const unitFactor = product.form === 'OUNCE' ? 1 : (product.weight / 31.1);
  const targetTotal = currentSpot * unitFactor * (1 + premium);
  
  const monthlyInstallment = Math.ceil(targetTotal / duration);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#050A14]/90 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Summary */}
        <div className="bg-slate-50 p-10 md:w-[40%] flex flex-col">
          <div className="mb-10">
            <div className="gold-gradient w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold heading-font">{product.name}</h3>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{product.weight}{product.unit} {product.type}</p>
          </div>

          <div className="mt-auto space-y-6">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Target Value</p>
              <p className="text-2xl font-black">${targetTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Premium Fee</p>
              <p className="text-sm font-bold text-emerald-600">{Math.round(premium * 100)}% over spot</p>
            </div>
            <div className="pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                Audited Vault Storage
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Configuration */}
        <div className="p-10 md:w-[60%] bg-white flex flex-col">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 text-slate-300 hover:text-slate-900 transition-colors">
            <X className="w-6 h-6" />
          </button>

          <h4 className="text-xl font-bold heading-font mb-8">Savings Plan</h4>

          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <label className="text-sm font-black uppercase tracking-widest text-slate-400">Duration Strategy</label>
              <span className="text-sm font-black text-[#D4AF37]">{duration} Months</span>
            </div>
            <input 
              type="range" 
              min="3" 
              max="12" 
              step="3" 
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer mb-4"
            />
            <div className="flex justify-between text-[9px] font-black text-slate-300 uppercase tracking-tighter px-1">
              <span>Fast</span>
              <span>Balanced</span>
              <span>Long-term</span>
            </div>
          </div>

          <div className="bg-[#050A14] p-8 rounded-[32px] text-white mb-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 gold-gradient opacity-10 blur-3xl group-hover:opacity-20 transition-opacity"></div>
            <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> Monthly Installment
            </p>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-black heading-font">${monthlyInstallment.toLocaleString()}</span>
              <span className="text-slate-500 text-sm font-bold mb-1.5">/ mo</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl mb-8">
            <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
            <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wide">
              Initial activation requires a ${config.membershipFee} setup fee. All following payments are added 100% to your vault balance.
            </p>
          </div>

          <button 
            onClick={() => onConfirm(duration, monthlyInstallment)}
            className="w-full bg-[#050A14] hover:bg-black text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest transition-all shadow-2xl shadow-black/10 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
          >
            Activate Vault Access <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
