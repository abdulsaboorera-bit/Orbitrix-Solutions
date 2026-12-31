import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faChevronDown } from '@fortawesome/free-solid-svg-icons';

const Hero = () => {
  return (
    <section className="services-hero-section">
      <div className="services-hero-bg-grid" aria-hidden="true">
        <div className="grid-line grid-line-h" style={{ top: '20%' }}></div>
        <div className="grid-line grid-line-h" style={{ top: '50%' }}></div>
        <div className="grid-line grid-line-h" style={{ top: '80%' }}></div>
        <div className="grid-line grid-line-v" style={{ left: '20%' }}></div>
        <div className="grid-line grid-line-v" style={{ left: '50%' }}></div>
        <div className="grid-line grid-line-v" style={{ left: '80%' }}></div>
      </div>

      <div className="services-hero-orbs" aria-hidden="true">
        <div className="services-hero-orb orb-1"></div>
        <div className="services-hero-orb orb-2"></div>
        <div className="services-hero-orb orb-3"></div>
      </div>

      <div className="services-hero-container">
        <div className="services-hero-badge">
          <span className="badge-pulse"></span>
          Web development, SEO &amp; automation
        </div>

        <h1 className="services-hero-heading">
          What would make your <span className="heading-accent">day easier?</span>
        </h1>

        <p className="services-hero-description">
          A site your team can update. Search results that bring people to the right page. Fewer hours spent answering the same questions. Tell us what’s getting in the way and we’ll help you work out where to start.
        </p>

        <div className="services-hero-tags">
          <Link className="services-hero-tag" to="/services/wordpress-development">WordPress</Link>
          <Link className="services-hero-tag" to="/services/react-development">React</Link>
          <Link className="services-hero-tag" to="/services/seo-services">SEO</Link>
          <Link className="services-hero-tag" to="/services/ai-automation-services">AI automation</Link>
          <Link className="services-hero-tag" to="/services/digital-marketing">Digital marketing</Link>
        </div>

        <div className="services-hero-actions">
          <Link className="services-hero-btn services-hero-btn-primary" to="/contact">
            Talk through your project
            <FontAwesomeIcon icon={faArrowRight} className="btn-arrow-icon" />
          </Link>
          <a className="services-hero-btn services-hero-btn-secondary" href="#all-services">
            Browse all services
            <FontAwesomeIcon icon={faChevronDown} />
          </a>
        </div>

        <nav className="services-hero-trust" aria-label="Examples of our work">
          <Link className="trust-item" to="/projects/prime-safari-dubai">Tour booking website</Link>
          <Link className="trust-item" to="/projects/fonalize-seo-campaign">Search campaign</Link>
          <Link className="trust-item" to="/projects/ai-voice-agent-salon">Appointment automation</Link>
        </nav>
      </div>
    </section>
  );
};

export default Hero;
