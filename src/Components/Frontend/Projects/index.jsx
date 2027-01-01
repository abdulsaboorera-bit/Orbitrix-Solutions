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

const searchReports = [
  { file: 'search-console-1.png', width: 1495, height: 665, clicks: '428', impressions: '39.2K', ctr: '1.1%', position: '8.7' },
  { file: 'search-console-2.png', width: 1478, height: 652, clicks: '389', impressions: '41.6K', ctr: '0.9%', position: '8.5' },
  { file: 'search-console-3.png', width: 1437, height: 632, clicks: '535', impressions: '71K', ctr: '0.8%', position: '9.3' },
];

function SearchReportGallery() {
  return (
    <div className="work-reports" aria-label="Google Search Console screenshots">
      {searchReports.map(({ file, width, height, clicks, impressions, ctr, position }, index) => {
        const src = '/search-reports/' + file;
        return (
          <figure key={file}>
            <figcaption>
              <h2>Search Console report {index + 1}</h2>
              <p>{clicks} clicks · {impressions} impressions · {ctr} CTR · {position} average position</p>
            </figcaption>
            <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size Search Console report ${index + 1} (opens in a new tab)`}>
              <img src={src} width={width} height={height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async"
                alt="Daily clicks and impressions from October 1 through December 30, 2026" />
            </a>
          </figure>
        );
      })}
    </div>
  );
}

export default function Projects() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const category = filters.some(([key]) => key === requested) ? requested : 'all';
  const showReports = category === 'seo';
  const entries = projects.filter((project) => category === 'all' || project.category === category);

  return (
    <main id="main-content">
      <SEO title={showReports ? "SEO Reports | Orbitrix Solutions" : "Case Studies | Orbitrix Solutions"}
        description="See how Orbitrix approaches websites, search campaigns and automation. Each case study covers the brief, what we built and the decisions behind it."
        canonicalUrl="https://orbitrixsolutions.com/projects" />
      <Breadcrumbs currentLabel="Case studies" />
      <PageIntro
        title={showReports ? 'SEO reports' : 'Case studies'}
        description={showReports
          ? 'Google Search Console screenshots showing clicks and impressions from October 1 to December 30, 2026.'
          : 'See how a project took shape, from the first conversation to the screens and workflows that show the work.'} />
      <section className="page-shell work-index" aria-label="Portfolio">
        <nav className="work-filters" aria-label="Filter case studies">
          {filters.map(([key, label]) => (
            <Link key={key} to={key === 'all' ? '/projects' : '/projects?category=' + key}
              preventScrollReset aria-current={key === category ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        {showReports ? (
          <SearchReportGallery />
        ) : (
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
        )}
      </section>
      <Footer />
    </main>
  );
}
