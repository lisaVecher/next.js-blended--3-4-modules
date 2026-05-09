'use client';

import { FormEvent } from 'react';
import { RiExchangeDollarFill } from 'react-icons/ri';

import { exchangeCurrency } from '@/lib/service/exchangeAPI';
import { useCurrencyStore } from '@/lib/store/currencyStore';

import styles from './ExchangeForm.module.css';

export default function ExchangeForm() {
  const setExchangeInfo = useCurrencyStore((state) => state.setExchangeInfo);
  const setIsLoading = useCurrencyStore((state) => state.setIsLoading);
  const setIsError = useCurrencyStore((state) => state.setIsError);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const currency = formData.get('currency');

    if (typeof currency !== 'string') return;

    const [amount, from, , to] = currency.trim().split(' ');

    try {
      setIsLoading(true);
      setIsError(null);
      setExchangeInfo(null);

      const data = await exchangeCurrency({
        amount: Number(amount),
        from: from.toUpperCase(),
        to: to.toUpperCase(),
      });

      setExchangeInfo(data);
      form.reset();
    } catch {
      setExchangeInfo(null);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <button className={styles.button} type="submit">
        <RiExchangeDollarFill className={styles.icon} />
      </button>

      <input
        type="text"
        pattern="^\d+(\.\d{1,2})?\s[a-zA-Z]{3}\sin\s[a-zA-Z]{3}$"
        placeholder="15 USD in UAH"
        title="Request format 15 USD in UAH"
        className={styles.input}
        name="currency"
        required
      />
    </form>
  );
}
