import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro, { PageGuide } from '../../PageIntro';
import SEO from '../../SEO';
import Footer from '../../Footer';
import ClientFeedback from './ClientFeedback';

export default function TestimonialsPage() {
  return (
    <main id="main-content">
      <SEO title="Client Feedback & Project Stories | Orbitrix Solutions" description="Read feedback from Orbitrix project teams and see the websites and booking systems behind their comments." />
      <PageIntro label="Client feedback" title="What changed for the people using the site?"
        description="A woodworker needs customers to see the quality of a finish. A property manager needs to keep listings current. Read their comments and follow the links to see how the sites work." />
      <ClientFeedback />
      <PageGuide id="client-guide" title="How you can review the work"
        intro="The most useful feedback comes from trying something you do every day. We’ll agree on a few tasks to try together before your site goes live."
        items={[
          ['Try the site on your own phone', 'Open a link from a message, find a service and make a test inquiry. Tell us where you had to stop and think, even if you managed to finish.'],
          ['Follow the request through', 'Check whether the message arrives in the right place and includes enough detail for someone to reply. If your team still needs a second form or a spreadsheet, we can look at why.'],
          ['Change a real piece of content', 'Ask the person who normally updates your site to change a photo or opening time on the preview. We use that feedback to simplify the editor and handover notes.'],
        ]}>
        <Link to="/projects">Browse the portfolio ↗</Link>
      </PageGuide>
      <Footer />
    </main>
  );
}
