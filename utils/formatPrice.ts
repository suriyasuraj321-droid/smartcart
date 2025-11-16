import { Currency } from '../types';

/**
 * Formats a number into a currency string based on the selected currency.
 * @param price The number to format.
 * @param currency The currency code (e.g., 'USD', 'BDT', 'INR').
 * @returns A formatted currency string.
 */
export const formatPrice = (price: number, currency: Currency): string => {
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };

  // Determine locale for proper formatting.
  let locale = 'en-US'; // Default
  if (currency === 'BDT') locale = 'bn-BD'; // Bengali (Bangladesh) for Taka
  if (currency === 'INR') locale = 'en-IN'; // English (India) for Rupee

  try {
    return new Intl.NumberFormat(locale, options).format(price);
  } catch (error) {
    console.error('Error formatting price:', error);
    // Fallback to a simple format if Intl fails
    return `${currency} ${price.toFixed(2)}`;
  }
};
