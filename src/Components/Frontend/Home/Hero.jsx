import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const views = [
  { id: 'overview', label: 'Overview' },
  { id: 'growth', label: 'Growth' },
  { id: 'automation', label: 'Automation' },
];

function GrowthChart({ expanded }) {
  return (
    <div className="hero-visual-block hero-growth">
      <h2>Search visibility</h2>
      <p>Illustrative growth trend</p>
      <svg viewBox="0 0 340 134" preserveAspectRatio="none" role="img" aria-label="Illustrative search trend rises over time with some dips">
        <path className="hero-chart-grid" d="M0 17H340M0 54H340M0 91H340M0 128H340" />
        <path className="hero-chart-area" d="M0 113L30 105L59 110L89 84L117 91L148 67L176 74L208 55L238 60L268 38L296 46L336 11V128H0Z" />
        <path className="hero-chart-line" pathLength="1" d="M0 113L30 105L59 110L89 84L117 91L148 67L176 74L208 55L238 60L268 38L296 46L336 11" />
        <circle cx="336" cy="11" r="3.5" fill="#b5f4e5" />
      </svg>
      <div className="hero-chart-axis"><span>Baseline</span><span>Over time</span></div>
      {expanded && <Link to="/services/seo-services">See search reports <span aria-hidden="true">↗</span></Link>}
    </div>
  );
}

function ChannelMix() {
  return (
    <div className="hero-visual-block hero-channels">
      <h2>Traffic sources</h2>
      <p>Example channel mix</p>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="35" fill="none" stroke="#315c56" strokeWidth="13" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#a3e5d7" strokeWidth="13" pathLength="100" strokeDasharray="48 52" transform="rotate(-90 50 50)" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#68b6ae" strokeWidth="13" pathLength="100" strokeDasharray="29 71" strokeDashoffset="-50" transform="rotate(-90 50 50)" />
      </svg>
      <ul aria-label="Channels in the illustration"><li>Search</li><li>Campaigns</li><li>Direct</li></ul>
    </div>
  );
}

function Workflow({ expanded }) {
  return (
    <div className="hero-visual-block hero-workflow">
      <h2>Enquiry workflow</h2>
      <ol>
        <li><span className="hero-flow-icon" aria-hidden="true">↓</span><span>New enquiry</span></li>
        <li><span className="hero-flow-icon" aria-hidden="true">⇢</span><span>Assign to team</span></li>
        <li><span className="hero-flow-icon" aria-hidden="true">✓</span><span>Confirm receipt</span></li>
      </ol>
      {expanded && (
        <>
          <p>A form submission creates a record, alerts the person responsible and sends an acknowledgement to the customer.</p>
          <Link to="/services/ai-automation-services">Explore automation <span aria-hidden="true">↗</span></Link>
        </>
      )}
    </div>
  );
}

function SolutionsVisual() {
  const [active, setActive] = useState('overview');

  return (
    <div className="hero-solutions">
      <div className="hero-solutions-top">
        <span className="hero-solutions-title">How it works together</span>
        <fieldset className="hero-solutions-views">
          <legend className="visually-hidden">Choose a solution example</legend>
          {views.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="hero-solutions-view" value={id} checked={active === id}
                onChange={() => setActive(id)} aria-controls="hero-solution-panel" />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="hero-solutions-panel" id="hero-solution-panel" data-view={active} aria-live="polite">
        {active !== 'automation' && <GrowthChart expanded={active === 'growth'} />}
        {active === 'overview' && <ChannelMix />}
        {active !== 'growth' && <Workflow expanded={active === 'automation'} />}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="studio-hero" aria-labelledby="home-heading">
      <div className="studio-wrap studio-hero-layout">
        <div className="studio-hero-copy">
          <p className="studio-label">Orbitrix Solutions · Lahore, Pakistan</p>
          <h1 id="home-heading">Complete digital solutions <span>for your business.</span></h1>
          <p className="studio-intro">
            We bring web development, SEO, digital marketing and AI automation together so customers can find you and your team can follow through.
          </p>
          <div className="studio-actions">
            <Link className="studio-button" to="/contact">Discuss your project <span aria-hidden="true">↗</span></Link>
            <a className="studio-link" href="#starting-point">Find where to start <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <SolutionsVisual />
      </div>
      <nav className="studio-wrap studio-shortcuts" aria-label="Explore our expertise">
        <Link to="/services">Web development <span aria-hidden="true">↗</span></Link>
        <Link to="/services/digital-marketing">Digital marketing <span aria-hidden="true">↗</span></Link>
        <Link to="/services/seo-services">SEO services <span aria-hidden="true">↗</span></Link>
        <Link to="/services/ai-automation-services">AI automation <span aria-hidden="true">↗</span></Link>
      </nav>
    </section>
  );
}
