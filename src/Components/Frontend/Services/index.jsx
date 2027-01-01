import React from 'react';
import SEO from '../../SEO';
import { Link } from 'react-router-dom';
import PageIntro, { PageGuide, PageSections } from '../../PageIntro';
import ServiceOverview from './ServiceOverview';
import WhyChooseUs from './WhyChooseUs';
import Industries from './Industries';
import Cta from './Cta';
import Footer from '../../Footer';
import Breadcrumbs from '../../Breadcrumbs';
import './index.css';

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Orbitrix Solutions",
  "description": "Professional web development, SEO, AI automation, and digital marketing services for businesses in the USA, Canada, UK, Germany, and beyond.",
  "url": "https://orbitrixsolutions.com/services",
  "serviceType": ["Web Development", "E-commerce Development", "Website Redesign", "Website Maintenance", "SEO Services", "AI Automation", "n8n Automation", "Digital Marketing", "Social Media Account Management"],
  "areaServed": [
    "United States", "Canada", "United Kingdom", "Germany", "Netherlands"
  ],
  "provider": {
    "@type": "Organization",
    "name": "Orbitrix Solutions",
    "url": "https://orbitrixsolutions.com"
  }
};

const Services = () => {
  return (
    <main id="main-content">
      <SEO
        title="Web Development, SEO & AI Automation Services | Orbitrix"
        description="Custom React & WordPress development, data-driven SEO, AI voice agents, chatbots, n8n automation & digital marketing. Explore examples and see how we work."
        keywords="web development services, React development, WordPress development, SEO services, AI automation, n8n automation, digital marketing agency"
        schema={servicesSchema}
      />
      <Breadcrumbs />
      <PageIntro
        label="Orbitrix services"
        title="Build, improve, and connect what you already use"
        description="Whether you’re planning a new site, fixing search visibility, or taking repeat work off your team’s plate, we can help you find a place to start."
      >
        <div className="page-intro-actions">
          <Link className="page-intro-primary" to="/contact">Talk through your project <span aria-hidden="true">&#8599;</span></Link>
          <a className="page-intro-secondary" href="#all-services">Browse services <span aria-hidden="true">&darr;</span></a>
        </div>
      </PageIntro>
      <PageSections items={[['all-services', 'Services'], ['first-step', 'Choosing a service'], ['service-process', 'How we work'], ['service-industries', 'Industries']]} />
      <ServiceOverview />
      <PageGuide id="first-step" title="Where should you start?"
        intro="Often a site looks dated, inquiries have slowed down and someone is spending hours on manual updates. Start with the one issue that causes the most trouble. The following checks can help narrow it down."
        items={[
          ['You want to rebuild a website', 'List the changes your team needs to make without a developer. A service company that publishes articles and updates office hours often does well with WordPress. If people sign in, manage bookings and work together on live data, a React application may suit you better.'],
          ['Visitors arrive but rarely get in touch', 'Try the main action on a phone. Does the page answer questions about availability and next steps? Is a mandatory form field getting in the way? Fix those points before sending more visitors to the same page. If visits have fallen, review search visibility first.'],
          ['Your staff keep retyping information', 'Follow one inquiry from the inbox to the last system someone updates. A fixed set of steps usually calls for a simple integration. If people need to read and sort free-form messages, an AI assistant may be useful alongside staff review.'],
        ]}>
        <Link to="/how-we-work">See how a project takes shape ↗</Link>
      </PageGuide>
      <WhyChooseUs />
      <Industries />
      <Cta />
      <Footer />
    </main>
  );
};

export default Services;
