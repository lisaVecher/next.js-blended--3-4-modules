'use client';

import dynamic from 'next/dynamic';

import Section from '@/components/Section/Section';
import Container from '@/components/Container/Container';
import Heading from '@/components/Heading/Heading';
import GeolocationChecker from '@/components/GeolocationChecker/GeolocationChecker';

import { useCurrencyStore } from '@/lib/store/currencyStore';

import css from './page.module.css';

const ExchangeForm = dynamic(() => import('@/components/ExchangeForm/ExchangeForm'));

const ExchangeInfo = dynamic(() => import('@/components/ExchangeInfo/ExchangeInfo'));

const Loader = dynamic(() => import('@/components/Loader/Loader'));

export default function Home() {
  const exchangeInfo = useCurrencyStore((state) => state.exchangeInfo);

  const isLoading = useCurrencyStore((state) => state.isLoading);

  const isError = useCurrencyStore((state) => state.isError);

  return (
    <main className={css.main}>
      <GeolocationChecker />

      <Section>
        <Container>
          <Heading info title="What currencies do you want to exchange?🙂" />

          <ExchangeForm />

          {isLoading && <Loader />}

          {exchangeInfo && (
            <ExchangeInfo
              amount={exchangeInfo.amount}
              from={exchangeInfo.from}
              to={exchangeInfo.to}
              rate={exchangeInfo.rate}
              result={exchangeInfo.result}
            />
          )}

          {isError && (
            <Heading
              error
              title="Something went wrong...😐 Check the data validity and try again!"
            />
          )}
        </Container>
      </Section>
    </main>
  );
}
