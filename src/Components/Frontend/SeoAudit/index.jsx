import React, { useState } from 'react';
import PageIntro, { PageGuide } from '../../PageIntro';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner, faPlay, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import SEO from '../../SEO';
import Footer from '../../Footer';
import './SeoAudit.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpqgpzdq';

const getScoreColor = (score) => {
  if (score >= 90) return '#1aa356';
  if (score >= 50) return '#e6a800';
  return '#dc3545';
};

const CIRCUMFERENCE = 2 * Math.PI * 40;

const ScoreCircle = ({ score, label }) => {
  const color = getScoreColor(score);
  const offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;

  return (
    <div className="seo-audit-score-card">
      <div className="seo-audit-circle">
        <svg viewBox="0 0 100 100">
          <circle className="seo-audit-circle-bg" cx="50" cy="50" r="40" />
          <circle
            className="seo-audit-circle-progress"
            cx="50"
            cy="50"
            r="40"
            stroke={color}
            style={{ strokeDashoffset: offset }}
          />
        </svg>
        <div className="seo-audit-circle-label" style={{ color }}>
          {score}
        </div>
      </div>
      <div className="seo-audit-score-label">{label}</div>
    </div>
  );
};

const categories = {
  performance: 'Performance',
  accessibility: 'Accessibility',
  'best-practices': 'Best practices',
  seo: 'SEO',
};

function publicUrl(value) {
  const input = value.trim();
  const parsed = new URL(/^[a-z][\w+.-]*:/i.test(input) ? input : 'https://' + input);
  if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.') || parsed.username || parsed.password) {
    throw new Error('Invalid page address');
  }
  parsed.hash = '';
  return parsed.href;
}

function readReport(result) {
  if (!result?.categories || result.runtimeError) throw new Error('Audit unavailable');

  const scores = Object.entries(categories).flatMap(([key, label]) => {
    const value = result.categories[key]?.score;
    return Number.isFinite(value) && value >= 0 && value <= 1 ? [{ label, score: Math.round(value * 100) }] : [];
  });
  if (!scores.length) throw new Error('No scores returned');

  const audits = result.audits || {};
  const issues = [
    ['document-title', 'Page title', 'Give this page a title that identifies its subject and distinguishes it from other pages on the site.'],
    ['meta-description', 'Search description', 'Write a short summary that tells someone what they can find on this page.'],
    ['image-alt', 'Image descriptions', 'Check the images on this page. Describe meaningful images in context and mark purely decorative images with an empty alt attribute.'],
    ['link-name', 'Link labels', 'Check that each link has a name that explains where it goes, including links that only display an icon.'],
    ['color-contrast', 'Text contrast', 'Check the flagged text against its background, including field hints and buttons.'],
    ['label', 'Form labels', 'Give each field a visible label and associate it with the matching input.'],
    ['is-crawlable', 'Search indexing', 'Check whether you intend this page to appear in search before changing any indexing settings.'],
    ['http-status-code', 'Page response', 'Open the page from a fresh browser session and check whether it returns the content you expect.'],
  ].filter(([key]) => audits[key]?.score === 0);

  const metrics = ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift']
    .map((key) => audits[key]).filter((metric) => metric?.title && metric.displayValue);
  return { scores, issues, metrics };
}

const SeoAudit = () => {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [error, setError] = useState('');

  async function runAudit(event) {
    event.preventDefault();
    let page;
    try {
      page = publicUrl(url);
    } catch {
      setError('Enter a public web address such as https://example.com/about.');
      return;
    }
    setError('');
    setLoading(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    try {
      const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
      endpoint.searchParams.set('url', page);
      endpoint.searchParams.set('strategy', 'mobile');
      Object.keys(categories).forEach((key) => endpoint.searchParams.append('category', key));
      const response = await fetch(endpoint.href, { signal: controller.signal });
      if (!response.ok) throw new Error('PageSpeed unavailable');
      const data = await response.json();
      setReport({ page, ...readReport(data.lighthouseResult) });
    } catch {
      setError('PageSpeed couldn’t complete this check. Make sure the page opens without signing in and try again later.');
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }

  async function handleFullReport(event) {
    event.preventDefault();
    setSubmitStatus('sending');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          url: report.page,
          message: 'SEO review requested. ' + report.scores.map(({ label, score }) => label + ' ' + score).join(', '),
          type: 'seo-audit-request',
          _subject: 'SEO review request',
        }),
      });
      if (!response.ok) throw new Error('Submission failed');
      setSubmitStatus('sent');
    } catch {
      setSubmitStatus('error');
    }
  }

  return (
    <main className="seo-audit-page" id="main-content">
      <SEO
        title="Free SEO Audit Tool | Orbitrix Solutions"
        description="Check one public page with Google PageSpeed Insights. Read the mobile results and learn how to investigate performance, accessibility and SEO issues."
      />
      <PageIntro label="Free SEO audit" title="How does your page work on a phone?" description="Try the page a customer actually lands on. A product page, booking form or popular article can tell you more than the homepage alone." />
      {!report ? (
        <section className="seo-audit-hero" aria-label="Run a website audit">
          <div className="seo-audit-form-wrapper">
            <form className="seo-audit-form" onSubmit={runAudit}>
              <div className="seo-audit-input-group">
                <label htmlFor="seo-url">Public page address</label>
                <input id="seo-url" type="text" inputMode="url" className="seo-audit-input" autoComplete="url"
                  placeholder="https://example.com/booking" value={url} onChange={(e) => setUrl(e.target.value)}
                  aria-describedby="audit-note" disabled={loading} required />
              </div>
              <small id="audit-note">We send this address to Google PageSpeed Insights. Leave out private links, personal information and access codes.</small>
              <button type="submit" className="seo-audit-submit" disabled={loading}>
                <FontAwesomeIcon icon={loading ? faSpinner : faPlay} spin={loading} />
                {loading ? 'Checking the page…' : 'Run free audit'}
              </button>
            </form>
            {loading && <p role="status">Waiting for mobile results from PageSpeed Insights…</p>}
            {error && <p role="alert" className="seo-audit-error">{error}</p>}
          </div>
        </section>
      ) : (
        <>
          <section className="seo-audit-results">
            <div className="seo-audit-results-header" role="status">
              <h2>Mobile results</h2>
              <p>{report.page}</p>
              {report.scores.length < 4 && <p>Some checks were unavailable. Only the returned scores are shown.</p>}
            </div>
            <div className="seo-audit-score-grid">
              {report.scores.map(({ label, score }) => <ScoreCircle key={label} label={label} score={score} />)}
            </div>
            {report.metrics.length > 0 && (
              <div className="seo-audit-metrics">
                <h3>Measurements from this run</h3>
                <div className="seo-audit-metrics-list">
                  {report.metrics.map(({ title, displayValue }) => (
                    <div key={title} className="seo-audit-metric">{title} <strong>{displayValue}</strong></div>
                  ))}
                </div>
              </div>
            )}
            <div className="seo-audit-issues">
              <h3>Checks to follow up</h3>
              {!report.issues.length && <p>None of the checks highlighted by this tool returned a failure. Try the manual checks below as well.</p>}
              <div className="seo-audit-issue-list">
                {report.issues.map(([key, title, description]) => (
                  <div className="seo-audit-issue" key={key}>
                    <div className="seo-audit-issue-icon warning"><FontAwesomeIcon icon={faExclamationTriangle} /></div>
                    <div className="seo-audit-issue-content"><h4>{title}</h4><p>{description}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <button type="button" className="seo-audit-cta-btn" disabled={submitStatus === 'sending'}
              onClick={() => { setReport(null); setUrl(''); setEmail(''); setSubmitStatus('idle'); }}>
              Check another page
            </button>
          </section>
          <section className="seo-audit-cta-section">
            <div className="seo-audit-cta-card">
              {submitStatus === 'sent' ? (
                <p role="status">Your review request was sent. We’ll use <strong>{email}</strong> to follow up.</p>
              ) : (
                <>
                  <h2>Would you like a second opinion?</h2>
                  <p>Request a manual review from Orbitrix. We’ll receive your page address, scores and email so we can discuss what to tackle first.</p>
                  <form className="seo-audit-form" onSubmit={handleFullReport}>
                    <label htmlFor="seo-email">Email address for the reply</label>
                    <input id="seo-email" className="seo-audit-input" type="email" value={email}
                      onChange={(event) => setEmail(event.target.value)} required autoComplete="email" disabled={submitStatus === 'sending'} />
                    <button type="submit" className="seo-audit-cta-btn" disabled={submitStatus === 'sending'}>
                      {submitStatus === 'sending' ? 'Sending…' : 'Request a review ↗'}
                    </button>
                    {submitStatus === 'error' && <p role="alert">We couldn’t send your request. Please try again or <Link to="/contact">contact us directly</Link>.</p>}
                  </form>
                </>
              )}
            </div>
          </section>
        </>
      )}
      <PageGuide id="reading-results" title="How to read your results"
        intro="This is a mobile test of one page. Scores can vary between runs. Try the same address again after making a change and keep a note of what you changed."
        items={[
          ['Performance and load times', 'Watch the page on your own phone. When does the main photo or text appear? Does a late banner push the button away just as you tap it? Compare that experience with the timing and layout readings.'],
          ['Accessibility and best practices', 'Use the keyboard to reach the menu and complete a form. Check that the focused control is visible and errors explain how to recover. Automated checks cover only some of the barriers a visitor can encounter.'],
          ['SEO and the next step', 'Read the title and opening lines as if you arrived from search. Is the page about the service you expected? Check whether customers can reach the next step and confirm the enquiry reaches your team. A page score alone can’t tell you where it will rank.'],
        ]}>
        <Link to="/services/seo-services">See how a wider SEO review works ↗</Link>
      </PageGuide>
      <Footer />
    </main>
  );
};

export default SeoAudit;
