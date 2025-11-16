import useLocalStorage from './useLocalStorage';
import { Currency } from '../types';

function useCurrency(): [Currency, (currency: Currency) => void] {
  const [currency, setCurrency] = useLocalStorage<Currency>('currency', 'USD');

  // The 'setCurrency' function from useLocalStorage already handles persistence.
  return [currency, setCurrency];
}

export default useCurrency;
