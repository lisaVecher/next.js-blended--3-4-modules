'use client';

import Select, { SingleValue } from 'react-select';

import symbols from '@/data/symbols.json';
import { useCurrencyStore } from '@/lib/store/currencyStore';

import './SelectRates.module.css';
import styles from './SelectRates.module.css';

type OptionType = {
  label: string;
  value: string;
};

type SelectRatesProps = {
  baseCurrency: string;
};

export default function SelectRates({ baseCurrency }: SelectRatesProps) {
  const setBaseCurrency = useCurrencyStore((state) => state.setBaseCurrency);

  const handleChange = (selectedOption: SingleValue<OptionType>) => {
    if (!selectedOption) return;

    setBaseCurrency(selectedOption.value);
  };

  return (
    <div className={styles.box}>
      <p className={styles.text}>Your base currency:&nbsp;</p>

      <Select
        className={styles.select}
        classNamePrefix="react-select"
        value={{
          label: baseCurrency,
          value: baseCurrency,
        }}
        options={symbols as OptionType[]}
        isSearchable
        onChange={handleChange}
      />
    </div>
  );
}
