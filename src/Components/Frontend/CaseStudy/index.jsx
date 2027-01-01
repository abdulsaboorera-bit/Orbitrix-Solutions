import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faArrowLeft,
  faCheck,
  faCogs,
  faShareAlt,
  faCalendarAlt,
  faUser,
  faIndustry,
  faClipboardList,
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';
import PageIntro, { PageSections } from '../../PageIntro';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import Footer from '../../Footer';
import CaseStudyGallery from './CaseStudyGallery';
import { hasCaseStudyGallery } from './caseStudyCaptures';
import SearchPerformance from '../Services/SearchPerformance';
import { getProjectBySlug, getRelatedProjects, getAdjacentProjects } from '../../../Data/projects';
import planningNotes from './planningNotes';
import './index.css';
const CaseStudy = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const notes = planningNotes[slug];

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const isSearch = project.category === 'seo';
  const showResults = project.category === 'website-development';
  const hasScreens = hasCaseStudyGallery(slug);
  const sections = [
    ['cs-challenge', 'The brief'],
    ['cs-solution', 'What we built'],
    ...(hasScreens ? [['cs-screens', 'Screenshots']] : []),
    ...(isSearch ? [['cs-search', 'Search reports']] : []),
    ...(showResults ? [['cs-results', 'Results']] : []),
    ['cs-deliverables', 'Deliverables'],
    ...(notes ? [['cs-planning', 'Planning notes']] : []),
  ];
  const related = getRelatedProjects(slug, 3);
  const { prev, next } = getAdjacentProjects(slug);

  const shareUrl = `https://orbitrixsolutions.com/projects/${slug}`;
  const shareText = `Check out this case study: ${project.name} by Orbitrix Solutions`;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'CaseStudy',
    name: `${project.name} Case Study – Orbitrix Solutions`,
    description: project.shortDescription,
    author: { '@type': 'Organization', name: 'Orbitrix Solutions' },
    publisher: {
      '@type': 'Organization',
      name: 'Orbitrix Solutions',
      url: 'https://orbitrixsolutions.com',
    },
    url: shareUrl,
    image: project.heroImage,
    about: {
      '@type': 'Organization',
      name: project.projectDetails.client,
    },
  };

  return (
    <main id="main-content">
      <SEO
        title={project.seoTitle || `${project.name} Case Study | Orbitrix Solutions`}
        description={project.seoDescription || project.shortDescription}
        keywords={project.seoKeywords || `${project.name}, ${project.categoryLabel}, case study, Orbitrix Solutions, ${project.technologies.join(', ')}`}
        canonicalUrl={shareUrl}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Breadcrumbs currentLabel={project.name} />

      <article className="case-study-page" aria-label={`Case study: ${project.name}`}>
        <PageIntro label={project.categoryLabel} title={project.name} description={project.shortDescription}>
          <div className="page-intro-actions">
            {(hasScreens || isSearch) && (
              <a className="page-intro-primary" href={hasScreens ? '#cs-screens' : '#cs-search'}>
                {hasScreens ? 'See screenshots' : 'See search reports'} <span aria-hidden="true">↓</span>
              </a>
            )}
            <Link to="/projects" className="page-intro-secondary">All case studies</Link>
          </div>
        </PageIntro>
        <PageSections items={sections} />

        <div className="cs-container">
          {/* Project Meta Bar */}
          <div className="cs-meta-bar reveal-blur">
            <div className="cs-meta-item">
              <FontAwesomeIcon icon={faUser} className="cs-meta-icon" />
              <div>
                <span className="cs-meta-label">Client</span>
                <span className="cs-meta-value">{project.projectDetails.client}</span>
              </div>
            </div>
            <div className="cs-meta-item">
              <FontAwesomeIcon icon={faCalendarAlt} className="cs-meta-icon" />
              <div>
                <span className="cs-meta-label">Timeline</span>
                <span className="cs-meta-value">{project.projectDetails.timeline}</span>
              </div>
            </div>
            <div className="cs-meta-item">
              <FontAwesomeIcon icon={faIndustry} className="cs-meta-icon" />
              <div>
                <span className="cs-meta-label">Industry</span>
                <span className="cs-meta-value">{project.projectDetails.industry}</span>
              </div>
            </div>
            <div className="cs-meta-item">
              <FontAwesomeIcon icon={faClipboardList} className="cs-meta-icon" />
              <div>
                <span className="cs-meta-label">Status</span>
                <span className={`cs-meta-value cs-status ${project.status === 'Live' ? 'live' : 'progress'}`}>{project.status}</span>
              </div>
            </div>
          </div>

          {/* Challenge */}
          <section className="cs-section reveal-left" aria-labelledby="cs-challenge">
            <div className="cs-section-header">
              <span className="cs-section-number">01</span>
              <h2 id="cs-challenge">What the client needed</h2>
            </div>
            <p className="cs-section-text">{project.challenge}</p>
          </section>

          {/* Approach */}
          <section className="cs-section cs-section-alt reveal-right" aria-labelledby="cs-approach">
            <div className="cs-section-header">
              <span className="cs-section-number">02</span>
              <h2 id="cs-approach">How we approached it</h2>
            </div>
            <p className="cs-section-text">{project.approach}</p>
          </section>

          {/* Solution */}
          <section className="cs-section reveal-left" aria-labelledby="cs-solution">
            <div className="cs-section-header">
              <span className="cs-section-number">03</span>
              <h2 id="cs-solution">What we built</h2>
            </div>
            <p className="cs-section-text">{project.solution}</p>
          </section>

          {hasScreens && <CaseStudyGallery key={slug} project={project} />}

          {isSearch && (
            <section id="cs-search" className="cs-search" aria-labelledby="search-performance-title">
              <SearchPerformance />
              <p className="cs-search-note">These supplied reports illustrate how we read search performance. The property names were omitted from the screenshots.</p>
            </section>
          )}

          {showResults && (
            <section className="cs-results reveal-scale" aria-labelledby="cs-results">
              <div className="cs-section-header"><h2 id="cs-results">What changed</h2></div>
              <div className="cs-results-grid">
                {project.results.map(({ metric, label }) => (
                  <div key={label} className="cs-result-card">
                    <span className="cs-result-metric">{metric}</span>
                    <span className="cs-result-label">{label}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technologies */}
          <section className="cs-section cs-section-alt reveal-left" aria-labelledby="cs-tech">
            <div className="cs-section-header">
              <FontAwesomeIcon icon={faCogs} className="cs-section-icon" />
              <h2 id="cs-tech">Technologies Used</h2>
            </div>
            <div className="cs-tech-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="cs-tech-tag">{tech}</span>
              ))}
            </div>
          </section>

          {/* Deliverables */}
          <section className="cs-section reveal-right" aria-labelledby="cs-deliverables">
            <div className="cs-section-header">
              <FontAwesomeIcon icon={faClipboardList} className="cs-section-icon" />
              <h2 id="cs-deliverables">Key Deliverables</h2>
            </div>
            <ul className="cs-deliverables-list">
              {project.projectDetails.deliverables.map((item) => (
                <li key={item}>
                  <FontAwesomeIcon icon={faCheck} className="cs-check-icon" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Testimonial */}
          {showResults && project.testimonial && (
            <section className="cs-testimonial reveal-scale" aria-label="Client testimonial">
              <div className="cs-quote-icon">&ldquo;</div>
              <blockquote className="cs-testimonial-quote">
                {project.testimonial.quote}
              </blockquote>
              <div className="cs-testimonial-author">
                <strong>{project.testimonial.author}</strong>
                <span>{project.testimonial.role}</span>
              </div>
            </section>
          )}

          {notes && (
            <section id="cs-planning" className="cs-planning" aria-labelledby="cs-planning-title">
              <p className="cs-planning-label">Planning something similar?</p>
              <h2 id="cs-planning-title">{notes.title}</h2>
              <p>{notes.context}</p>
              {notes.checks.map(([title, detail]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
              <Link to={'/services/' + notes.link[0]}>{notes.link[1]} <span aria-hidden="true">↗</span></Link>
            </section>
          )}

          {/* Social Sharing */}
          <div className="cs-share reveal-blur" aria-label="Share this case study">
            <span className="cs-share-label">
              <FontAwesomeIcon icon={faShareAlt} />
              Share this case study
            </span>
            <div className="cs-share-links">
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
                className="cs-share-btn"
                aria-label="Share on LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="cs-share-btn"
                aria-label="Share on Facebook"
              >
                <FontAwesomeIcon icon={faFacebook} />
              </a>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <nav className="cs-nav reveal-blur" aria-label="Previous and next case studies">
            <Link to={`/projects/${prev.slug}`} className="cs-nav-link cs-nav-prev" aria-label={`Previous project: ${prev.name}`}>
              <FontAwesomeIcon icon={faArrowLeft} className="cs-nav-arrow" />
              <div className="cs-nav-text">
                <span className="cs-nav-direction">Previous</span>
                <span className="cs-nav-name">{prev.name}</span>
              </div>
            </Link>
            <Link to={`/projects/${next.slug}`} className="cs-nav-link cs-nav-next" aria-label={`Next project: ${next.name}`}>
              <div className="cs-nav-text">
                <span className="cs-nav-direction">Next</span>
                <span className="cs-nav-name">{next.name}</span>
              </div>
              <FontAwesomeIcon icon={faArrowRight} className="cs-nav-arrow" />
            </Link>
          </nav>

          {/* Related case studies */}
          {related.length > 0 && (
            <section className="cs-related reveal-scale" aria-labelledby="cs-related-heading">
              <h2 id="cs-related-heading">Related Projects</h2>
              <div className="cs-related-grid">
                {related.map((rel) => (
                  <Link to={`/projects/${rel.slug}`} key={rel.slug} className="cs-related-card">
                    <div className="cs-related-thumb">
                      {rel.thumb ? (
                        <img src={rel.thumb} alt="" loading="lazy" width="800" height="380" decoding="async" />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: '#0b5c61', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
                          {rel.name}
                        </div>
                      )}
                    </div>
                    <div className="cs-related-body">
                      <span className="cs-related-category">{rel.categoryLabel}</span>
                      <h3>{rel.name}</h3>
                      <span className="cs-related-link">
                        View Case Study
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* All case studies */}
          <div className="cs-back reveal-blur">
            <Link to="/projects" className="cs-back-link">
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to All Projects
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
};

export default CaseStudy;
