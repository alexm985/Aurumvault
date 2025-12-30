
import React from 'react';
import { Coins, LayoutDashboard, Settings, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  view: 'shop' | 'dashboard' | 'admin';
  setView: (view: 'shop' | 'dashboard' | 'admin') => void;
}

export const Header: React.FC<HeaderProps> = ({ view, setView }) => {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="glass rounded-3xl px-6 md:px-10 py-4 flex items-center justify-between shadow-2xl shadow-black/5 ring-1 ring-black/[0.05]">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('shop')}>
          <div className="gold-gradient p-2 rounded-xl transition-transform group-hover:scale-110 duration-300">
            <Coins className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold heading-font tracking-tight text-[#050A14]">
            AURUM<span className="text-[#D4AF37]">VAULT</span>
          </h1>
        </div>
        
        <nav className="flex items-center gap-2 md:gap-4 bg-slate-100/50 p-1.5 rounded-2xl">
          <button 
            onClick={() => setView('shop')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 text-sm font-semibold ${view === 'shop' ? 'bg-white text-[#050A14] shadow-sm' : 'text-slate-500 hover:text-[#050A14]'}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Store</span>
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 text-sm font-semibold ${view === 'dashboard' ? 'bg-white text-[#050A14] shadow-sm' : 'text-slate-500 hover:text-[#050A14]'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Vault</span>
          </button>
          <button 
            onClick={() => setView('admin')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 text-sm font-semibold ${view === 'admin' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-[#050A14]'}`}
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Portal</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
