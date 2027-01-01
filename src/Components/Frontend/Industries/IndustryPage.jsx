import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import industryData from './industryData';
import Questions from '../../Questions';
import PageIntro, { PageSections, PageGuide } from '../../PageIntro';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import Footer from '../../Footer';
import './Industries.css';

const serviceRoutes = {
  'Website Redesign': 'website-redesign',
  'E-commerce Development': 'ecommerce-development',
  'Website Maintenance': 'website-maintenance',
  'React Web Development': 'react-development',
  'WordPress Development': 'wordpress-development',
  'SEO Services': 'seo-services',
  'Digital Marketing': 'digital-marketing',
  'AI Automation Services': 'ai-automation-services',
  'AI Automation': 'ai-automation-services',
  'AI Ads & Marketing': 'ai-ads-marketing',
  'Social Media Marketing': 'social-media-account-management',
};

const IndustryPage = () => {
  const { industry } = useParams();
  const data = Object.hasOwn(industryData, industry) && industryData[industry];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [industry]);

  if (!data) {
    return (
      <main id="main-content">
        <div className="industry-not-found">
          <h1>Industry Not Found</h1>
          <p>The industry page you are looking for does not exist.</p>
          <Link to="/" className="industry-back-link">
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Home
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const otherIndustries = Object.entries(industryData).filter(([key]) => key !== industry);

  const industrySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Web Development for ${data.title.replace('Web Development for ', '')}`,
    "description": data.description.substring(0, 300),
    "provider": {
      "@type": "Organization",
      "name": "Orbitrix Solutions",
      "url": "https://orbitrixsolutions.com"
    },
    "areaServed": [
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "Canada" },
      { "@type": "Country", "name": "United Kingdom" }
    ],
    "serviceType": "Industry-Specific Web Development",
    "url": `https://orbitrixsolutions.com/industries/${industry}`
  };

  return (
    <main id="main-content">
      <SEO
        title={`${data.title} | Orbitrix Solutions`}
        description={data.subtitle}
        keywords={`${data.title}, web development ${industry}, SEO ${industry}, Orbitrix Solutions ${industry}`}
        schema={industrySchema}
      />

      <Breadcrumbs currentLabel={data.title} />

      <PageIntro label="Industries" title={data.title} description={data.subtitle}>
        <div className="page-intro-actions">
          <Link className="page-intro-primary" to="/contact">Talk through your project <span aria-hidden="true">&#8599;</span></Link>
          <Link className="page-intro-secondary" to="/industries">All industries</Link>
        </div>
      </PageIntro>
      <PageSections items={[['industry-challenges', 'Common challenges'], ['industry-solutions', 'What we can build'], ['industry-services', 'Recommended services'], ['industry-example', 'Example brief'], ['industry-questions', 'Questions']]} />

      <section className="industry-content">
        <div className="industry-container">
          <div className="industry-main">
            <h2>Planning your website</h2>
            <p>{data.description}</p>

            <div className="industry-challenges" id="industry-challenges">
              <h3>What often gets in the way</h3>
              <ul>
                {data.challenges.map((challenge, i) => (
                  <li key={i}>
                    <FontAwesomeIcon icon={faCheckCircle} className="industry-check-problem" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>

            <div className="industry-solutions" id="industry-solutions">
              <h3>What we can build</h3>
              <ul>
                {data.solutions.map((solution, i) => (
                  <li key={i}>
                    <FontAwesomeIcon icon={faCheckCircle} className="industry-check" />
                    {solution}
                  </li>
                ))}
              </ul>
            </div>

            <div className="industry-services-section" id="industry-services">
              <h3>Recommended Services</h3>
              <div className="industry-service-tags">
                {data.services.map((service, i) => (
                  <Link key={i} className="industry-service-tag" to={`/services/${serviceRoutes[service]}`}>{service} ↗</Link>
                ))}
              </div>
            </div>
          </div>

          <div className="industry-sidebar">
            <div className="industry-cta-box">
              <h3>What needs to work better?</h3>
              <p>Tell us what your customers need to do, and where your current site makes that difficult.</p>
              <a
                className="industry-cta-btn"
                href="https://wa.me/qr/7GSRQFMD6AMZG1"
                target="_blank"
                rel="noreferrer"
              >
                Free Consultation
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>

            <div className="industry-other-box">
              <h3>Other Industries</h3>
              <div className="industry-other-links">
                {otherIndustries.map(([key, ind]) => (
                  <Link key={key} to={`/industries/${key}`} className="industry-other-link">
                    {ind.title.replace('Web Development for ', '')}
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="page-guide-band">
        <PageGuide id="industry-example" title={data.example} intro={data.situation} items={data.steps} />
      </div>
      <section className="page-shell page-guide" id="industry-questions" aria-labelledby="industry-questions-title">
        <div>
          <h2 id="industry-questions-title">Before you start</h2>
          <p>What’s the question your team answered most often last week? Send us an example without personal details and we can use it to sketch the first page.</p>
          <Link to="/contact">Talk through your idea ↗</Link>
        </div>
        <Questions key={industry} openFirst items={data.questions.map(([question, answer]) => ({ question, answer }))} />
      </section>
      <Footer />
    </main>
  );
};

export default IndustryPage;
