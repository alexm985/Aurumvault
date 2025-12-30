
import { LedgerEntry, AdminConfig, SpotPrices } from '../types';
import { INITIAL_ADMIN_CONFIG } from '../constants';

const LEDGER_KEY = 'aurum_vault_ledger';
const CONFIG_KEY = 'aurum_vault_config';

export const mockDataService = {
  getLedger: (): LedgerEntry[] => {
    const data = localStorage.getItem(LEDGER_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveLedger: (ledger: LedgerEntry[]) => {
    localStorage.setItem(LEDGER_KEY, JSON.stringify(ledger));
  },

  getAdminConfig: (): AdminConfig => {
    const data = localStorage.getItem(CONFIG_KEY);
    return data ? JSON.parse(data) : INITIAL_ADMIN_CONFIG;
  },

  saveAdminConfig: (config: AdminConfig) => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  },

  fetchSpotPrices: async (): Promise<SpotPrices> => {
    // Simulating API call to Kitco/MetalPrice
    return {
      gold: 2350 + (Math.random() * 20 - 10), // Fluctuation
      silver: 28.5 + (Math.random() * 2 - 1),
      lastUpdated: new Date().toISOString(),
    };
  }
};
