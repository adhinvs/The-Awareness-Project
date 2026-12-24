import React from 'react';
import styles from './EmergencyHelp.module.css';

export default function EmergencyHelp() {
  return (
    <aside className={styles.box} aria-label="Emergency help for scam victims in India">
      <p className={styles.title}>Lost money to a scam in India? Call 1930 now.</p>
      <p className={styles.text}>
        Then call your bank on the number printed on your card. The sooner you report, the better the chance of freezing the money.
      </p>
      <div className={styles.actions}>
        <a className={styles.call} href="tel:1930">Call 1930</a>
        <a className={styles.report} href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">
          Report at cybercrime.gov.in
        </a>
      </div>
    </aside>
  );
}
