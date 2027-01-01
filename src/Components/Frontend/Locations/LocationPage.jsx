import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import PageIntro, { PageSections, PageGuide } from '../../PageIntro';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import Footer from '../../Footer';
import locationData from './locationData';
import serviceLocations from './serviceLocations';
import './Locations.css';

export default function LocationPage() {
  const { country, slug } = useParams();
  const regional = Object.hasOwn(serviceLocations, slug) && serviceLocations[slug];
  const market = regional ? regional.country : country;
  const location = Object.hasOwn(locationData, market) && locationData[market];

  if (!location) {
    return (
      <main id="main-content">
        <PageIntro title="Location not found" description="Choose a market to see how we work with teams remotely.">
          <div className="page-intro-actions"><Link className="page-intro-primary" to="/locations">All locations</Link></div>
        </PageIntro>
        <Footer />
      </main>
    );
  }

  const data = regional || location;
  const title = (regional ? regional.service : 'Web Development') + ' for ' + location.audience;
  const path = regional ? '/services/' + slug : '/locations/' + market;
  const alternatives = Object.entries(regional ? serviceLocations : locationData)
    .filter(([key]) => key !== (regional ? slug : market));
  const localGuide = Object.entries(serviceLocations).find(([, item]) => item.country === market);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: data.subtitle,
    provider: { '@type': 'Organization', name: 'Orbitrix Solutions', url: 'https://orbitrixsolutions.com' },
    areaServed: { '@type': 'Country', name: location.name },
    serviceType: regional ? regional.service : 'Web Development',
    url: 'https://orbitrixsolutions.com' + path,
  };

  return (
    <main id="main-content">
      <SEO title={title + ' | Orbitrix Solutions'} description={data.subtitle} schema={schema} canonicalUrl={schema.url} />
      <Breadcrumbs currentLabel={title} />
      <PageIntro label="Working remotely from Lahore" title={title} description={data.subtitle}>
        <div className="page-intro-actions">
          <Link className="page-intro-primary" to={regional ? '/contact?service=' + regional.guide : '/contact'}>Talk to us ↗</Link>
          <Link className="page-intro-secondary" to={regional ? '/locations/' + market : '/locations'}>
            {regional ? 'More for ' + location.name : 'Browse locations'}
          </Link>
        </div>
      </PageIntro>
      <PageSections items={[['location-options', 'Services'], ['location-focus', 'Planning for your market'], ['location-cities', 'Coverage'], ['location-example', 'Example brief']]} />
      <section className="location-content">
        <div className="location-container">
          <div className="location-main">
            <h2>Where we’d start</h2>
            <p>{data.description}</p>
            <div className="location-services" id="location-options">
              <h3>What we can help with</h3>
              <ul>
                {data.services.map((service) => (
                  <li key={service}><FontAwesomeIcon icon={faCheckCircle} className="location-check" />{service}</li>
                ))}
              </ul>
            </div>
            <div className="location-seo-section" id="location-focus">
              <h3>{regional ? 'What to agree before launch' : 'Planning for local search'}</h3>
              <p>{data.focus}</p>
            </div>
            <div className="location-cities" id="location-cities">
              <h3>Working together across cities</h3>
              <p>We work online from Lahore. We’ll agree on a shared time for reviews and keep a written record of decisions so colleagues in other cities can catch up.</p>
              <div className="location-cities-grid">
                {location.cities.map((city) => <span key={city} className="location-city-tag">{city}</span>)}
              </div>
            </div>
          </div>
          <aside className="location-sidebar">
            <div className="location-cta-box">
              <h3>What to bring</h3>
              <p>{data.cta}</p>
              <a className="location-cta-btn" href="https://wa.me/qr/7GSRQFMD6AMZG1" target="_blank" rel="noreferrer">
                Chat on WhatsApp <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
            <div className="location-other-box">
              <h3>{regional ? 'More regional guides' : 'Other markets'}</h3>
              <div className="location-other-links">
                {alternatives.map(([key, item]) => (
                  <Link key={key} to={(regional ? '/services/' : '/locations/') + key} className="location-other-link">
                    {regional ? item.service + ' · ' + locationData[item.country].name : item.name}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
      <div className="page-guide-band">
        <PageGuide id="location-example" title={data.example} intro={data.scenario} items={data.steps}>
          {regional ? (
            <Link to={'/services/' + regional.guide}>Explore the full service ↗</Link>
          ) : localGuide ? (
            <Link to={'/services/' + localGuide[0]}>{localGuide[1].service} for {location.audience} ↗</Link>
          ) : <Link to="/services">Explore our services ↗</Link>}
        </PageGuide>
      </div>
      <Footer />
    </main>
  );
}
