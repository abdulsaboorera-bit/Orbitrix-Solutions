import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faExternalLinkAlt, faCode, faSearch, faRobot } from '@fortawesome/free-solid-svg-icons';
import PageIntro, { PageGuide } from '../../PageIntro';
import SEO from '../../SEO';
import Footer from '../../Footer';
import { projects } from '../../../Data/projects';
import './index.css';

const categoryIcons = {
  'website-development': faCode,
  'seo': faSearch,
  'ai-automation': faRobot,
};

const categoryLabels = {
  'website-development': 'Web Development',
  'seo': 'SEO',
  'ai-automation': 'AI Automation',
};

const Projects = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  const filteredProjects = categoryFilter && categoryFilter !== 'all'
    ? projects.filter((p) => p.category === categoryFilter)
    : projects;
  return (
    <main id="main-content">
      <SEO
        title="Our Projects | Web Dev, SEO & AI Automation Portfolio – Orbitrix Solutions"
        description="Browse WordPress and React sites, SEO campaigns and automation workflows from Orbitrix Solutions. Read the project briefs and explore the finished work."
        keywords="web development portfolio, WordPress development, custom websites, SEO services, AI automation, social media automation, Orbitrix Solutions portfolio, responsive web design"
      />

      <PageIntro
        label="Orbitrix portfolio"
        title="Projects we’ve worked on"
        description="Explore websites, search campaigns and automation workflows. Open a case study to see the work behind the interface, from the original brief to the features we delivered."
      />
      <section className="projects-page" aria-label="Projects">
        <nav className="projects-hero-categories" aria-label="Filter projects">
          <Link className="projects-hero-cat" to="/projects" aria-current={!categoryFilter || categoryFilter === 'all' ? 'page' : undefined}>
            All projects
          </Link>
          {Object.entries(categoryLabels).map(([category, label]) => (
            <Link
              className="projects-hero-cat"
              key={category}
              to={`/projects?category=${category}`}
              aria-current={categoryFilter === category ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Category heading */}
        {categoryFilter && categoryFilter !== 'all' && (
          <div className="projects-category-heading">
            Showing <strong>{filteredProjects.length}</strong> {categoryLabels[categoryFilter] || categoryFilter} project{filteredProjects.length !== 1 ? 's' : ''}
            <Link to="/projects" className="projects-category-clear">Clear filter</Link>
          </div>
        )}

        {/* Projects Grid */}
        <div className="projects-grid" role="list" aria-label="Project list">
          {filteredProjects.length === 0 ? (
            <div className="projects-empty">
              <p>No projects found in this category.</p>
              <Link to="/projects" className="projects-cta-btn primary">View All Projects</Link>
            </div>
          ) : (
            filteredProjects.map((project, index) => (
            <article
              key={project.slug}
              className="project-card reveal-scale"
              role="listitem"
              style={{ transitionDelay: `${(index % 3) * 65}ms` }}
            >
              <Link to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View case study: ${project.name}`}>
                <div className="project-thumb">
                  {project.thumb ? (
                    <img src={project.thumb} alt={`${project.name} preview`} loading={index < 2 ? "eager" : "lazy"} width="800" height="380" decoding="async" />
                  ) : (
                    <div className="project-thumb-placeholder" style={{ width: '100%', height: '100%', background: '#0b5c61', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.05em' }}>
                      {project.name}
                    </div>
                  )}
                  <span className={`project-status ${project.status === 'Live' ? 'live' : 'progress'}`}>
                    {project.status}
                  </span>
                  <div className="project-card-overlay">
                    <span className="project-view-case-study">
                      View Case Study
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </div>
                </div>
              </Link>
              <div className="project-body">
                <div className="project-body-text">
                  <span className="project-category-tag">
                    <FontAwesomeIcon icon={categoryIcons[project.category]} className="project-category-icon" />
                    {project.categoryLabel}
                  </span>
                  <h3>{project.name}</h3>
                  <p>{project.shortDescription}</p>
                </div>
                <div className="project-body-actions">
                  <Link to={`/projects/${project.slug}`} className="project-case-study-btn">
                    Case Study
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                  {project.url !== '#' && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="project-visit-btn" aria-label={`Visit ${project.name} website (opens in new tab)`}>
                      <FontAwesomeIcon icon={faExternalLinkAlt} />
                      Visit
                    </a>
                  )}
                </div>
              </div>
            </article>
          )))}
        </div>

      </section>
      <PageGuide id="planning" title="Planning something similar?"
        intro="You don’t need to write a technical brief. Send us the part of a project that caught your eye and a few lines about how your business works."
        items={[
          ['For an online shop', 'Tell us how people compare products and where you manage stock. We can look at search, product options, checkout and what happens when something sells out.'],
          ['For a booking site', 'Explain who controls the calendar, how staff confirm a request and how a customer changes a reservation. These details shape the booking flow more than the number of pages.'],
          ['For an automated workflow', 'Describe the first event and the last action, such as receiving a message and assigning a task. Include one example that needs a person to make a decision.'],
        ]}>
        <Link to="/services">Compare services ↗</Link>
      </PageGuide>

      <Footer />
    </main>
  );
};

export default Projects;
