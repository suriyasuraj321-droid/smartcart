import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Currency, GroceryItemType } from '../types';
import GroceryItem from './GroceryItem';

interface GroceryListProps {
  items: GroceryItemType[];
  currency: Currency;
  onTogglePurchased: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

const GroceryList: React.FC<GroceryListProps> = ({ items, currency, onTogglePurchased, onDeleteItem }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 px-4 bg-secondary dark:bg-slate-800 rounded-lg shadow-soft">
        <p className="text-text-secondary dark:text-slate-400 text-lg">Your grocery list is empty.</p>
        <p className="text-text-secondary dark:text-slate-400">Add an item to get started!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence>
        {items.map(item => (
          <GroceryItem
            key={item.id}
            item={item}
            currency={currency}
            onTogglePurchased={onTogglePurchased}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
};

export default GroceryList;
