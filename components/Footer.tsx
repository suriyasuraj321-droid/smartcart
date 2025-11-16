
import React from 'react';
import { GroceryItemType } from '../types';

interface FooterProps {
  items: GroceryItemType[];
  onClearAll: () => void;
}

const Footer: React.FC<FooterProps> = ({ items, onClearAll }) => {
  const totalItems = items.length;
  const purchasedItems = items.filter(item => item.purchased).length;

  if (totalItems === 0) {
    return null;
  }

  return (
    <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between text-text-secondary gap-4">
      <p>
        You have <span className="font-bold text-text-primary">{totalItems}</span> items (
        <span className="font-bold text-highlight">{purchasedItems}</span> purchased)
      </p>
      <button
        onClick={onClearAll}
        className="bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors duration-300"
      >
        Clear All Items
      </button>
    </footer>
  );
};

export default Footer;
