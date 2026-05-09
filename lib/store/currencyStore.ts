// lib\stores\currencyStore.ts
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ExchangeInfo = {
  to: string;
  from: string;
  amount: number;
  rate: number;
  result: number;
};

type RateItem = [string, number];

type CurrencyState = {
  baseCurrency: string;
  exchangeInfo: ExchangeInfo | null;
  isLoading: boolean;
  isError: boolean | null;
  rates: RateItem[];
  filter: string;
  hasHydrated: boolean;

  setBaseCurrency: (currency: string) => void;
  setExchangeInfo: (info: ExchangeInfo | null) => void;
  setIsLoading: (value: boolean) => void;
  setIsError: (value: boolean | null) => void;
  setRates: (rates: RateItem[]) => void;
  setFilter: (value: string) => void;
  setHasHydrated: (state: boolean) => void;
};

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      baseCurrency: '',

      exchangeInfo: null,

      isLoading: false,

      isError: null,

      rates: [],

      filter: '',

      hasHydrated: false,

      setBaseCurrency: (currency) =>
        set({
          baseCurrency: currency,
        }),

      setExchangeInfo: (info) =>
        set({
          exchangeInfo: info,
        }),

      setIsLoading: (value) =>
        set({
          isLoading: value,
        }),

      setIsError: (value) =>
        set({
          isError: value,
        }),

      setRates: (rates) =>
        set({
          rates,
        }),

      setFilter: (value) =>
        set({
          filter: value,
        }),

      setHasHydrated: (state) =>
        set({
          hasHydrated: state,
        }),
    }),
    {
      name: 'currency-storage',

      partialize: (state) => ({
        baseCurrency: state.baseCurrency,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
