import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageIntro from '../../PageIntro';
import Breadcrumbs from '../../Breadcrumbs';
import SEO from '../../SEO';
import Footer from '../../Footer';
import { projects } from '../../../Data/projects';
import './index.css';

const filters = [
  ['all', 'All case studies'],
  ['website-development', 'Web development'],
  ['seo', 'SEO'],
  ['ai-automation', 'AI automation'],
];

export default function Projects() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const category = filters.some(([key]) => key === requested) ? requested : 'all';
  const entries = projects.filter((project) => category === 'all' || project.category === category);

  return (
    <main id="main-content">
      <SEO title="Case Studies | Orbitrix Solutions"
        description="See how Orbitrix approaches websites, search campaigns and automation. Each case study covers the brief, what we built and the decisions behind it."
        canonicalUrl="https://orbitrixsolutions.com/projects" />
      <Breadcrumbs currentLabel="Case studies" />
      <PageIntro title="Case studies" description="See how a project took shape, from the first conversation to the screens, workflows and search reports that show the work." />
      <section className="page-shell work-index" aria-label="Case studies">
        <nav className="work-filters" aria-label="Filter case studies">
          {filters.map(([key, label]) => (
            <Link key={key} to={key === 'all' ? '/projects' : '/projects?category=' + key}
              preventScrollReset aria-current={key === category ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <ul className="work-list">
          {entries.map((project, index) => (
            <li key={project.slug}>
              <Link className="work-card" to={'/projects/' + project.slug}>
                <div className="work-card-media">
                  <img src={project.thumb} alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
                </div>
                <div className="work-card-body">
                  <p className="work-card-category">{project.categoryLabel}</p>
                  <h2>{project.name}</h2>
                  <p>{project.shortDescription}</p>
                  <span className="work-card-action">Read the case study <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </main>
  );
}
