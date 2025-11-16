
import React, { useState, useRef, useEffect } from 'react';
import { Currency } from '../types';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';
import HistoryIcon from './icons/HistoryIcon';
import CurrencyIcon from './icons/CurrencyIcon';

interface HeaderProps {
  theme: 'light' | 'dark';
  currency: Currency;
  onToggleTheme: () => void;
  onShowHistory: () => void;
  onSetCurrency: (currency: Currency) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, currency, onToggleTheme, onShowHistory, onSetCurrency }) => {
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currencies: { code: Currency, name: string }[] = [
    { code: 'USD', name: 'USD - Dollar' },
    { code: 'BDT', name: 'BDT - Taka' },
    { code: 'INR', name: 'INR - Rupee' },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCurrencySelect = (c: Currency) => {
    onSetCurrency(c);
    setIsCurrencyOpen(false);
  }

  return (
    <header className="flex justify-between items-center my-8">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-highlight">
          SmartCart
        </h1>
        <p className="text-text-secondary dark:text-slate-400 mt-2">Add items and track your spending</p>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Currency Icon with Dropdown & Tooltip */}
        <div className="relative" ref={dropdownRef}>
          <div className="relative group">
            <button
              onClick={() => setIsCurrencyOpen(prev => !prev)}
              className="p-2 rounded-full bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 hover:text-highlight dark:hover:text-highlight transition-colors duration-300"
              aria-label="Change currency"
            >
              <CurrencyIcon className="w-[18px] h-[18px]" />
            </button>
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-700 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
              Change Currency
              <svg className="absolute text-slate-700 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255">
                  <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
              </svg>
            </div>
          </div>
          {isCurrencyOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-secondary dark:bg-slate-800 rounded-lg shadow-lift z-10 border border-accent dark:border-slate-700">
              <ul>
                {currencies.map(c => (
                  <li key={c.code}>
                    <button 
                      onClick={() => handleCurrencySelect(c.code)}
                      className={`w-full text-left px-4 py-2 text-text-primary dark:text-slate-200 hover:bg-accent dark:hover:bg-slate-700 ${currency === c.code ? 'font-bold text-highlight' : ''}`}
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* History Icon with Tooltip */}
        <div className="relative group">
          <button
            onClick={onShowHistory}
            className="p-2 rounded-full bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 hover:text-highlight dark:hover:text-highlight transition-colors duration-300"
            aria-label="Show purchase history"
          >
            <HistoryIcon className="w-[18px] h-[18px]" />
          </button>
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-700 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
            View History
            <svg className="absolute text-slate-700 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255">
              <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
            </svg>
          </div>
        </div>

        {/* Theme Toggle Icon with Tooltip */}
        <div className="relative group">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-accent dark:bg-slate-700 text-text-secondary dark:text-slate-300 hover:text-highlight dark:hover:text-highlight transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="w-[18px] h-[18px]" /> : <SunIcon className="w-[18px] h-[18px]" />}
          </button>
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-700 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
            {theme === 'light' ? 'Enable Dark Mode' : 'Enable Light Mode'}
            <svg className="absolute text-slate-700 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255">
              <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
