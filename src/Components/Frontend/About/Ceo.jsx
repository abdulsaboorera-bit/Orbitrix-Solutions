import React from 'react'
import PageIntro from '../../PageIntro';
import SEO from '../../SEO'
import Footer from '../../Footer'
import Breadcrumbs from '../../Breadcrumbs'
import ceoPic from '../../../Images/AbdulSaboor.webp'
import './index.css'

const ceoSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "name": "Abdul Saboor - Founder & CEO of Orbitrix Solutions",
  "url": "https://orbitrixsolutions.com/about/ceo",
  "mainEntity": {
    "@type": "Person",
    "name": "Abdul Saboor",
    "jobTitle": "Founder & CEO",
    "worksFor": {
      "@type": "Organization",
      "name": "Orbitrix Solutions",
      "url": "https://orbitrixsolutions.com"
    },
    "sameAs": ["https://abdulsaboor.online"]
  }
}

const Ceo = () => {
  return (
    <main id="main-content">
      <SEO
        title="Meet Our CEO - Abdul Saboor | Orbitrix Solutions"
        description="Meet Abdul Saboor, Founder & CEO of Orbitrix Solutions - a Full Stack Software Engineer and AI Solutions Developer building high-performance digital products."
        keywords="Abdul Saboor, Orbitrix Solutions CEO, Founder, Full Stack Developer, AI Solutions Developer"
        schema={ceoSchema}
      />
      <Breadcrumbs />

      <PageIntro label="Founder profile" title="Abdul Saboor" description="Founder and software engineer at Orbitrix Solutions." />

      <section className="about-section">
        <div className="about-ceo reveal-left">
          <div className="about-ceo-image">
            <img src={ceoPic} alt="Abdul Saboor - Founder and CEO of Orbitrix Solutions" width="711" height="648" loading="lazy" decoding="async" />
          </div>
          <div className="about-ceo-content reveal-right">
            <h2>What Abdul works on</h2>
            <p>Abdul leads development at Orbitrix, building websites and web apps in React and WordPress and integrating the tools businesses use for bookings, inquiries, and follow-up.</p>
            <p>His engineering work spans frontend development, Node.js applications, deployment, and automation. He helps define what needs to be built, tests the customer-facing flows, and prepares the handover so the team can manage what comes next.</p>
            <div className="about-ceo-highlights">
              <span>Full Stack Engineering</span>
              <span>AI-Powered Automation</span>
              <span>SEO &amp; Growth Strategy</span>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="https://abdulsaboor.online"
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '10px 20px', borderRadius: '8px', background: 'var(--orbit-teal)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                Visit Abdul’s website →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default Ceo
