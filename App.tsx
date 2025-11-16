import React, { useState, useMemo } from 'react';
import { Currency, GroceryItemType } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import useTheme from './hooks/useTheme';
import useCurrency from './hooks/useCurrency';

import Header from './components/Header';
import InputBar from './components/InputBar';
import GroceryList from './components/GroceryList';
import SummaryBar from './components/SummaryBar';
import ConfirmationModal from './components/ConfirmationModal';
import HistoryModal from './components/HistoryModal';
import Toast from './components/Toast';
import AccountBar from './components/AccountBar';

const App: React.FC = () => {
  const [groceries, setGroceries] = useLocalStorage<GroceryItemType[]>('groceryList', []);
  const [purchaseHistory, setPurchaseHistory] = useLocalStorage<GroceryItemType[]>('purchaseHistory', []);
  
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [toast, setToast] = useState({ message: '', isVisible: false });
  const [confirmModalState, setConfirmModalState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });
  
  const [theme, toggleTheme] = useTheme();
  const [currency, setCurrency] = useCurrency();

  // Function to show a toast message
  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
  };

  // Add a new grocery item with name and price
  const addItem = (name: string, price: number) => {
    const newItem: GroceryItemType = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Date.now().toString(),
      name,
      price,
      purchased: false,
    };
    setGroceries(prevItems => [newItem, ...prevItems]);
    showToast(`Added "${name}"`);
  };

  // Toggle the 'purchased' status of an item
  const togglePurchased = (id: string) => {
    setGroceries(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    );
  };

  // Delete an item from the list
  const deleteItem = (id: string) => {
    const itemToDelete = groceries.find(item => item.id === id);
    if (itemToDelete) {
        setGroceries(prevItems => prevItems.filter(item => item.id !== id));
        showToast(`Deleted "${itemToDelete.name}"`);
    }
  };
  
  // Close confirmation modal
  const closeConfirmModal = () => {
    setConfirmModalState({ ...confirmModalState, isOpen: false });
  };

  // Open confirmation modal to clear the active list
  const handleClearList = () => {
    setConfirmModalState({
      isOpen: true,
      title: 'Clear All Items',
      message: 'This will move purchased items to your history and delete unpurchased ones. Are you sure?',
      onConfirm: () => confirmClearList(),
    });
  };

  // Perform clear after confirmation
  const confirmClearList = () => {
    const purchasedItems = groceries.filter(item => item.purchased);
    
    // Add the current date to items being archived
    const itemsToArchive = purchasedItems.map(item => ({
      ...item,
      purchaseDate: new Date().toISOString(),
    }));

    // Use a Set to avoid duplicates based on item 'id'
    const historyIds = new Set(purchaseHistory.map(item => item.id));
    const newHistoryItems = itemsToArchive.filter(item => !historyIds.has(item.id));
    
    setPurchaseHistory(prevHistory => [...newHistoryItems, ...prevHistory]);
    setGroceries([]);
    closeConfirmModal();
    showToast('List cleared and purchased items saved.');
  };

  // Open confirmation modal to clear purchase history
  const handleClearHistory = () => {
    // Hide history modal before showing confirmation
    setShowHistoryModal(false);
    setConfirmModalState({
      isOpen: true,
      title: 'Clear Purchase History',
      message: 'Are you sure you want to permanently delete all saved items? This cannot be undone.',
      onConfirm: () => confirmClearHistory(),
    });
  };
  
  // Perform history clear after confirmation
  const confirmClearHistory = () => {
    setPurchaseHistory([]);
    closeConfirmModal();
    showToast('Purchase history cleared.');
  };


  // Memoized calculations for costs
  const totalCost = useMemo(() => {
    return groceries.reduce((sum, item) => sum + item.price, 0);
  }, [groceries]);
  
  const purchasedCost = useMemo(() => {
    return groceries.filter(item => item.purchased).reduce((sum, item) => sum + item.price, 0);
  }, [groceries]);

  const remainingCost = totalCost - purchasedCost;

  // Sort items: unpurchased first, then purchased
  const sortedGroceries = useMemo(() => {
    return [...groceries].sort((a, b) => {
      if (a.purchased === b.purchased) {
        return 0;
      }
      return a.purchased ? 1 : -1;
    });
  }, [groceries]);

  return (
    <div className="min-h-screen font-sans">
      <main className="container mx-auto max-w-xl p-4">
        <Header 
          theme={theme} 
          onToggleTheme={toggleTheme} 
          onShowHistory={() => setShowHistoryModal(true)}
          currency={currency}
          onSetCurrency={setCurrency}
        />
        <InputBar onAddItem={addItem} />
        <GroceryList
          items={sortedGroceries}
          onTogglePurchased={togglePurchased}
          onDeleteItem={deleteItem}
          currency={currency}
        />
        <SummaryBar 
          total={totalCost}
          purchased={purchasedCost}
          remaining={remainingCost}
          onClearAll={handleClearList}
          itemCount={groceries.length}
          currency={currency}
        />
      </main>

      <HistoryModal 
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        items={purchaseHistory}
        onClearHistory={handleClearHistory}
        currency={currency}
      />

      <ConfirmationModal
        isOpen={confirmModalState.isOpen}
        onClose={closeConfirmModal}
        onConfirm={confirmModalState.onConfirm}
        title={confirmModalState.title}
        message={confirmModalState.message}
      />

      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onHide={() => setToast({ ...toast, isVisible: false })}
      />
      <AccountBar />
    </div>
  );
};

export default App;