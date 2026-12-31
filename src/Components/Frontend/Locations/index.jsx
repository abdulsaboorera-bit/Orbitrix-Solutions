import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import PageIntro from '../../PageIntro';
import Footer from '../../Footer';

const locations = [
  ['usa', 'United States'], ['canada', 'Canada'], ['uk', 'United Kingdom'], ['germany', 'Germany'],
  ['netherlands', 'Netherlands'], ['france', 'France'], ['spain', 'Spain'], ['ireland', 'Ireland'],
  ['australia', 'Australia'], ['dubai', 'United Arab Emirates'],
];

export default function Locations() {
  const description = 'Orbitrix is based in Lahore and works remotely. Choose a market to see how we approach websites, search, and automation there.';
  return (
    <main id="main-content">
      <SEO title="Where We Work | Orbitrix Solutions" description={description} />
      <Breadcrumbs />
      <PageIntro title="Where we work" description={description} />
      <nav className="page-directory page-shell" aria-label="Locations">
        {locations.map(([slug, name]) => (
          <Link key={slug} to={`/locations/${slug}`}><span>{name}</span><span aria-hidden="true">↗</span></Link>
        ))}
      </nav>
      <Footer />
    </main>
  );
}
