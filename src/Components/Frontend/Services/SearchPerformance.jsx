import React, { useEffect, useId, useRef, useState } from 'react';
import './SearchPerformance.css';

// Totals are transcribed from the three supplied Search Console reports.
// The chart samples the visible impressions lines and is approximate.
const reports = [
  { clicks: '428', impressions: '39.2K', ctr: '1.1%', position: '8.7', max: 1500,
    trend: [400,510,430,490,485,590,460,550,510,530,595,610,690,630,870] },
  { clicks: '389', impressions: '41.6K', ctr: '0.9%', position: '8.5', max: 1000,
    trend: [530,480,350,530,450,485,535,570,430,570,630,700,620,450,550] },
  { clicks: '535', impressions: '71K', ctr: '0.8%', position: '9.3', max: 1500,
    trend: [425,385,470,380,490,510,640,690,670,880,1120,865,970,1410,1290] },
];

const metrics = [
  ['clicks', 'Total clicks'],
  ['impressions', 'Total impressions'],
  ['ctr', 'Average CTR'],
  ['position', 'Average position'],
];

const compactNumber = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

function Trend({ report, label }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const chart = chartRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      chart.dataset.draw = 'true';
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  const points = report.trend.map((count, index) => {
    const x = index * 720 / (report.trend.length - 1);
    const y = 242 - count * 232 / report.max;
    return [x, y];
  });
  const line = points.map((point, index) => (index ? 'L' : 'M') + point.join(' ')).join(' ');
  const axis = [report.max, report.max * 2 / 3, report.max / 3, 0];
  const lastPoint = points.at(-1);

  return (
    <figure className="search-trend">
      <div className="search-trend-heading">
        <span>Daily impressions</span>
        <span>{label}</span>
      </div>
      <div className="search-trend-plot" ref={chartRef}>
        <div className="search-trend-axis" aria-hidden="true">
          {axis.map((value) => <span key={value}>{compactNumber.format(Math.round(value))}</span>)}
        </div>
        <svg viewBox="0 0 720 252" preserveAspectRatio="none" role="img"
          aria-label={label + ' search impressions fluctuated across October, November, and December 2026. See the totals above.'}>
          {[10, 87.3, 164.7, 242].map((y) => <path key={y} d={'M0 ' + y + 'H720'} className="search-trend-grid" />)}
          <path d={line + ' V242 H0 Z'} className="search-trend-fill" />
          <path d={line} pathLength="1" className="search-trend-line" />
          <ellipse cx={lastPoint[0] - 3} cy={lastPoint[1]} rx="5" ry="5" className="search-trend-dot" />
        </svg>
      </div>
      <div className="search-trend-dates" aria-hidden="true"><span>Oct 2026</span><span>Nov</span><span>Dec</span></div>
      <figcaption>Approximate impression trend traced from the supplied chart. The totals above are transcribed from the report.</figcaption>
    </figure>
  );
}

export default function SearchPerformance() {
  const [selected, setSelected] = useState(2);
  const groupId = useId();
  const report = reports[selected];

  return (
    <div className="search-performance">
      <header>
        <div>
          <h2 id="search-performance-title">Search visibility over three months</h2>
          <p>Google Search Console · Web search · Oct 1–Dec 30, 2026</p>
        </div>
        <fieldset className="search-report-options">
          <legend>Choose a report</legend>
          {reports.map(({ impressions }, index) => (
            <label key={impressions}>
              <input type="radio" name={groupId} value={index} checked={selected === index} onChange={() => setSelected(index)} />
              <span>Report {index + 1}</span>
            </label>
          ))}
        </fieldset>
      </header>
      <dl className="search-performance-metrics" aria-live="polite">
        {metrics.map(([key, label]) => (
          <div key={key}><dt>{label}</dt><dd>{report[key]}</dd></div>
        ))}
      </dl>
      <Trend key={selected} report={report} label={'Report ' + (selected + 1)} />
      <p className="search-performance-note">The three reports cover the same dates. Treat each one as a separate snapshot.</p>
    </div>
  );
}
