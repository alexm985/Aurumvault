
export type MetalType = 'GOLD' | 'SILVER';
export type ProductForm = 'COIN' | 'OUNCE';
export type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'SHIPPED';

export interface MetalProduct {
  id: string;
  name: string;
  type: MetalType;
  form: ProductForm;
  weight: number; // in grams for coins, usually 31.1 for ounces
  unit: 'g' | 'oz';
  image: string;
}

export interface SpotPrices {
  gold: number;
  silver: number;
  lastUpdated: string;
}

export interface AdminConfig {
  goldPremium: number; // e.g., 0.25 for 25%
  silverPremium: number;
  membershipFee: number;
}

export interface LedgerEntry {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  metalType: MetalType;
  form: ProductForm;
  weight: number;
  durationMonths: number;
  spotPriceAtStart: number;
  premiumPercentage: number;
  targetTotalPrice: number;
  totalPaid: number;
  status: SubscriptionStatus;
  monthlyInstallment: number;
  payments: PaymentHistory[];
  createdAt: string;
}

export interface PaymentHistory {
  id: string;
  amount: number;
  date: string;
  type: 'INSTALLMENT' | 'MEMBERSHIP_FEE';
}
