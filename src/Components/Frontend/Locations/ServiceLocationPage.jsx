import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheckCircle,
  faArrowRight,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons';
import PageIntro, { PageSections } from '../../PageIntro';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import Footer from '../../Footer';
import serviceLocations from './serviceLocations';
import './Locations.css';

const ServiceLocationPage = () => {
  const { slug } = useParams();
  const data = serviceLocations[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!data) {
    return (
      <main id="main-content">
        <div className="location-not-found">
          <h1>Service Not Found</h1>
          <p>The service page you are looking for does not exist.</p>
          <Link to="/" className="location-back-link">
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Home
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const otherPages = Object.entries(serviceLocations).filter(
    ([key]) => key !== slug
  );

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${data.service} Services in ${data.location}`,
    description: data.description.substring(0, 300),
    provider: {
      '@type': 'Organization',
      name: 'Orbitrix Solutions',
      url: 'https://orbitrixsolutions.com',
    },
    areaServed: {
      '@type': 'Country',
      name: data.locationShort,
    },
    serviceType: data.service,
    url: `https://orbitrixsolutions.com/services/${data.slug}`,
  };

  return (
    <main id="main-content">
      <SEO
        title={`${data.title} | Orbitrix Solutions`}
        description={data.description.substring(0, 160)}
        keywords={`${data.service.toLowerCase()} ${data.locationShort.toLowerCase()}, ${data.service.toLowerCase()} agency ${data.locationShort.toLowerCase()}, Orbitrix Solutions ${data.locationShort.toLowerCase()}`}
        schema={serviceSchema}
      />

      <Breadcrumbs currentLabel={data.title} />

      <PageIntro label="Working with clients remotely" title={data.title} description={data.subtitle}>
        <div className="page-intro-actions">
          <Link className="page-intro-primary" to="/contact">Talk to us <span aria-hidden="true">&#8599;</span></Link>
          <Link className="page-intro-secondary" to="/locations">Browse locations</Link>
        </div>
      </PageIntro>
      <PageSections items={[['location-options', 'Services'], ['location-focus', 'Planning for your market'], ['location-cities', 'Cities we work with']]} />

      <section className="location-content">
        <div className="location-container">
          <div className="location-main">
            <h2>
              {data.service} Services in {data.cities[0]} & Across{' '}
              {data.location}
            </h2>
            <p>{data.description}</p>

            <div className="location-services" id="location-options">
              <h3>What We Offer</h3>
              <ul>
                {data.services.map((service, i) => (
                  <li key={i}>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className="location-check"
                    />
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="location-why-section" id="location-focus">
              <h3>
                Planning for your market
              </h3>
              <p>{data.whyChoose}</p>
            </div>

            <div className="location-cities" id="location-cities">
              <h3>Cities we work with remotely</h3>
              <div className="location-cities-grid">
                {data.cities.map((city, i) => (
                  <span key={i} className="location-city-tag">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="location-sidebar">
            <div className="location-cta-box">
              <h3>Tell us what you need</h3>
              <p>{data.cta}</p>
              <a
                className="location-cta-btn"
                href="https://wa.me/qr/7GSRQFMD6AMZG1"
                target="_blank"
                rel="noreferrer"
              >
                Free Consultation
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>

            <div className="location-other-box">
              <h3>Other Service Locations</h3>
              <div className="location-other-links">
                {otherPages.map(([key, loc]) => (
                  <Link
                    key={key}
                    to={`/services/${key}`}
                    className="location-other-link"
                  >
                    {loc.title}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ServiceLocationPage;
