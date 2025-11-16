import React from 'react';
import { Currency } from '../types';
import { formatPrice } from '../utils/formatPrice';

interface SummaryBarProps {
  total: number;
  purchased: number;
  remaining: number;
  onClearAll: () => void;
  itemCount: number;
  currency: Currency;
}

const SummaryBar: React.FC<SummaryBarProps> = ({ total, purchased, remaining, onClearAll, itemCount, currency }) => {
  if (itemCount === 0) {
    return null;
  }

  return (
    <footer className="mt-8 p-4 bg-secondary dark:bg-slate-800 rounded-lg shadow-soft">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mb-4">
        <div>
          <p className="text-sm text-text-secondary dark:text-slate-400">Total</p>
          <p className="text-xl font-bold text-text-primary dark:text-slate-100">{formatPrice(total, currency)}</p>
        </div>
        <div>
          <p className="text-sm text-text-secondary dark:text-slate-400">Purchased</p>
          <p className="text-xl font-bold text-green-500">{formatPrice(purchased, currency)}</p>
        </div>
        <div>
          <p className="text-sm text-text-secondary dark:text-slate-400">Remaining</p>
          <p className="text-xl font-bold text-yellow-500">{formatPrice(remaining, currency)}</p>
        </div>
      </div>
      <div className="border-t border-accent dark:border-slate-700 pt-4 mt-2">
        <button
          onClick={onClearAll}
          className="w-full bg-danger text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors duration-300"
        >
          Clear All Items
        </button>
      </div>
    </footer>
  );
};

export default SummaryBar;
