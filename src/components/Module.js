// Building blocks for a module page. Registered in src/theme/MDXComponents.js, so any .mdx file can use them.
import React, {useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import s from './Module.module.css';

// Plays an element's motion once, when it scrolls into view. Without JavaScript, or with
// reduced motion, the finished state simply shows.
function useArrival() {
  const ref = useRef(null);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    setWaiting(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setWaiting(false); io.disconnect(); }
    }, {threshold: 0.4});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, waiting ? s.waiting : ''];
}

// focus: which part of the photo to keep when it is cropped on wide screens, e.g. "10% 50%".
export function ModuleHero({title, highlight, image, focus, action, href, children}) {
  return (
    <header className={s.hero}>
      <div className={s.heroText}>
        <h1>{title} <em>{highlight}</em></h1>
        {children}
        {action && <a className={s.heroAction} href={href}>{action}</a>}
      </div>
      <img src={image} alt="" width="1600" height="900" style={focus && {'--focus': focus}} />
    </header>
  );
}

export function Myths({children}) {
  return <div className={s.myths}>{children}</div>;
}

export function Myth({claim, children}) {
  return (
    <div className={s.myth}>
      <div className={s.claim}><b>Myth</b><p>{claim}</p></div>
      <div className={s.fact}><b>Fact</b>{children}</div>
    </div>
  );
}

// figures: [{value, label}]
export function Figures({items}) {
  return (
    <dl className={s.figures}>
      {items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
    </dl>
  );
}

// Shows an experience and lets it set its own height. src: the path below /simulations/.
export function Experience({src, title}) {
  const ref = useRef(null);
  useEffect(() => {
    const fit = event => {
      if (event.source === ref.current?.contentWindow && event.data?.iframeHeight) ref.current.style.height = `${event.data.iframeHeight}px`;
    };
    window.addEventListener('message', fit);
    return () => window.removeEventListener('message', fit);
  }, []);
  return <iframe ref={ref} src={`/simulations/${src}`} title={title} width="100%" loading="lazy" style={{height: 680, border: 'none', borderRadius: 16, display: 'block', margin: '16px 0 28px'}} />;
}

// A row of figures, some of them filled in, for a share such as "1 in 7".
export function People({title, filled, total, children}) {
  return (
    <figure className={s.growth}>
      <p className={s.growthTitle}>{title}</p>
      <div className={s.people} style={{gridTemplateColumns: `repeat(${Math.min(total, 10)}, minmax(0, 56px))`}} role="img" aria-label={`${filled} in ${total}`}>
        {Array.from({length: total}, (_, i) => (
          <svg key={i} viewBox="0 0 40 52" className={i < filled ? s.on : undefined}><circle cx="20" cy="13" r="11" /><path d="M1 52q0-25 19-25t19 25z" /></svg>
        ))}
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

// One bar split into parts that add up to 100. parts: [{label, value}]. The first part is the one to notice.
export function Share({title, parts, children}) {
  return (
    <figure className={s.growth}>
      <p className={s.growthTitle}>{title}</p>
      <div className={s.share} aria-hidden="true">{parts.map(part => <i key={part.label} style={{flexGrow: part.value}} />)}</div>
      <ul className={s.shareKey}>{parts.map(part => <li key={part.label}><span>{part.label}</span><strong>{part.value}%</strong></li>)}</ul>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

// A plain chain of steps that reads downwards. steps: [[title, text]]
export function Chain({steps}) {
  return <ol className={s.chain}>{steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>;
}

// bars: [{label, value (number), text}]
export function Growth({title, bars, children}) {
  const [ref, state] = useArrival();
  const max = Math.max(...bars.map(bar => bar.value));
  return (
    <figure className={`${s.growth} ${state}`} ref={ref}>
      <p className={s.growthTitle}>{title}</p>
      {bars.map(bar => (
        <div className={s.bar} key={bar.label}>
          <span>{bar.label}</span>
          <strong>{bar.text}</strong>
          <i style={{width: `${(bar.value / max) * 100}%`}} />
        </div>
      ))}
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function Stats({children}) {
  return <div className={s.stats}>{children}</div>;
}

export function Stat({value, children}) {
  return <div className={s.stat}><p className={s.value}>{value}</p><div>{children}</div></div>;
}

// The INDUCE–DECODE framework by Adhin V S. Each list has six [move, mirrored line, example] entries.
// Write each pair so that the DECODE line answers the INDUCE line. Children go in the closing Delay panel.
export function InduceDecode({induce, decode, theirs = 'The scammer’s move', children}) {
  const cell = ([move, line, example]) => (
    <div><b aria-hidden="true">{move[0]}</b><p><small>{move}</small><strong>{line}</strong><span>{example}</span></p></div>
  );
  return (
    <div className={s.induce}>
      <table>
        <thead>
          <tr><th scope="col">INDUCE<small>{theirs}</small></th><th scope="col">DECODE<small>Your move</small></th></tr>
        </thead>
        <tbody>
          {induce.map((move, i) => <tr key={move[0]}><td>{cell(move)}</td><td>{cell(decode[i])}</td></tr>)}
        </tbody>
      </table>
      <div className={s.delay}>
        <p>Too much to remember? Keep one word.</p>
        <p className={s.delayWord}>Delay.</p>
        {children}
      </div>
      <p className={s.induceNote}>
        <a href="https://adhinvs.com/aicr-framework/#/frameworks/induce" target="_blank" rel="noopener noreferrer">Learn more about INDUCE–DECODE</a>, a framework by Adhin V S.
      </p>
    </div>
  );
}

export function Tactics({children}) {
  return <div className={s.tactics}>{children}</div>;
}

export function Tactic({title, hint, open, children}) {
  return (
    <details className={s.tactic} open={open}>
      <summary><span><b>{title}</b><small>{hint}</small></span></summary>
      <div className={s.tacticBody}>{children}</div>
    </details>
  );
}

// rows: [[real, scam]]
export function RealOrScam({rows, real: realTitle = 'Real government contact', scam: scamTitle = 'Scam contact'}) {
  return (
    <table className={s.compare}>
      <thead><tr><th scope="col">{realTitle}</th><th scope="col">{scamTitle}</th></tr></thead>
      <tbody>{rows.map(([real, scam]) => <tr key={real}><td>{real}</td><td>{scam}</td></tr>)}</tbody>
    </table>
  );
}

export function Steps({panel, children}) {
  return <div className={`${s.steps} ${panel ? s.panel : ''}`}>{children}</div>;
}

export function OneRule({rule, subtitle, message}) {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  const [status, setStatus] = useState('');
  const url = siteConfig.url + pathname;
  // Opens the device's own share menu. Browsers without one copy the message instead.
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({text: message, url});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return; // closed the menu without sharing
      }
    }
    try {
      await navigator.clipboard.writeText(`${message} ${url}`);
      setStatus('Copied. Paste it into any chat or email.');
    } catch {
      setStatus(`Copy this and send it: ${message} ${url}`);
    }
  };
  return (
    <div className={s.rule}>
      <p className={s.ruleText}>{rule}</p>
      <p>{subtitle}</p>
      <button type="button" onClick={share}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" /></svg>
        Share this with your friends and family
      </button>
      <p className={s.shared} role="status">{status}</p>
    </div>
  );
}
