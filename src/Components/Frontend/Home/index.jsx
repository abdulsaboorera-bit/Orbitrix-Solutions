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

const goals = [
  {
    title: 'Launch a website or store',
    description: 'Give customers a clear way to explore your services, compare products, book or ask for a quote.',
    service: 'Explore web development',
    to: '/services/wordpress-development',
    icon: 'browser',
  },
  {
    title: 'Get found in search',
    description: 'See which pages customers land on and what gets in their way before they make an enquiry.',
    service: 'Explore SEO',
    to: '/services/seo-services',
    icon: 'search',
  },
  {
    title: 'Take repeat work off your team',
    description: 'Connect your inbox, calendar or CRM so someone can follow up without entering the same details twice.',
    service: 'Explore AI automation',
    to: '/services/ai-automation-services',
    icon: 'workflow',
  },
];

const planningGuides = [
  ['WordPress or React?', 'Compare how an editor updates a service page with how a customer uses a booking dashboard. The maintenance work is different for each.', 'wordpress-vs-react'],
  ['Keep Wix or build a custom site?', 'Decide whether your current setup can handle the next change, from a new section to a connection with your stock system.', 'wix-vs-custom-website'],
  ['Hire in-house or work with an agency?', 'Think about who will make decisions during the build and who will be there to keep the site running afterwards.', 'in-house-vs-agency'],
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
        <section id="starting-point" className="studio-goals" aria-labelledby="goals-heading">
          <div className="studio-wrap studio-section" data-studio-reveal>
            <h2 id="goals-heading">What would make work easier?</h2>
            <div className="studio-goal-grid">
              {goals.map(({ title, description, service, to, icon }) => (
                <Link key={to} to={to} className="studio-goal">
                  <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    {icon === 'browser' && <path d="M4 6h24v20H4zM4 11h24M8 15h9v7H8zM20 16h4m-4 5h4" />}
                    {icon === 'search' && <><circle cx="14" cy="14" r="8" /><path d="m20 20 7 7M10 14h8" /></>}
                    {icon === 'workflow' && <path d="M4 6h9v8H4zM19 18h9v8h-9zM13 10h10v8M8 14v8h11" />}
                  </svg>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span>{service} <span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <Services />
        <BookingExample />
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
        <section className="studio-team" aria-labelledby="process-heading">
          <div className="studio-wrap studio-section studio-split">
            <div className="studio-team-copy" data-studio-reveal>
              <h2 id="process-heading">From the first call to launch</h2>
              <p>You’ll know what’s being built, when you can review it, and how to manage it afterwards.</p>
              <Link className="studio-link" to="/how-we-work">Follow a project from start to finish <span aria-hidden="true">↗</span></Link>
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
        <section className="studio-planning" aria-labelledby="planning-heading">
          <div className="studio-wrap studio-section" data-studio-reveal>
            <div className="studio-section-head">
              <h2 id="planning-heading">Decisions before you build</h2>
              <Link className="studio-link" to="/how-we-work">Prepare your brief <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="studio-planning-grid">
              {planningGuides.map(([title, description, slug]) => (
                <article key={slug}>
                  <h3><Link to={'/compare/' + slug}>{title} <span aria-hidden="true">↗</span></Link></h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
