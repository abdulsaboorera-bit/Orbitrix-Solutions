import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import PageIntro from '../../PageIntro';
import SEO from '../../SEO'
import ContactForm from './ContactForm'
import FAQ from './FAQ'
import contactQuestions from './contactQuestions'
import ClientFeedback from '../Testimonials/ClientFeedback'
import Footer from '../../Footer'
import Breadcrumbs from '../../Breadcrumbs'
import './index.css'

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: contactQuestions.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const contactInfo = [
  {
    icon: faHouse,
    title: 'Based in Lahore',
    lines: ['Lahore, Pakistan', 'Working with clients remotely'],
  },
  {
    icon: faPhone,
    title: 'Call Us',
    lines: ['+92 328 467 8752', 'Mon–Sat, 9 am–6 pm Pakistan time'],
    link: 'tel:+923284678752',
  },
  {
    icon: faEnvelope,
    title: 'Email Us',
    lines: ['info@orbitrixsolutions.com', 'Send us a link or a short brief'],
    link: 'mailto:info@orbitrixsolutions.com',
  },
  {
    icon: faWhatsapp,
    title: 'WhatsApp',
    lines: ['Message us on WhatsApp'],
    link: 'https://wa.me/qr/7GSRQFMD6AMZG1',
  },
]

const Index = () => {
  return (
    <main id="main-content">
      <SEO
        title="Contact Orbitrix Solutions | Discuss Your Project"
        description="Get in touch with Orbitrix Solutions for custom web development, SEO, AI automation, and digital marketing. Send a brief, email us or arrange a call."
        keywords="contact Orbitrix Solutions, free quote web development, SEO agency contact, digital marketing consultation, book a call"
        schema={contactSchema}
      />

      <Breadcrumbs />

      {/* Hero */}
      <PageIntro
        label="Contact Orbitrix"
        title="Tell us what you’re working on"
        description="A few lines about what you need are enough to start. If you already have a site, send us the link. We’ll follow up to discuss what the project could involve."
      >
        <div className="page-intro-actions">
          <a className="page-intro-primary" href="#contact-form">Send us a note <span aria-hidden="true">&darr;</span></a>
          <a className="page-intro-secondary" href="mailto:info@orbitrixsolutions.com">Email Orbitrix</a>
        </div>
      </PageIntro>

      {/* Contact Info + Form */}
      <section className="contact-section">
        <div className="contact-grid">
          {/* Left: Info Cards */}
          <div className="contact-info-col">
            <div className="contact-info-header reveal-left">
              <h2>Reach us directly</h2>
            </div>
            <div className="contact-info-cards stagger-children">
              {contactInfo.map((item, i) => (
                <div className="contact-card reveal-left" key={item.title} style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="contact-card-inner">
                    <span className="contact-icon">
                      <FontAwesomeIcon icon={item.icon} />
                    </span>
                    <div className="contact-card-text">
                      <div className="contact-card-title">{item.title}</div>
                      {item.link ? (
                        <a href={item.link} className="contact-card-link">
                          {item.lines.map((l, j) => <span key={j}>{l}</span>)}
                        </a>
                      ) : (
                        item.lines.map((l, j) => <div key={j} className="contact-card-line">{l}</div>)
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="contact-next">
              <h3>After you send your message</h3>
              <p>We’ll review the link or example you share and reply by email. If a short call would help, we’ll suggest a time and let you know who to include.</p>
            </aside>
          </div>

          {/* Right: Form */}
          <div className="reveal-right" id="contact-form">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="contact-map-section reveal-scale">
        <div className="contact-map-container">
          <iframe
            title="Lahore, Pakistan"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13604.674541956339!2d74.32692455!3d31.5494934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904b0c0a1b0b3%3A0x8c1b3e6f2a5d8e0!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1"
            width="100%"
            height="320"
            style={{ border: 0, borderRadius: '16px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Internal Links */}
      <section className="contact-explore reveal-blur">
        <h2 style={{ marginBottom: '16px' }}>
          Get to know Orbitrix
        </h2>
        <div className="contact-explore-links">
          <Link to="/about" className="contact-explore-btn">About Us</Link>
          <Link to="/projects" className="contact-explore-btn outline">Our Projects</Link>
          <Link to="/blog" className="contact-explore-btn outline">Blog</Link>
        </div>
      </section>

      <ClientFeedback compact />
      <FAQ />
      <Footer />
    </main>
  )
}

export default Index
