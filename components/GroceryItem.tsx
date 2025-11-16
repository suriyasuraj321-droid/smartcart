import React from 'react';
import { motion } from 'framer-motion';
import { Currency, GroceryItemType } from '../types';
import { formatPrice } from '../utils/formatPrice';
import TrashIcon from './icons/TrashIcon';

interface GroceryItemProps {
  item: GroceryItemType;
  currency: Currency;
  onTogglePurchased: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

const GroceryItem: React.FC<GroceryItemProps> = ({ item, currency, onTogglePurchased, onDeleteItem }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, x: 100, transition: { duration: 0.3 } }
  };

  return (
    <motion.li
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.07)" }}
      className={`flex items-center justify-between bg-secondary dark:bg-slate-800 p-4 rounded-lg shadow-soft transition-opacity duration-300 ${
        item.purchased ? 'opacity-60' : 'opacity-100'
      }`}
    >
      <div className="flex items-center flex-grow gap-4">
        <input
          type="checkbox"
          checked={item.purchased}
          onChange={() => onTogglePurchased(item.id)}
          className="form-checkbox h-5 w-5 text-highlight bg-accent dark:bg-slate-700 border-gray-300 dark:border-slate-500 rounded focus:ring-highlight cursor-pointer flex-shrink-0"
        />
        <div className="flex-grow">
          <span
            className={`text-lg transition-all ${
              item.purchased ? 'line-through text-text-secondary dark:text-slate-500' : 'text-text-primary dark:text-slate-100'
            }`}
          >
            {item.name}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-semibold text-text-primary dark:text-slate-100">{formatPrice(item.price, currency)}</span>
        <button
          onClick={() => onDeleteItem(item.id)}
          className="text-text-secondary dark:text-slate-400 hover:text-danger dark:hover:text-danger transition-colors duration-200 p-2 rounded-full"
          aria-label={`Delete ${item.name}`}
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </motion.li>
  );
};

export default GroceryItem;
