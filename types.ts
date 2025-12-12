export enum Category {
  DAILY = 'Diários',
  PREMIUM_3DAYS = 'Premium 3 Dias',
  WEEKLY_BASIC = 'Semanais Básicos',
  WEEKLY_PREMIUM = 'Semanais Premium',
  DIAMOND = 'Diamante Mensal'
}

export interface Package {
  id: string;
  data: string; // e.g., "300MB" or "11GB"
  price: number;
  category: Category;
  description?: string; // For Diamond packages
}

export enum PaymentMethod {
  MPESA = 'M-Pesa',
  EMOLA = 'E-Mola (Movitel)',
  CARD = 'Cartão Bancário'
}

export interface Transaction {
  id: string;
  date: string; // ISO String
  packageName: string;
  amount: number;
  method: PaymentMethod;
  status: 'Success' | 'Pending' | 'Failed';
}

export interface User {
  name: string;
  surname: string;
  phone: string;
  password?: string; // In a real app, this would be hashed
}

export type Language = 'pt' | 'en' | 'fr';

export type Theme = 'light' | 'dark';

export type ViewState = 'HOME' | 'PACKAGES' | 'PAYMENT' | 'HISTORY' | 'SUPPORT' | 'ADMIN';