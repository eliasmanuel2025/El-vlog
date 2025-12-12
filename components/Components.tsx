import React from 'react';
import { Package, Category } from '../types';
import { ChevronRight, Wifi, CreditCard, Smartphone } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-3 px-6 rounded-lg font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-vodacom-red text-white shadow-lg shadow-red-200 hover:bg-vodacom-dark",
    secondary: "bg-black text-white hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600",
    outline: "border-2 border-vodacom-red text-vodacom-red bg-transparent hover:bg-red-50 dark:hover:bg-gray-800",
    danger: "bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ 
  children, 
  className = '',
  onClick
}) => (
  <div 
    onClick={onClick}
    className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 ${className} ${onClick ? 'cursor-pointer active:bg-gray-50 dark:active:bg-gray-700' : ''}`}
  >
    {children}
  </div>
);

export const PackageItem: React.FC<{ pkg: Package; onBuy: (pkg: Package) => void }> = ({ pkg, onBuy }) => {
  const isDiamond = pkg.category === Category.DIAMOND;
  
  return (
    <div 
      onClick={() => onBuy(pkg)}
      className={`relative overflow-hidden rounded-xl border p-4 mb-3 transition-all active:scale-[0.98] cursor-pointer
        ${isDiamond 
          ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700 text-white shadow-md' 
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-vodacom-red dark:hover:border-vodacom-red'}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-baseline gap-1">
            <h3 className={`text-2xl font-bold ${isDiamond ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{pkg.data}</h3>
            {isDiamond && <span className="text-xs text-yellow-400 font-bold uppercase tracking-wider">Diamante</span>}
          </div>
          {pkg.description && (
            <p className={`text-xs mt-1 ${isDiamond ? 'text-gray-400' : 'text-gray-500 dark:text-gray-400'}`}>{pkg.description}</p>
          )}
          {!pkg.description && (
            <p className="text-xs text-gray-400 mt-1">{pkg.category}</p>
          )}
        </div>
        <div className="text-right">
          <span className={`block text-lg font-bold ${isDiamond ? 'text-white' : 'text-vodacom-red'}`}>
            {pkg.price} MT
          </span>
          <div className={`mt-2 inline-flex items-center text-xs font-medium px-2 py-1 rounded ${isDiamond ? 'bg-white/10 text-white' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
            Comprar <ChevronRight size={12} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const Header: React.FC<{ 
  title: string; 
  onBack?: () => void;
  rightAction?: React.ReactNode 
}> = ({ title, onBack, rightAction }) => (
  <div className="sticky top-0 z-50 bg-vodacom-red text-white px-4 py-4 shadow-md flex items-center justify-between">
    <div className="flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} className="p-1 -ml-2 rounded-full hover:bg-white/10 transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
        </button>
      )}
      <h1 className="text-lg font-bold tracking-tight">{title}</h1>
    </div>
    {rightAction}
  </div>
);

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-8">
    <div className="w-12 h-12 border-4 border-gray-200 dark:border-gray-700 border-t-vodacom-red rounded-full animate-spin mb-4"></div>
    <p className="text-gray-500 dark:text-gray-400 text-sm animate-pulse">Processando...</p>
  </div>
);