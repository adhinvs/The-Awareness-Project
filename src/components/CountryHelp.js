// Get Help in Your Country. Without JavaScript every country is listed; with it, the reader chooses one.
// Nothing is detected, stored or sent. A link can open one country directly, such as #india.
import React, {useEffect, useState} from 'react';
import countries, {checked} from '@site/src/data/help-contacts';
import {Icon} from './Guide';
import s from './CountryHelp.module.css';

const out = href => (/^http/.test(href) ? {target: '_blank', rel: 'noopener noreferrer'} : {});

// The picture beside a contact, chosen from what it is for.
const iconFor = what => (/^Emergency/.test(what) ? 'alert' : /child/i.test(what) ? 'people' : /mental/i.test(what) ? 'chat' : /bank/i.test(what) ? 'bank' : /violence|abuse|harm/i.test(what) ? 'phone' : 'check');

function Contact({what, name, action, href, note, source}) {
  return (
    <li className={/^Emergency/.test(what) ? s.urgent : undefined}>
      <span className={s.icon}><Icon name={iconFor(what)} /></span>
      <div className={s.text}><small>{what}</small><strong>{name}</strong>{note && <span>{note}</span>}</div>
      <div className={s.do}><a className={s.button} href={href} {...out(href)}>{action}</a><a className={s.source} href={source} {...out(source)} aria-label={`Source for ${name}`}>Source</a></div>
    </li>
  );
}

export default function CountryHelp() {
  const [chosen, setChosen] = useState(null); // null until JavaScript runs, then '' or a country
  useEffect(() => {
    const read = () => { const id = window.location.hash.slice(1); setChosen(countries.some(c => c.id === id) ? id : ''); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const choose = id => { setChosen(id); window.history.replaceState(window.history.state, '', id ? `#${id}` : window.location.pathname); };
  return (
    <div className={s.help}>
      {chosen !== null && (
        <div className={s.choose} role="group" aria-labelledby="choose-country">
          <p id="choose-country">Choose your country</p>
          <div>
            {[...countries, {id: 'other', name: 'My country is not here'}].map(c => (
              <button key={c.id} type="button" aria-pressed={chosen === c.id} onClick={() => choose(c.id)}>{c.name}</button>
            ))}
          </div>
        </div>
      )}
      <div aria-live="polite">
        {countries.filter(c => chosen === null || c.id === chosen).map(c => (
          <section key={c.id} className={s.country} aria-label={c.name}>
            <p className={s.name}>{c.name}</p>
            <p className={s.for}>For me</p>
            <ul>{c.me.map(([what, name, action, href, note, source]) => <Contact key={what} {...{what, name, action, href, note, source}} />)}</ul>
            <p className={s.for}>For an organisation</p>
            <p className={s.first}>Follow your organisation’s own process first. {c.workNote}</p>
            {c.work && <ul><Contact what="Cyber incidents" name={c.work[0]} action={c.work[1]} href={c.work[2]} note={c.work[3]} source={c.work[4]} /></ul>}
            <p className={s.checked}>Checked {checked}. Numbers can change, so use the source link if one does not work.</p>
          </section>
        ))}
        {(chosen === null || chosen === 'other') && (
          <section className={s.country} aria-label="If your country is not here">
            <p className={s.name}>If your country is not here</p>
            <ul className={s.plain}>
              <li>In danger, call your local emergency number.</li>
              <li>If money is at risk, call your bank. Use the number on your card.</li>
              <li>To report a crime, look up your national police website yourself. Do not use a number from a message or an advert.</li>
              <li>For someone to talk to, <a href="https://findahelpline.com/" {...out('https')}>Find A Helpline</a> lists emotional support lines by country.</li>
              <li>For a child, <a href="https://childhelplineinternational.org/members/helplines/" {...out('https')}>Child Helpline International</a> lists child helplines by country.</li>
              <li>If a seller in another country has treated you unfairly, <a href="https://www.econsumer.gov/" {...out('https')}>econsumer.gov</a>, run by consumer protection agencies in more than 65 countries, can take your report.</li>
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
