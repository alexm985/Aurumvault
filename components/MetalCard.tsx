
import React from 'react';
import { MetalProduct, AdminConfig } from '../types';
import { ArrowUpRight, Plus } from 'lucide-react';

interface MetalCardProps {
  product: MetalProduct;
  spotPrice: number;
  config: AdminConfig;
  onSelect: (product: MetalProduct) => void;
}

export const MetalCard: React.FC<MetalCardProps> = ({ product, spotPrice, config, onSelect }) => {
  const premium = product.type === 'GOLD' ? config.goldPremium : config.silverPremium;
  const targetPrice = spotPrice * (product.form === 'OUNCE' ? 1 : (product.weight / 31.1)) * (1 + premium);

  return (
    <div className="group relative bg-white rounded-[32px] p-4 card-shadow border border-slate-100 transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-64 w-full rounded-[24px] overflow-hidden bg-slate-50 mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4 glass px-3 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-black text-[#050A14] uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Live Premium
        </div>
      </div>
      
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold heading-font text-[#050A14] group-hover:text-[#D4AF37] transition-colors">{product.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{product.weight}{product.unit} {product.type}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Target Price</p>
            <p className="text-xl font-black text-[#050A14]">
              ${targetPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        <button 
          onClick={() => onSelect(product)}
          className="mt-6 w-full bg-slate-50 group-hover:bg-[#D4AF37] text-[#050A14] group-hover:text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300"
        >
          <Plus className="w-4 h-4" />
          Setup Savings Plan
        </button>
      </div>
    </div>
  );
};
