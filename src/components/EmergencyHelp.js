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

// The same box for any other kind of help. actions: [[label, href]], the most urgent first. Children: one or two short sentences.
export function HelpBox({title, actions, children}) {
  return (
    <aside className={styles.box} aria-label="Where to get help">
      <p className={styles.title}>{title}</p>
      <div className={styles.text}>{children}</div>
      <div className={styles.actions}>
        {actions.map(([label, href], i) => (
          <a key={href} className={i ? styles.report : styles.call} href={href} {...(/^http/.test(href) && {target: '_blank', rel: 'noopener noreferrer'})}>{label}</a>
        ))}
      </div>
    </aside>
  );
}
