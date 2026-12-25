import React from 'react';
import Link from '@docusaurus/Link';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import DocCardList from '@theme/DocCardList';
import s from './Welcome.module.css';

// The 15 domains, without the Welcome group that this page belongs to.
export function Domains() {
  const {items} = useDocsSidebar();
  return <DocCardList items={items.filter(item => item.type === 'category' && item.href !== '/docs/intro')} />;
}

// items: [[title, line, link]]
export function Paths({items}) {
  return <ul className={s.paths}>{items.map(([title, line, to]) => <li key={title}><Link to={to}><strong>{title}</strong><span>{line}</span></Link></li>)}</ul>;
}
