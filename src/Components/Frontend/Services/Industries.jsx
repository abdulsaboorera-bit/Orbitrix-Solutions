import React from 'react';
import { Link } from 'react-router-dom';
import Questions from '../../Questions';

const briefs = [
  ['Online stores', 'ecommerce', 'A shopper finds an item through search, checks stock and chooses a delivery method. We can connect the catalog, basket and confirmation email so the same options appear at every step.'],
  ['Startups', 'startups', 'Choose a task that would prove the idea is useful, such as publishing a first listing or inviting a collaborator. We can prototype it, watch someone try it, then decide what belongs in the first release.'],
  ['Software companies', 'saas', 'A trial user should reach a meaningful result quickly. We can work on sign-up, the first empty dashboard and onboarding messages, then review where new accounts stop progressing.'],
  ['Local businesses', 'small-business', 'If customers call to ask whether you serve their area, put that answer on the page they find in search. A short inquiry form can send the location and job details straight to the team.'],
  ['Property listings', 'real-estate', 'When an agent marks a property as unavailable, the public listing and search results should agree. We can connect those updates and include the property reference on each viewing request.'],
  ['Healthcare practices', 'healthcare', 'We can organize public information about services, locations and opening hours, then link appointment requests to the booking system your practice already uses.'],
];

const questions = briefs.map(([question, slug, description]) => ({
  question,
  answer: <>{description} <Link to={`/industries/${slug}`}>Read the industry guide ↗</Link></>,
}));

export default function Industries() {
  return (
    <section className="service-industry-wrap" id="service-industries">
      <div className="service-industry-guide page-shell">
        <div>
          <h2>How the work changes by industry</h2>
          <p>Compare the decisions behind a store, a booking form or a software trial. Each example starts with a task your customers are trying to finish.</p>
          <Link to="/industries">Browse all industries ↗</Link>
        </div>
        <Questions items={questions} openFirst />
      </div>
    </section>
  );
}
