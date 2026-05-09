'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Wave } from 'react-animated-text';

import Container from '@/components/Container/Container';
import Section from '@/components/Section/Section';
import Heading from '@/components/Heading/Heading';

import { latestRates } from '@/lib/service/exchangeAPI';
import { useCurrencyStore } from '@/lib/store/currencyStore';

import css from './RatesPage.module.css';

const Loader = dynamic(() => import('@/components/Loader/Loader'));
const RatesList = dynamic(() => import('@/components/RatesList/RatesList'));
const Filter = dynamic(() => import('@/components/Filter/Filter'));

export default function RatesPage() {
  const baseCurrency = useCurrencyStore((state) => state.baseCurrency);
  const rates = useCurrencyStore((state) => state.rates);
  const filter = useCurrencyStore((state) => state.filter);
  const isLoading = useCurrencyStore((state) => state.isLoading);
  const isError = useCurrencyStore((state) => state.isError);

  const setRates = useCurrencyStore((state) => state.setRates);
  const setIsLoading = useCurrencyStore((state) => state.setIsLoading);
  const setIsError = useCurrencyStore((state) => state.setIsError);

  useEffect(() => {
    if (!baseCurrency) return;

    const getRates = async () => {
      try {
        setIsLoading(true);
        setIsError(null);

        const data = await latestRates(baseCurrency);

        setRates(data);
      } catch {
        setRates([]);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getRates();
  }, [baseCurrency, setRates, setIsLoading, setIsError]);

  const filteredRates = rates
    .filter(([key]) => key !== baseCurrency && key.toLowerCase().includes(filter.toLowerCase()))
    .map(([key, value]) => ({
      key,
      value: (1 / value).toFixed(2),
    }));

  return (
    <main className={css.main}>
      <Section>
        <Container>
          <Heading
            info
            bottom
            title={
              <Wave
                text={`$ $ $ Current exchange rate for 1 ${baseCurrency || 'USD'} $ $ $`}
                effect="fadeOut"
                effectChange={4.0}
              />
            }
          />

          <Filter />

          {isLoading && <Loader />}

          {filteredRates.length > 0 && <RatesList rates={filteredRates} />}

          {isError && (
            <Heading error title="Something went wrong...😐 We cannot show current rates!" />
          )}
        </Container>
      </Section>
    </main>
  );
}
