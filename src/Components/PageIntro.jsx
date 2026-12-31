import React from 'react';
import './PageIntro.css';

export default function PageIntro({ label, title, description, children }) {
  return (
    <section className="page-intro" aria-labelledby="page-intro-title">
      <div className="page-intro-inner">
        {label && <p className="page-intro-label">{label}</p>}
        <h1 id="page-intro-title">{title}</h1>
        {description && <p className="page-intro-description">{description}</p>}
        {children}
      </div>
    </section>
  );
}

export function PageSections({ items }) {
  return (
    <nav className="page-sections" aria-label="On this page">
      <div className="page-shell">
        {items.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
      </div>
    </nav>
  );
}

export function PageGuide({ id, title, intro, children, items }) {
  return (
    <section className="page-guide page-shell" id={id} aria-labelledby={id + '-title'}>
      <div>
        <h2 id={id + '-title'}>{title}</h2>
        <p>{intro}</p>
        {children}
      </div>
      <div className="page-guide-items">
        {items.map(([label, copy]) => (
          <div key={label}><h3>{label}</h3><p>{copy}</p></div>
        ))}
      </div>
    </section>
  );
}
