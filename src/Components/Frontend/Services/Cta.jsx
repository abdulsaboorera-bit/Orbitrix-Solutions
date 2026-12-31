import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const Cta = () => {
  return (
    <section className="cta-services-section">
      <div className="cta-services-container">
        <div className="cta-services-card reveal">
          <div className="cta-services-content">
            <h2>Unsure where to start?</h2>
            <p>
              Show us one part of your website or workflow that slows you down. We’ll help identify what to keep, what to change and which details we need to plan the work.
            </p>
            <div className="cta-services-actions">
              <a
                className="cta-services-btn cta-services-btn-whatsapp"
                href="https://wa.me/qr/7GSRQFMD6AMZG1"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                WhatsApp Us
              </a>
              <a
                className="cta-services-btn cta-services-btn-email"
                href="mailto:info@orbitrixsolutions.com"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                Email Us
              </a>
              <Link className="cta-services-btn cta-services-btn-quote" to="/contact">
                Describe your project
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
