import React from 'react';
import Questions from '../../Questions';
import { Link, useParams } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import PageIntro, { PageSections } from '../../PageIntro';
import Footer from '../../Footer';
import servicesData from './servicesData';
import serviceDetailsContent from './serviceDetailsContent';
import serviceExamples from './serviceExamples';
import serviceLocations from '../Locations/serviceLocations';
import LocationPage from '../Locations/LocationPage';
import SearchPerformance from './SearchPerformance';
import './ServiceDetail.css';

const sections = [
  ['deliverables', 'What we can build'],
  ['example', 'An example'],
  ['process', 'How it works'],
  ['tools', 'Tools'],
  ['questions', 'Questions'],
  ['related-services', 'Related services'],
];

const relatedProjects = {
  'ecommerce-development': ['Fonalize', 'fonalize-brand-website'],
  'wordpress-development': ['Prime Safari Dubai', 'prime-safari-dubai'],
  'react-development': ['GetSalons', 'getsalons'],
  'seo-services': ['Fonalize search campaign', 'fonalize-seo-campaign'],
  'ai-automation-services': ['Salon appointment voice agent', 'ai-voice-agent-salon'],
  'n8n-automation': ['AI automation suite', 'ai-automation-suite'],
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const serviceSlug = slug === 'social-media-marketing' ? 'social-media-account-management' : slug;
  const service = servicesData.find(({ id }) => id === serviceSlug);

  if (Object.hasOwn(serviceLocations, slug)) return <LocationPage />;

  if (!service) {
    return (
      <main id="main-content">
        <PageIntro title="Service not found" description="This service page may have moved.">
          <div className="page-intro-actions">
            <Link className="page-intro-primary" to="/services">Browse services</Link>
          </div>
        </PageIntro>
        <Footer />
      </main>
    );
  }

  const detail = serviceDetailsContent[service.id];
  const example = serviceExamples[service.id];
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: detail.lead,
    provider: { '@type': 'Organization', name: 'Orbitrix Solutions', url: 'https://orbitrixsolutions.com' },
    url: `https://orbitrixsolutions.com${service.slug}`,
  };
  const relatedServices = service.relatedLinks.map((link) => servicesData.find((item) => item.slug === link.slug)).filter(Boolean);
  const relatedProject = relatedProjects[service.id];
  const showSearch = service.id === 'seo-services';
  const showAutomation = service.id === 'ai-automation-services';
  const pageSections = [
    ...sections.slice(0, 2),
    ...(showSearch ? [['search-performance', 'Search reports']] : []),
    ...(showAutomation ? [['automation-workflows', 'Workflow screenshots']] : []),
    ...sections.slice(2),
  ];

  return (
    <main id="main-content" className="service-guide">
      <SEO title={`${service.title} | Orbitrix Solutions`} description={detail.lead} schema={serviceSchema} canonicalUrl={serviceSchema.url} />
      <Breadcrumbs currentLabel={service.title} />

      <PageIntro label="Orbitrix services" title={service.title} description={detail.lead}>
        <div className="page-intro-actions">
          <Link className="page-intro-primary" to={`/contact?service=${service.id}`}>Talk through your project <span aria-hidden="true">↗</span></Link>
          <a className="page-intro-secondary" href="#deliverables">See what we can build <span aria-hidden="true">↓</span></a>
        </div>
      </PageIntro>
      <PageSections items={pageSections} />

      <section id="deliverables" className="service-guide-section page-shell" aria-labelledby="deliverables-title">
        <div className="service-guide-columns">
          <div>
            <h2 id="deliverables-title">What we can build</h2>
            <ul className="service-guide-list">{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
          </div>
          <aside className="service-guide-panel" aria-labelledby="start-title">
            <h3 id="start-title">What to bring to the first call</h3>
            <p>{detail.startWith}</p>
            <Link to={`/contact?service=${service.id}`}>Send us a note <span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
        <div className="service-guide-columns service-guide-scope">
          <div>
            <h3>What’s included in the scope</h3>
            <ul className="service-guide-list">{service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
          </div>
          <div>
            <h3>Problems we can help with</h3>
            <ul className="service-guide-list">{service.problemsSolved.map((problem) => <li key={problem}>{problem}</li>)}</ul>
          </div>
        </div>
        {relatedProject && (
          <p className="service-guide-project">
            <strong>Related case study</strong>{' '}
            <Link to={`/projects/${relatedProject[1]}`}>{relatedProject[0]} <span aria-hidden="true">↗</span></Link>
          </p>
        )}
      </section>

      <section id="example" className="service-guide-section page-shell service-guide-example" aria-labelledby="example-title">
        <div className="service-guide-columns">
          <div>
            <span className="guide-kicker">An example brief</span>
            <h2 id="example-title">{example.title}</h2>
            <p>{example.situation}</p>
            <h3>How we’d approach it</h3>
            <p>{example.approach}</p>
            <p>{example.decision}</p>
          </div>
          <div className="service-guide-review">
            <h3>Questions we’d test together</h3>
            <ol>{example.checks.map((check) => <li key={check}>{check}</li>)}</ol>
            <h3>What you’d take away</h3>
            <p>{example.handover}</p>
          </div>
        </div>
      </section>

      {showSearch && (
        <section id="search-performance" className="service-guide-section page-shell" aria-labelledby="search-performance-title">
          <SearchPerformance />
        </section>
      )}

      {showAutomation && (
        <section id="automation-workflows" className="service-guide-section page-shell" aria-labelledby="automation-workflows-title">
          <h2 id="automation-workflows-title">See how a request moves through a workflow</h2>
          <p>These Orbitrix workflow demos use sample requests. Open a case study to see the steps and what happens when a colleague needs to take over.</p>
          <div className="service-guide-columns automation-cases">
            <Link className="service-guide-related" to="/projects/ai-voice-agent-salon">
              <img src="/case-studies/ai-voice-agent-salon-demo.webp" alt="A sample salon call passes through availability checking and appointment confirmation" loading="lazy" decoding="async" />
              <h3>Salon appointment voice agent <span aria-hidden="true">↗</span></h3>
              <p>Check availability, confirm an appointment and pass special requests to staff.</p>
            </Link>
            <Link className="service-guide-related" to="/projects/ai-whatsapp-chatbot">
              <img src="/case-studies/ai-whatsapp-chatbot-demo.webp" alt="A sample WhatsApp request passes through a reply and handoff workflow" loading="lazy" decoding="async" />
              <h3>WhatsApp assistant <span aria-hidden="true">↗</span></h3>
              <p>Answer routine messages and hand a conversation over with the context intact.</p>
            </Link>
          </div>
        </section>
      )}

      <section id="process" className="service-guide-band" aria-labelledby="process-title">
        <div className="service-guide-section page-shell">
          <h2 id="process-title">How it works</h2>
          <ol className="service-guide-steps">
            {detail.process.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="tools" className="service-guide-section page-shell" aria-labelledby="tools-title">
        <h2 id="tools-title">Tools we work with</h2>
        <p>{detail.toolAdvice}</p>
        <ul className="service-guide-tags">{detail.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      </section>

      <section id="questions" className="service-guide-band" aria-labelledby="questions-title">
        <div className="service-guide-section page-shell service-guide-columns">
          <h2 id="questions-title">Common questions</h2>
          <Questions key={service.id} items={service.faq} />
        </div>
      </section>

      <section id="related-services" className="service-guide-section page-shell" aria-labelledby="related-title">
        <div className="service-guide-section-head">
          <h2 id="related-title">Related services</h2>
          <Link to="/services">Browse all services <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-guide-columns">
          {relatedServices.map((item) => (
            <Link className="service-guide-related" to={item.slug} key={item.id}>
              <h3>{item.title} <span aria-hidden="true">↗</span></h3>
              <p>{serviceDetailsContent[item.id].lead}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
