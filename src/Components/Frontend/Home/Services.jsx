import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'web',
    name: 'Web development',
    icon: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
    heading: 'Build a site your team can use',
    description: 'Choose WordPress if your team needs to edit the site day to day, or React for custom features like dashboards and bookings.',
    examples: ['New websites and redesigns', 'Booking flows and customer portals', 'Performance and mobile improvements'],
    links: [
      { label: 'WordPress', to: '/services/wordpress-development' },
      { label: 'Online stores', to: '/services/ecommerce-development' },
      { label: 'React', to: '/services/react-development' },
    ],
  },
  {
    id: 'seo',
    name: 'SEO services',
    icon: <><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M6 11l3-3 2 2 3-3" /></>,
    heading: 'Help customers find you',
    description: 'We look at what people search for, where they land, and what leads them to get in touch.',
    examples: ['Technical SEO audits', 'Search-friendly service and product pages', 'Local search and keyword research'],
    links: [
      { label: 'SEO services', to: '/services/seo-services' },
    ],
  },
  {
    id: 'marketing',
    name: 'Digital marketing',
    icon: <path d="M4 9h4l12-5v15L8 14H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2ZM8 9v5m-3 0 2 6h4l-2-6" />,
    heading: 'Find the channels that bring in inquiries',
    description: 'Plan campaigns and follow-up around what a useful lead looks like for your business.',
    examples: ['Paid campaigns and landing pages', 'Content calendars and social media', 'Campaign tracking and reporting'],
    links: [
      { label: 'Digital marketing', to: '/services/digital-marketing' },
      { label: 'Paid advertising', to: '/services/ai-ads-marketing' },
    ],
  },
  {
    id: 'automation',
    name: 'AI & automation',
    icon: <><rect x="2" y="3" width="7" height="7" rx="2" /><rect x="15" y="14" width="7" height="7" rx="2" /><path d="M9 6.5h6a3.5 3.5 0 0 1 3.5 3.5v4M15 17.5H9A3.5 3.5 0 0 1 5.5 14v-4" /></>,
    heading: 'Take repeat tasks off your list',
    description: 'We connect the tools you already use so your team spends less time passing information around and following up by hand.',
    examples: ['Routing new inquiries', 'Booking and reminder messages', 'Syncing information between apps'],
    links: [
      { label: 'AI automation', to: '/services/ai-automation-services' },
      { label: 'n8n workflows', to: '/services/n8n-automation' },
    ],
  },
];

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((service) => service.id === activeId);

  return (
    <section className="studio-wrap studio-section studio-services" id="services" aria-labelledby="services-heading">
      <div className="studio-section-head">
        <h2 id="services-heading">What can we help with?</h2>
        <Link className="studio-link" to="/services">All services <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="studio-service-picker" data-studio-reveal>
        <div className="studio-service-options" role="group" aria-label="Choose a service">
          {services.map(({ id, name, icon }) => (
            <button key={id} type="button" aria-pressed={activeId === id} aria-controls="studio-service-detail" onClick={() => setActiveId(id)}>
              <span className="studio-service-option-name">
                <svg className="studio-service-symbol" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                {name}
              </span>
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <div className="studio-service-detail" id="studio-service-detail" aria-live="polite">
          <div className="studio-service-content" key={activeService.id}>
            <h3>{activeService.heading}</h3>
            <p>{activeService.description}</p>
            <ul className="studio-service-examples">
              {activeService.examples.map((example) => <li key={example}>{example}</li>)}
            </ul>
            <ul className="studio-service-links">
              {activeService.links.map(({ label, to }) => (
                <li key={to}><Link className="studio-link" to={to}>{label} <span aria-hidden="true">↗</span></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
