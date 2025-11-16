import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface InputBarProps {
  onAddItem: (name: string, price: number) => void;
}

const InputBar: React.FC<InputBarProps> = ({ onAddItem }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(price);
    const priceNumber = isNaN(parsed) || parsed < 0 ? 0 : parsed;

    if (!name.trim()) {
      setError('Item name cannot be empty.');
      return;
    }

    onAddItem(name.trim(), priceNumber);
    setName('');
    setPrice('');
    setError(null);
  };

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <form onSubmit={handleSubmit} className="p-4 bg-secondary dark:bg-slate-800 rounded-lg shadow-soft dark:shadow-2xl mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
            className="flex-grow bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-shadow"
            aria-label="Product name"
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            step="0.01"
            min="0"
            className="w-full sm:w-28 bg-primary dark:bg-slate-700 dark:text-slate-200 border border-accent dark:border-slate-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent transition-shadow"
            aria-label="Price"
          />
          <button
            type="submit"
            className="bg-highlight text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition-colors duration-300"
          >
            Add
          </button>
        </div>
        {error && <p className="text-danger text-sm mt-2">{error}</p>}
      </form>
    </motion.div>
  );
};

export default InputBar;