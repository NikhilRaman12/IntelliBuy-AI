import { Currency, CurrencyConfig } from '../types';

export const CURRENCY_CONFIGS: Record<Currency, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    rateToUSD: 85, // 1 USD = 85 INR approximately
    format: (amountInUSD: number) => {
      const inr = Math.round(amountInUSD * 85);
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(inr);
    }
  },
  USD: {
    code: 'USD',
    symbol: '$',
    rateToUSD: 1,
    format: (amountInUSD: number) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(amountInUSD);
    }
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    rateToUSD: 0.92,
    format: (amountInUSD: number) => {
      const eur = Math.round(amountInUSD * 0.92);
      return new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }).format(eur);
    }
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    rateToUSD: 0.78,
    format: (amountInUSD: number) => {
      const gbp = Math.round(amountInUSD * 0.78);
      return new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP',
        maximumFractionDigits: 0,
      }).format(gbp);
    }
  }
};

export function convertUSDToCurrency(amountInUSD: number, targetCurrency: Currency): number {
  const rate = CURRENCY_CONFIGS[targetCurrency]?.rateToUSD || 1;
  return Math.round(amountInUSD * rate);
}

export function convertCurrencyToUSD(amountInLocal: number, fromCurrency: Currency): number {
  const rate = CURRENCY_CONFIGS[fromCurrency]?.rateToUSD || 1;
  return Math.round(amountInLocal / rate);
}

export function formatPrice(amountInUSD: number, currency: Currency): string {
  const config = CURRENCY_CONFIGS[currency] || CURRENCY_CONFIGS.USD;
  return config.format(amountInUSD);
}

/**
 * Detect currency from string or symbols
 */
export function detectCurrency(text: string): Currency {
  if (text.includes('₹') || /inr|rupee|rs\.?|lakh|crore/i.test(text)) {
    return 'INR';
  }
  if (text.includes('€') || /eur|euro/i.test(text)) {
    return 'EUR';
  }
  if (text.includes('£') || /gbp|pound/i.test(text)) {
    return 'GBP';
  }
  return 'USD';
}
