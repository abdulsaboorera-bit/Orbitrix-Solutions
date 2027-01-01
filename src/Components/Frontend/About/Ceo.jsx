import React from 'react'
import { Link } from 'react-router-dom';
import PageIntro, { PageGuide } from '../../PageIntro';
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

      <div className="page-guide-band">
        <PageGuide id="engineering" title="The decisions behind a build"
          intro="Abdul’s work connects what visitors see with the tools the team uses behind the scenes. Take a class booking. A teacher needs to publish dates, a student wants a place and the organiser needs a dependable attendance list."
          items={[
            ['What can the team edit?', 'A WordPress page can give the teacher a way to change the class description, add a photo and explain what to bring. A useful test is whether the teacher can publish the next class independently.'],
            ['Where does the booking live?', 'If the organiser already has a booking tool, the first step is to see what it supports. A custom React screen may be useful when people need to compare several dates, locations or options in one place.'],
            ['What happens if a connection fails?', 'A missing confirmation email should be distinguishable from a failed booking. Tracing a test request through the application and its integrations helps staff decide when to resend a message and when to investigate.'],
          ]}>
          <Link to="/compare/wordpress-vs-react">Compare WordPress and React ↗</Link>
        </PageGuide>
      </div>
      <PageGuide id="working-together" title="What to share with the team"
        intro="A short note about a recurring difficulty is enough to start a conversation. For a rebuild, include a link to something you want to keep as well as something you want to change."
        items={[
          ['A task we can walk through', 'Describe the starting page, what you click and where you have to stop and call someone. A screenshot with identifying details removed is helpful.'],
          ['A sign the change has worked', 'Tell us what should happen on a good day. For example, an organiser can open a class list and see every confirmed student without comparing two spreadsheets.'],
        ]}>
        <Link to="/contact">Start a conversation ↗</Link>
      </PageGuide>
      <Footer />
    </main>
  )
}

export default Ceo
