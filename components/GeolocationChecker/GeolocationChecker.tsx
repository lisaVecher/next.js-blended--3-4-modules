'use client';

import { useEffect } from 'react';

import { getUserInfo } from '@/lib/opencagedataApi';
import { useCurrencyStore } from '@/lib/store/currencyStore';

export default function GeolocationChecker() {
  const baseCurrency = useCurrencyStore((state) => state.baseCurrency);

  const setBaseCurrency = useCurrencyStore((state) => state.setBaseCurrency);

  const hasHydrated = useCurrencyStore((state) => state.hasHydrated);

  useEffect(() => {
    if (!hasHydrated || baseCurrency) return;

    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    const success = async ({ coords }: GeolocationPosition) => {
      try {
        const data = await getUserInfo({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });

        const currency = data.results[0].annotations.currency.iso_code;

        setBaseCurrency(currency);
      } catch {
        setBaseCurrency('USD');
      }
    };

    const error = () => {
      setBaseCurrency('USD');
    };

    navigator.geolocation.getCurrentPosition(success, error, options);
  }, [baseCurrency, hasHydrated, setBaseCurrency]);

  return null;
}
