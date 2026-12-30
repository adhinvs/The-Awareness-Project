// Building blocks for a module page. Registered in src/theme/MDXComponents.js, so any .mdx file can use them.
import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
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

// title: shows a light "Myth Busters" label above the cards, for pages where the myths sit inside another section without a heading.
export function Myths({title, children}) {
  if (!title) return <div className={s.myths}>{children}</div>;
  return (
    <div className={`${s.myths} ${s.busters}`} role="group" aria-label={title}>
      <p className={s.bustersTitle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z" /></svg>
        <span><strong>{title}</strong> Common beliefs, checked</span>
      </p>
      {children}
    </div>
  );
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
// loops: [how Extract feeds the next Intent, how Emerge feeds the next Detect]. With it, the newer design shows: a card for each
// pair and one takeaway. Every page should have it; the pages without it are waiting for their update.
// In the newer design the examples show beside DECODE only, so it stays short. full: show them on both sides.
// children: one short line that explains Delay for this topic. It is the only takeaway in Take Control.
export function InduceDecode({induce, decode, loops, full, theirs = 'The scammer’s move', children}) {
  const cell = ([move, line, example], show = true) => (
    <div><b aria-hidden="true">{move[0]}</b><p><small>{move}</small><strong>{line}</strong>{show && <span>{example}</span>}</p></div>
  );
  const again = (move, line) => <div><b aria-hidden="true">↻</b><p><small>Then back to {move}</small>{line}</p></div>;
  return (
    <div className={`${s.induce} ${loops ? s.mirror : ''}`}>
      {loops && <p className={s.intro}><strong>INDUCE</strong> is how the pressure builds. <strong>DECODE</strong> is how you take your choice back. Use any answer, at any time.</p>}
      <table>
        <thead>
          <tr><th scope="col">INDUCE<small>{theirs}</small></th><th scope="col">DECODE<small>Your move</small></th></tr>
        </thead>
        <tbody>
          {induce.map((move, i) => <tr key={move[0]}><td>{cell(move, !loops || !!full)}</td><td>{cell(decode[i])}</td></tr>)}
        </tbody>
        {loops && <tfoot><tr><td>{again('Intent', loops[0])}</td><td>{again('Detect', loops[1])}</td></tr></tfoot>}
      </table>
      <div className={s.delay}>
        <p>{loops ? 'If you remember one word' : 'Too much to remember? Keep one word.'}</p>
        <p className={s.delayWord}>Delay.</p>
        {children}
      </div>
      <p className={s.induceNote}>
        <a href="https://adhinvs.com/aicr-framework/#/frameworks/induce" target="_blank" rel="noopener noreferrer">Learn more about INDUCE–DECODE</a>, a framework by Adhin V S.
      </p>
    </div>
  );
}

// The Human Vulnerability Framework by Adhin V S, in short. answers: four short lines, for Vector, Door, Catalyst and Lever.
// who: "her", "him", "them" or a name, for the last question. Children: one line on what to change next time.
export function Vulnerability({answers, who = 'them', children}) {
  const questions = [['How did it begin?', 'Vector'], ['What was open?', 'Door'], ['What opened it wider?', 'Catalyst'], [`What moved ${who}?`, 'Lever']];
  return (
    <div className={s.why}>
      <p>Sometimes a choice goes wrong and nobody tricked us. The <strong>Human Vulnerability Framework</strong> helps us see why, without blame, by asking four short questions.</p>
      <div className={s.path}>
        <p className={s.pathHead}>Human Vulnerability Framework<small>Four questions, one after another</small></p>
        <ol>
          {questions.map(([question, name], i) => (
            <li key={name}>
              <b aria-hidden="true">{name[0]}</b>
              <div><small>{name}</small><strong>{question}</strong><span>{answers[i]}</span></div>
            </li>
          ))}
        </ol>
      </div>
      {children && <div className={s.change}>{children}</div>}
      <p className={s.whyNote}><Link to="/docs/understand-the-frameworks#human-vulnerability-framework">More about this framework</Link>, by Adhin V S.</p>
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
// calm: the right side is a habit or a feeling, not a danger, so its heading is navy and not red.
export function RealOrScam({rows, calm, real: realTitle = 'Real government contact', scam: scamTitle = 'Scam contact'}) {
  return (
    <table className={`${s.compare} ${calm ? s.calm : ''}`}>
      <thead><tr><th scope="col">{realTitle}</th><th scope="col">{scamTitle}</th></tr></thead>
      <tbody>{rows.map(([real, scam]) => <tr key={real}><td>{real}</td><td>{scam}</td></tr>)}</tbody>
    </table>
  );
}

export function Steps({panel, children}) {
  return <div className={`${s.steps} ${panel ? s.panel : ''}`}>{children}</div>;
}

// help: adds the "If you feel unsafe" line and the way to the workplace guide. Every page should have it; the pages without it are waiting for their update.
// work={false}: leaves out the workplace line, for the workplace guides themselves.
export function OneRule({rule, subtitle, message, help, work = true}) {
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
      {help && <p className={s.unsafe}>If you feel unsafe, <Link to="/docs/get-help-in-your-country">get help in your country</Link>.</p>}
      {help && work && <p className={s.unsafe}>Reading this for work? See the <Link to="/docs/workplace-guide-for-employees">workplace guide</Link>.</p>}
    </div>
  );
}

// Ready words that a reader can copy or show to someone. items: [[who it is for, the words]]. Nothing is sent or saved.
export function BorrowWords({items}) {
  const [done, setDone] = useState({});
  const copy = async (who, words, text) => {
    try {
      await navigator.clipboard.writeText(words);
      setDone({who, label: 'Copied'});
    } catch {
      // Some browsers block that. Select the words, and copy them the older way.
      window.getSelection().selectAllChildren(text);
      setDone({who, label: document.execCommand('copy') ? 'Copied' : 'Selected. Now copy them.'});
    }
  };
  return (
    <ul className={`${s.chain} ${s.borrow}`}>
      {items.map(([who, words]) => (
        <li key={who}>
          <strong>{who}</strong>
          <span>
            <span>{words}</span>
            <button type="button" onClick={event => copy(who, words, event.currentTarget.previousSibling)}>{done.who === who ? done.label : 'Copy these words'}</button>
          </span>
        </li>
      ))}
    </ul>
  );
}
