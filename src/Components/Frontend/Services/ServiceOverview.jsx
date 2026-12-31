import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import servicesData from './servicesData';
import serviceDetailsContent from './serviceDetailsContent';

const ServiceOverview = () => {
  return (
    <section id="all-services" className="services-overview-section">
      <div className="services-overview-container">
        <div className="services-overview-header reveal-blur">
          <h2>Find the right service</h2>
          <p>
            Each service explains what we can build or improve and how to get started.
          </p>
        </div>

        <div className="services-overview-grid">
          {servicesData.map((service, index) => (
            <article
              key={service.id}
              className="services-overview-card reveal"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="services-overview-card-top">
                <FontAwesomeIcon icon={service.icon} className="services-overview-card-icon" />
              </div>
              <h3>{service.title}</h3>
              <p>{serviceDetailsContent[service.id].lead}</p>
              <div className="services-overview-card-link">
                <Link to={service.slug} aria-label={`Learn about ${service.title}`}>
                  Learn More
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
