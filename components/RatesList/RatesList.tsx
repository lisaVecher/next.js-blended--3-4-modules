import styles from './RatesList.module.css';

type Rate = {
  key: string;
  value: string;
};

type RatesListProps = {
  rates: Rate[];
};

export default function RatesList({ rates }: RatesListProps) {
  return (
    <ul className={styles.list}>
      {rates.map(({ key, value }) => (
        <li className={styles.item} key={key}>
          <p className={styles.text}>
            1 {key} = {value}
          </p>
        </li>
      ))}
    </ul>
  );
}
