import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Footer from '../../Footer';
import founderPhoto from '../../../Images/AbdulSaboor.webp';
import Hero from './Hero';
import BookingExample from './BookingExample';
import Services from './Services';
import FAQ from './FAQ';
import './index.css';

const problems = [
  ['An outdated website makes it hard to book or get a quote', 'Website development', '/services/wordpress-development'],
  ['People are searching for your services but landing elsewhere', 'Search engine optimization', '/services/seo-services'],
  ['Paid ads bring traffic but few useful inquiries', 'Digital marketing', '/services/digital-marketing'],
  ['Your team copies the same information between tools', 'Workflow automation', '/services/n8n-automation'],
];

const steps = [
  ['Discover', 'Show us how people use your site or process today and where they get stuck.'],
  ['Plan', 'We agree on what’s in scope, who needs to be involved, and when you’ll review the work.'],
  ['Design', 'We sketch the important screens or map the workflow so your team can give feedback.'],
  ['Develop', 'We build in stages and share working pieces as soon as they’re ready to review.'],
  ['Test and launch', 'We check the main customer journeys, mobile layouts, and connections before publishing.'],
  ['Support and improve', 'We explain how to manage the work and agree on any support you need after launch.'],
];

const technologies = [
  ['Web and commerce', 'React, Next.js, WordPress, WooCommerce'],
  ['Integrations and automation', 'Node.js, REST APIs, n8n, webhooks'],
  ['Search and analytics', 'Google Search Console, Google Analytics 4'],
];

export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('studio-revealed');
        observer.unobserve(target);
      }
    }, { threshold: 0.14 });
    pageRef.current.querySelectorAll('[data-studio-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main id="main-content" className="studio-home" ref={pageRef}>
        <SEO
          title="Orbitrix Solutions | Web Development, SEO & AI Automation"
          description="Orbitrix Solutions builds WordPress and React websites, improves search visibility, and automates business workflows with n8n and AI."
        />
        <Hero />
        <section className="studio-wrap studio-section studio-split studio-introduction" aria-labelledby="team-heading" data-studio-reveal>
          <div className="studio-team-copy">
            <h2 id="team-heading">Technology should make your day easier</h2>
            <p>We’re a Lahore-based team that builds websites, runs search and marketing projects, and connects tools that don’t yet work together. We start by looking at how your customers and staff use what you already have.</p>
            <p>Abdul Saboor leads development at Orbitrix and helps turn those conversations into work you can review along the way.</p>
            <Link className="studio-link" to="/about">Meet Orbitrix <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="studio-founder">
            <img src={founderPhoto} alt="Abdul Saboor" width="711" height="648" loading="lazy" decoding="async" />
            <figcaption>
              <Link className="studio-link" to="/about/ceo">Abdul Saboor <span aria-hidden="true">↗</span></Link>
              <span>Founder &amp; software engineer</span>
            </figcaption>
          </figure>
        </section>
        <Services />
        <BookingExample />
        <section className="studio-problems" aria-labelledby="problems-heading">
          <div className="studio-wrap studio-section studio-split">
            <h2 id="problems-heading">Start with what’s getting in the way</h2>
            <ul className="studio-problem-list" data-studio-reveal>
              {problems.map(([problem, service, to]) => (
                <li key={to}>
                  <p>{problem}</p>
                  <Link className="studio-link" to={to}>{service} <span aria-hidden="true">↗</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="studio-team" aria-labelledby="process-heading">
          <div className="studio-wrap studio-section studio-split">
            <div className="studio-team-copy" data-studio-reveal>
              <h2 id="process-heading">From the first call to launch</h2>
              <p>You’ll know what’s being built, when you can review it, and how to manage it afterwards.</p>
              <Link className="studio-link" to="/about">How we work with clients <span aria-hidden="true">↗</span></Link>
            </div>
            <ol className="studio-workflow" data-studio-reveal>
              {steps.map(([title, description]) => <li key={title}><strong>{title}</strong> {description}</li>)}
            </ol>
          </div>
        </section>
        <section className="studio-wrap studio-section studio-split studio-expertise" aria-labelledby="expertise-heading">
          <div>
            <h2 id="expertise-heading">Tools we work with</h2>
            <p>We choose tools based on what the work needs and what your team can maintain.</p>
            <Link className="studio-link" to="/industries">Explore industries we can support <span aria-hidden="true">↗</span></Link>
          </div>
          <dl className="studio-tool-list" data-studio-reveal>
            {technologies.map(([group, tools]) => <div key={group}><dt>{group}</dt><dd>{tools}</dd></div>)}
          </dl>
        </section>
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
