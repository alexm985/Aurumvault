
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MetalCard } from './components/MetalCard';
import { Dashboard } from './components/Dashboard';
import { AdminPortal } from './components/AdminPortal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { MetalProduct, LedgerEntry, SpotPrices, AdminConfig } from './types';
import { PRODUCTS, MOCK_USER_ID } from './constants';
import { mockDataService } from './services/mockDataService';
import { Info, TrendingUp, Shield, Package, Zap, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'shop' | 'dashboard' | 'admin'>('shop');
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [config, setConfig] = useState<AdminConfig>(mockDataService.getAdminConfig());
  const [spotPrices, setSpotPrices] = useState<SpotPrices | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<MetalProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'info'} | null>(null);

  useEffect(() => {
    const init = async () => {
      const prices = await mockDataService.fetchSpotPrices();
      setSpotPrices(prices);
      setLedger(mockDataService.getLedger());
      setLoading(false);
    };
    init();

    const interval = setInterval(async () => {
      const prices = await mockDataService.fetchSpotPrices();
      setSpotPrices(prices);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const showNotification = (msg: string, type: 'success' | 'info' = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleCreatePlan = (duration: number, monthlyAmount: number) => {
    if (!selectedProduct || !spotPrices) return;

    const currentSpot = spotPrices[selectedProduct.type.toLowerCase() as 'gold' | 'silver'];
    const premium = selectedProduct.type === 'GOLD' ? config.goldPremium : config.silverPremium;
    const unitFactor = selectedProduct.form === 'OUNCE' ? 1 : (selectedProduct.weight / 31.1);
    const targetTotal = currentSpot * unitFactor * (1 + premium);

    const newEntry: LedgerEntry = {
      id: `plan_${Date.now()}`,
      userId: MOCK_USER_ID,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      metalType: selectedProduct.type,
      form: selectedProduct.form,
      weight: selectedProduct.weight,
      durationMonths: duration,
      spotPriceAtStart: currentSpot,
      premiumPercentage: premium,
      targetTotalPrice: targetTotal,
      totalPaid: config.membershipFee,
      status: 'ACTIVE',
      monthlyInstallment: monthlyAmount,
      payments: [{
        id: `pay_${Date.now()}`,
        amount: config.membershipFee,
        date: new Date().toISOString(),
        type: 'MEMBERSHIP_FEE'
      }],
      createdAt: new Date().toISOString()
    };

    const newLedger = [...ledger, newEntry];
    setLedger(newLedger);
    mockDataService.saveLedger(newLedger);
    setSelectedProduct(null);
    setView('dashboard');
    showNotification("Savings plan initiated. Membership activated.", 'success');
  };

  const simulatePayment = (entry: LedgerEntry) => {
    const remaining = entry.targetTotalPrice - entry.totalPaid;
    const paymentAmount = remaining < entry.monthlyInstallment ? remaining : entry.monthlyInstallment;
    
    const updatedEntry: LedgerEntry = {
      ...entry,
      totalPaid: entry.totalPaid + paymentAmount,
      payments: [...entry.payments, {
        id: `pay_${Date.now()}`,
        amount: paymentAmount,
        date: new Date().toISOString(),
        type: 'INSTALLMENT'
      }]
    };

    if (updatedEntry.totalPaid >= entry.targetTotalPrice) {
      updatedEntry.status = 'COMPLETED';
      showNotification(`Goal Reached! ${entry.productName} is ready for delivery.`, 'success');
    } else {
      showNotification(`Processed $${paymentAmount.toLocaleString()} to your vault.`, 'success');
    }

    const newLedger = ledger.map(l => l.id === entry.id ? updatedEntry : l);
    setLedger(newLedger);
    mockDataService.saveLedger(newLedger);
  };

  if (loading || !spotPrices) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050A14]">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold heading-font tracking-widest uppercase text-xs animate-pulse">Syncing with global markets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-[#050A14]">
      <Header view={view} setView={setView} />
      
      {notification && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm animate-in slide-in-from-top duration-500">
          <div className="glass-dark text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${notification.type === 'success' ? 'bg-emerald-500' : 'bg-[#D4AF37]'}`}></div>
            <p className="text-xs font-bold uppercase tracking-widest">{notification.msg}</p>
          </div>
        </div>
      )}

      <main>
        {view === 'shop' && (
          <>
            {/* HERO SECTION */}
            <section className="relative pt-44 pb-32 overflow-hidden bg-[#050A14]">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#D4AF37] rounded-full blur-[180px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[140px]"></div>
              </div>

              <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
                    <TrendingUp className="text-[#D4AF37] w-4 h-4" />
                    <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">
                      Physical Gold & Silver Savings — Live Market Pricing
                    </span>
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black text-white heading-font mb-8 tracking-tighter leading-[0.9] text-balance">
                    Own the future,<br/> 
                    <span className="text-transparent bg-clip-text gold-gradient">Gram by gram.</span>
                  </h1>
                  <p className="text-xl text-slate-400 max-w-2xl mb-12 font-medium leading-relaxed">
                    Aurum Vault is the modern way to accumulate precious metals. Select a plan, stash your savings, and we deliver physical bullion directly to your door once your target is met.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button className="bg-white text-[#050A14] px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-white/5">
                      Explore Metals <ArrowRight className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-4 px-6 border-l border-white/10">
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Live Gold</p>
                        <p className="text-xl font-bold text-white">${spotPrices.gold.toLocaleString()}</p>
                      </div>
                      <div className="w-[1px] h-8 bg-white/10"></div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Live Silver</p>
                        <p className="text-xl font-bold text-white">${spotPrices.silver.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PRODUCT GRID */}
            <section className="container mx-auto px-6 -mt-16 relative z-20 pb-20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {PRODUCTS.map(p => (
                  <MetalCard 
                    key={p.id} 
                    product={p} 
                    spotPrice={p.type === 'GOLD' ? spotPrices.gold : spotPrices.silver} 
                    config={config}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
            </section>

            {/* FEATURES */}
            <section className="py-32 bg-white">
              <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-16">
                  <div className="space-y-6">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center">
                      <Zap className="text-[#D4AF37] w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold heading-font">Dynamic Targets</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">Plans automatically adjust based on live market spot prices. You only pay for the actual value of the metal.</p>
                  </div>
                  <div className="space-y-6">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center">
                      <Shield className="text-[#D4AF37] w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold heading-font">Secured Stashing</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">Your funds are held in specialized trust accounts, accumulating until the final delivery trigger.</p>
                  </div>
                  <div className="space-y-6">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center">
                      <Package className="text-[#D4AF37] w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold heading-font">Auto-Shipment</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">The moment your vault hits the target total, shipping is initiated. No manual intervention required.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {view === 'dashboard' && (
          <Dashboard 
            ledger={ledger.filter(e => e.userId === MOCK_USER_ID)} 
            onTriggerPayment={simulatePayment} 
          />
        )}

        {view === 'admin' && (
          <AdminPortal 
            config={config} 
            ledger={ledger} 
            onSaveConfig={(newConfig) => {
              setConfig(newConfig);
              mockDataService.saveAdminConfig(newConfig);
              showNotification("Global configurations updated.", 'success');
            }} 
          />
        )}
      </main>

      {selectedProduct && spotPrices && (
        <SubscriptionModal 
          product={selectedProduct}
          config={config}
          spotPrices={spotPrices}
          onClose={() => setSelectedProduct(null)}
          onConfirm={handleCreatePlan}
        />
      )}

      <footer className="bg-[#050A14] py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="gold-gradient p-2 rounded-xl">
                  <TrendingUp className="text-white w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold heading-font tracking-tight text-white uppercase">
                  AURUM<span className="text-[#D4AF37]">VAULT</span>
                </h1>
              </div>
              <p className="text-slate-500 max-w-sm font-medium">Professional grade physical asset accumulation platform. Powered by live data and secure logic.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
              <div className="space-y-4">
                <p className="font-black text-white uppercase tracking-widest text-[10px]">Ecosystem</p>
                <ul className="text-slate-400 space-y-3 font-semibold">
                  <li className="hover:text-white cursor-pointer transition-colors">Marketplace</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Vault Security</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Compliance</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="font-black text-white uppercase tracking-widest text-[10px]">Legal</p>
                <ul className="text-slate-400 space-y-3 font-semibold">
                  <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Risk Disclosure</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 text-xs font-bold text-slate-600 uppercase tracking-widest">
            <p>© 2025 Aurum Vault International Ltd.</p>
            <p>Certified Gold & Silver Bullion Custodian</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
