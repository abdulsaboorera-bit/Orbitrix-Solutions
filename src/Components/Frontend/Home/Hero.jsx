import React from 'react';
import { Link } from 'react-router-dom';
import design from '../../../Images/responsive-design.webp';
import smallDesign from '../../../Images/responsive-design-small.webp';

export default function Hero() {
  return (
    <section className="studio-hero" aria-labelledby="home-heading">
      <div className="studio-wrap studio-hero-layout">
        <div className="studio-hero-copy">
          <p className="studio-label">Orbitrix Solutions · Lahore, Pakistan</p>
          <h1 id="home-heading">Websites built for <span>what comes next.</span></h1>
          <p className="studio-intro">
            Getting someone to your website is half the job. We help them find what they need, book a service or ask for a quote, then make sure your team can follow up.
          </p>
          <div className="studio-actions">
            <Link className="studio-button" to="/contact">Discuss your project <span aria-hidden="true">↗</span></Link>
            <Link className="studio-link" to="/projects">Explore our work <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="studio-hero-photo">
          <img src={design} srcSet={`${smallDesign} 680w, ${design} 1280w`} sizes="(max-width: 850px) min(90vw, 560px), min(44vw, 600px)"
            width="1280" height="1024" alt="A responsive website shown in layers, from its technical foundation to its desktop and mobile layouts" fetchPriority="high" />
        </div>
      </div>
      <nav className="studio-wrap studio-shortcuts" aria-label="Explore our expertise">
        <Link to="/services">Web development <span aria-hidden="true">↗</span></Link>
        <Link to="/services/digital-marketing">Digital marketing <span aria-hidden="true">↗</span></Link>
        <Link to="/services/seo-services">SEO services <span aria-hidden="true">↗</span></Link>
        <Link to="/services/ai-automation-services">AI automation <span aria-hidden="true">↗</span></Link>
      </nav>
    </section>
  );
}
