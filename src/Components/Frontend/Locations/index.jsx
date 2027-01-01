import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import locationData from './locationData';
import PageIntro, { PageGuide } from '../../PageIntro';
import Footer from '../../Footer';

export default function Locations() {
  const description = 'Orbitrix is based in Lahore and works remotely. Choose a market to see how we approach websites, search, and automation there.';
  return (
    <main id="main-content">
      <SEO title="Where We Work | Orbitrix Solutions" description={description} />
      <Breadcrumbs />
      <PageIntro title="Where we work" description={description} />
      <nav className="page-directory page-shell" aria-label="Locations">
        {Object.entries(locationData).map(([slug, { name, example }]) => (
          <Link key={slug} to={`/locations/${slug}`}><div><span>{name}</span><p>{example}</p></div><span aria-hidden="true">↗</span></Link>
        ))}
      </nav>
      <div className="page-guide-band">
        <PageGuide id="remote-work" title="What working remotely looks like"
          intro="It helps to start with the person who answers your phone or manages bookings. They know which questions come up every day and which details get lost when work moves between teams."
          items={[
            ['Pick a time and a decision maker', 'Send your time zone and normal working hours. We’ll agree when a call makes sense and which decisions can be reviewed in writing. Choose one person to bring feedback together.'],
            ['Give local details a local owner', 'Nominate a reviewer for each language or branch. A short list of approved names, opening hours and service areas gives everyone the same reference when a page changes.'],
            ['Rehearse a real enquiry', 'Open the preview on a device your customers use. Send a fictional enquiry, check the confirmation and ask the receiving colleague to explain what they would do next.'],
          ]}>
          <Link to="/how-we-work">See an example project plan ↗</Link>
        </PageGuide>
      </div>
      <Footer />
    </main>
  );
}
