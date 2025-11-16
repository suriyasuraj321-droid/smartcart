import React from 'react';
import { Currency, GroceryItemType } from '../types';
import { formatPrice } from '../utils/formatPrice';
import TrashIcon from './icons/TrashIcon';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: GroceryItemType[];
  currency: Currency;
  onClearHistory: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, items, currency, onClearHistory }) => {
  if (!isOpen) return null;

  const getTime = (d?: string) => (d ? new Date(d).getTime() : 0);
  const sortedHistory = [...items].sort((a, b) => getTime(b.purchaseDate) - getTime(a.purchaseDate));

  const locale = currency === 'BDT' ? 'bn-BD' : currency === 'INR' ? 'en-IN' : 'en-US';

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex justify-center items-center"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-secondary dark:bg-slate-800 rounded-lg p-6 w-full max-w-md mx-4 shadow-lg flex flex-col"
        style={{ maxHeight: '80vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-text-primary dark:text-slate-100 mb-4 flex-shrink-0">Purchase History</h2>
        
        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
          {sortedHistory.length === 0 ? (
            <p className="text-text-secondary dark:text-slate-400 text-center py-8">Your purchase history is empty.</p>
          ) : (
            <ul className="space-y-3">
              {sortedHistory.map(item => (
                <li key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-primary dark:bg-slate-700 p-3 rounded-md">
                  <div>
                    <span className="text-text-primary dark:text-slate-200 font-medium">{item.name}</span>
                    {item.purchaseDate && (
                      <p className="text-xs text-text-secondary dark:text-slate-400 mt-1">
                        {new Date(item.purchaseDate).toLocaleDateString(locale, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold text-text-secondary dark:text-slate-300 mt-2 sm:mt-0 self-end sm:self-center">
                    {formatPrice(item.price, currency)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-accent dark:border-slate-700 flex-shrink-0">
          <button
            onClick={onClose}
            className="bg-accent text-text-secondary dark:bg-slate-700 dark:text-slate-300 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 dark:hover:bg-slate-600 transition-colors"
          >
            Close
          </button>
          {items.length > 0 && (
            <button
              onClick={onClearHistory}
              className="bg-danger text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <TrashIcon className="w-4 h-4" />
              Clear History
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;