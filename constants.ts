
import { MetalProduct, AdminConfig } from './types';

export const PRODUCTS: MetalProduct[] = [
  { id: 'g1', name: '5g Gold Coin', type: 'GOLD', form: 'COIN', weight: 5, unit: 'g', image: 'https://picsum.photos/seed/gold5g/400/400' },
  { id: 'g2', name: '10g Gold Coin', type: 'GOLD', form: 'COIN', weight: 10, unit: 'g', image: 'https://picsum.photos/seed/gold10g/400/400' },
  { id: 'g3', name: '1oz Gold Bar', type: 'GOLD', form: 'OUNCE', weight: 31.1, unit: 'oz', image: 'https://picsum.photos/seed/goldoz/400/400' },
  { id: 's1', name: '15g Silver Coin', type: 'SILVER', form: 'COIN', weight: 15, unit: 'g', image: 'https://picsum.photos/seed/silver15/400/400' },
  { id: 's2', name: '1oz Silver Round', type: 'SILVER', form: 'OUNCE', weight: 31.1, unit: 'oz', image: 'https://picsum.photos/seed/silveroz/400/400' },
];

export const INITIAL_ADMIN_CONFIG: AdminConfig = {
  goldPremium: 0.25,
  silverPremium: 0.15,
  membershipFee: 20,
};

export const MOCK_USER_ID = "user_777";
