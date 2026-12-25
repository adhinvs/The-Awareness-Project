import React from 'react';
import Link from '@docusaurus/Link';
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

// For readers anywhere: no number here, only the way to their own country's contacts. money: true where money can be lost.
export function NeedHelp({money}) {
  return (
    <aside className={styles.box} aria-label="Where to get help">
      <p className={styles.title}>Need help now?</p>
      <p className={styles.text}>{money ? 'If money is at risk, call your bank first. Use the number on your card. Then find who to contact where you live.' : 'Find who to contact where you live.'}</p>
      <div className={styles.actions}><Link className={styles.call} to="/docs/get-help-in-your-country">Find your country’s contacts</Link></div>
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
