// Layouts for the guide pages under Welcome: banner, cards, sentences to say, four-part path and worked example.
// Registered in src/theme/MDXComponents.js. Everything is visible at once; nothing sits behind a tap.
import React from 'react';
import Link from '@docusaurus/Link';
import s from './Guide.module.css';

const icons = {
  alert: 'M12 3 2 20h20L12 3Zm0 7v4m0 3v.01',
  bank: 'M3 10 12 4l9 6M5 10v8m4.700-8v8m4.600-8v8M19 10v8M3 20h18',
  check: 'M9 12.500l2 2 4-4.500M12 3l7 3v5c0 5-3.500 8.500-7 10-3.500-1.500-7-5-7-10V6l7-3Z',
  book: 'M12 6c-2-1.500-5-2-8-1.500v14c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500v-14c-3-.500-6 0-8 1.500Zm0 0v14',
  move: 'M4 12h14m-5-6 6 6-6 6',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6m.500-15.500a3 3 0 0 1 0 6m2 3.500c2 .800 3.500 2.800 3.500 6',
  chat: 'M4 5h16v11H9l-5 4V5Z',
  phone: 'M5 3h4l1.500 5-2.500 1.500a13 13 0 0 0 6.500 6.500L16 13.500l5 1.500v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z',
  screen: 'M3 5h18v12H3V5Zm6 15h6m-3-3v3',
  signal: 'M5 19v-3m5 3v-7m5 7V8m5 11V4',
  key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm3 1 9-9m-3 3 3 3',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3.500 2',
  lock: 'M6 11h12v9H6v-9Zm2 0V8a4 4 0 0 1 8 0v3',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4V8Zm0 0 8 4 8-4m-8 4v8',
  door: 'M6 21V4h12v17M3 21h18M14 12v.01',
  flag: 'M5 21V4h12l-2 4 2 4H5',
  reply: 'M10 6 4 12l6 6m-6-6h10a6 6 0 0 1 6 6',
  work: 'M3 8h18v11H3V8Zm6 0V5h6v3M3 13h18',
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z',
};

export function Icon({name}) {
  return <svg className={s.svg} viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>;
}

// The opening banner of a guide page. It has no photo: the title and one question carry it.
export function GuideHero({title, highlight, icon, children}) {
  return (
    <header className={`${s.guide} ${s.hero}`}>
      <div>
        <h1>{title} <em>{highlight}</em></h1>
        {children}
      </div>
      {icon && <Icon name={icon} />}
    </header>
  );
}

// A set of cards. cols: how many across on a wide screen (2 or 3).
export function Cards({cols = 2, children}) {
  return <div className={`${s.guide} ${s.cards} ${cols === 3 ? s.three : ''}`}>{children}</div>;
}

// tone="danger" is only for urgent or harmful things. mark: a letter or number in place of an icon.
export function Card({icon, mark, tag, title, to, tone, children}) {
  const body = (
    <>
      {(icon || mark) && <span className={s.badge}>{icon ? <Icon name={icon} /> : mark}</span>}
      <div className={s.body}>
        {tag && <small className={s.tag}>{tag}</small>}
        <strong>{title}</strong>
        {children && <div className={s.text}>{children}</div>}
      </div>
    </>
  );
  const name = `${s.card} ${tone === 'danger' ? s.danger : ''} ${to ? s.link : ''}`;
  return to ? <Link className={name} to={to}>{body}</Link> : <div className={name}>{body}</div>;
}

// Sentences to say out loud. items: [[when, words]]
export function Says({items}) {
  return (
    <div className={`${s.guide} ${s.says}`}>
      {items.map(([when, words]) => <figure key={when}><figcaption>{when}</figcaption><blockquote>{words}</blockquote></figure>)}
    </div>
  );
}

// One thread followed through a page: the worked example.
export function Case({label = 'In our example', children}) {
  return <aside className={`${s.guide} ${s.case}`}><b>{label}</b><div>{children}</div></aside>;
}

// Short words in a row, one of them picked out.
export function Chips({items, on}) {
  return <ul className={`${s.guide} ${s.chips}`}>{items.map(item => <li key={item} className={item === on ? s.on : undefined}>{item}</li>)}</ul>;
}

// The Human Vulnerability Framework by Adhin V S, drawn as a path of four questions, each with its possible answers.
const stages = [
  ['Vector', 'How did it begin?', [['Self', 'Our own habit, goal or guess'], ['External', 'Another person starts it'], ['System or process', 'A screen, default or workflow']]],
  ['Door', 'What was open?', [['Attention', 'What we noticed or missed'], ['Reasoning', 'How we judged it'], ['Routine', 'What we do by habit'], ['Value', 'What we want, fear losing or protect']]],
  ['Catalyst', 'What opened it wider?', [['Emotion', 'Fear, excitement, anger, shame, hope, empathy'], ['State', 'Tiredness, overload, time pressure, stress, illness'], ['Social', 'Authority, group pressure, belonging, being alone']]],
  ['Lever', 'What moved us?', [['Push'], ['Pull'], ['Bind'], ['Deceive'], ['Disrupt'], ['Blend'], ['Bypass']]],
];

export function HumanPath() {
  return (
    <div className={`${s.guide} ${s.hvf}`}>
      <ol>
        {stages.map(([name, question, options]) => (
          <li key={name}>
            <div className={s.stage}><b aria-hidden="true">{name[0]}</b><p><small>{name}</small><strong>{question}</strong></p></div>
            <ul className={name === 'Lever' ? s.levers : undefined}>
              {options.map(([option, line]) => <li key={option}><strong>{option}</strong>{line && <span>{line}</span>}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <p className={s.credit}><a href="https://adhinvs.com/aicr-framework/#/frameworks/hvf" target="_blank" rel="noopener noreferrer">The Human Vulnerability Framework</a>, by Adhin V S.</p>
    </div>
  );
}

// The seven moves, the forms each one takes, and what answers it. rows: [[move, family, does, forms, example, answer]]
export function Moves({rows}) {
  return (
    <div className={`${s.guide} ${s.moves}`}>
      <div className={s.head} aria-hidden="true"><p>The move<small>What shifts us, and its forms</small></p><p>The answer<small>What helps</small></p></div>
      <ul>
        {rows.map(([move, family, does, forms, example, answer]) => (
          <li key={move}>
            <div>
              <small>{family}</small><strong>{move}</strong><span>{does}</span>
              <ul aria-label={`Forms of ${move}`}>{forms.map(form => <li key={form}>{form}</li>)}</ul>
            </div>
            <div><em>{example}</em><p><b>What helps</b>{answer}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// One case traced through the four questions. steps: [vector, door, catalyst, lever], each [answer, why].
export function Trace({title, story, steps}) {
  return (
    <figure className={`${s.guide} ${s.trace}`}>
      <figcaption><strong>{title}</strong><span>{story}</span></figcaption>
      <ol>
        {steps.map(([answer, why], i) => (
          <li key={stages[i][0]}><b aria-hidden="true">{stages[i][0][0]}</b><p><small>{stages[i][0]} · {stages[i][1]}</small><strong>{answer}</strong><span>{why}</span></p></li>
        ))}
      </ol>
    </figure>
  );
}

// AICR on one screen. items: [[letter, name, question, [tools], result, link]]
export function Glance({items}) {
  return (
    <ol className={`${s.guide} ${s.glance}`}>
      {items.map(([mark, name, question, tools, result, to]) => (
        <li key={name}>
          <Link to={to}>
            <span className={s.letter}><b aria-hidden="true">{mark}</b><strong>{name}</strong></span>
            <span className={s.ask}>{question}</span>
            <span className={s.tools}>{tools.map(tool => <i key={tool}>{tool}</i>)}</span>
            <span className={s.result}><small>You get</small>{result}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

// The band that opens each AICR part, showing where the reader is among the four.
export function Part({letter, question, result}) {
  return (
    <div className={`${s.guide} ${s.part}`}>
      <p className={s.where} aria-hidden="true">{['A', 'I', 'C', 'R'].map(l => <b key={l} className={l === letter ? s.here : undefined}>{l}</b>)}</p>
      <p className={s.big}>{question}</p>
      <p className={s.get}><small>You get</small>{result}</p>
    </div>
  );
}

// Steps in order, joined by a line. items: [[title, line, how to help (optional)]]
export function Flow({items}) {
  return (
    <ol className={`${s.guide} ${s.flow}`}>
      {items.map(([title, line, help], i) => (
        <li key={title}>
          <b aria-hidden="true">{i + 1}</b>
          <p><strong>{title}</strong><span>{line}</span>{help && <em>{help}</em>}</p>
        </li>
      ))}
    </ol>
  );
}

