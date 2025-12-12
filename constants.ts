import { Category, Package } from './types';

// Helper to generate IDs
const generateId = (prefix: string, index: number) => `${prefix}-${index}`;

export const PACKAGES: Package[] = [
  // --- PACOTES DIÁRIOS ---
  { data: '300MB', price: 5, category: Category.DAILY },
  { data: '600MB', price: 10, category: Category.DAILY },
  { data: '730MB', price: 13, category: Category.DAILY },
  { data: '800MB', price: 15, category: Category.DAILY },
  { data: '1024MB', price: 17, category: Category.DAILY },
  { data: '1100MB', price: 18, category: Category.DAILY },
  { data: '1200MB', price: 20, category: Category.DAILY },
  { data: '1700MB', price: 29, category: Category.DAILY },
  { data: '2048MB', price: 34, category: Category.DAILY },
  { data: '2100MB', price: 37, category: Category.DAILY },
  { data: '2200MB', price: 40, category: Category.DAILY },
  { data: '2700MB', price: 48, category: Category.DAILY },
  { data: '3072MB', price: 51, category: Category.DAILY },
  { data: '4096MB', price: 68, category: Category.DAILY },
  { data: '4350MB', price: 75, category: Category.DAILY },
  { data: '5120MB', price: 85, category: Category.DAILY },
  { data: '6144MB', price: 102, category: Category.DAILY },
  { data: '7168MB', price: 119, category: Category.DAILY },
  { data: '8192MB', price: 136, category: Category.DAILY },
  { data: '9144MB', price: 153, category: Category.DAILY },
  { data: '10240MB', price: 170, category: Category.DAILY },

  // --- PACOTES PREMIUM (3 Dias) ---
  { data: '2000MB', price: 44, category: Category.PREMIUM_3DAYS },
  { data: '3000MB', price: 66, category: Category.PREMIUM_3DAYS },
  { data: '4000MB', price: 88, category: Category.PREMIUM_3DAYS },
  { data: '5000MB', price: 109, category: Category.PREMIUM_3DAYS },
  { data: '6000MB', price: 133, category: Category.PREMIUM_3DAYS },
  { data: '7000MB', price: 149, category: Category.PREMIUM_3DAYS },
  { data: '10000MB', price: 219, category: Category.PREMIUM_3DAYS },

  // --- SEMANAIS BÁSICOS (5 Dias) ---
  { data: '1700MB', price: 45, category: Category.WEEKLY_BASIC },
  { data: '2900MB', price: 80, category: Category.WEEKLY_BASIC },
  { data: '3400MB', price: 110, category: Category.WEEKLY_BASIC },
  { data: '5500MB', price: 150, category: Category.WEEKLY_BASIC },
  { data: '7800MB', price: 200, category: Category.WEEKLY_BASIC },
  { data: '11400MB', price: 300, category: Category.WEEKLY_BASIC },

  // --- SEMANAIS PREMIUM (15 Dias) ---
  { data: '3000MB', price: 100, category: Category.WEEKLY_PREMIUM },
  { data: '5000MB', price: 149, category: Category.WEEKLY_PREMIUM },
  { data: '8000MB', price: 201, category: Category.WEEKLY_PREMIUM },
  { data: '10000MB', price: 231, category: Category.WEEKLY_PREMIUM },
  { data: '20000MB', price: 352, category: Category.WEEKLY_PREMIUM },

  // --- PACOTES DIAMANTE MENSAIS ---
  { 
    data: '11GB', 
    price: 460, 
    category: Category.DIAMOND,
    description: 'Chamadas + SMS ilimitadas'
  },
  { 
    data: '24GB', 
    price: 820, 
    category: Category.DIAMOND,
    description: 'Chamadas + SMS ilimitadas'
  },
  { 
    data: '50GB', 
    price: 1550, 
    category: Category.DIAMOND,
    description: 'Chamadas + SMS ilimitadas'
  },
  { 
    data: '100GB', 
    price: 2250, 
    category: Category.DIAMOND,
    description: 'Chamadas + SMS ilimitadas'
  },
].map((pkg, index) => ({ ...pkg, id: generateId('pkg', index) }));