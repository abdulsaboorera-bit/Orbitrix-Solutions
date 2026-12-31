import React from 'react';
import { Link } from 'react-router-dom';
import { getProjectBySlug } from '../../../Data/projects';
import './Testimonials.css';

const stories = [
  ['imran-woodworking', 'Craftsmanship portfolio'],
  ['stay-pakistan', 'Property listings and bookings'],
  ['getsalons', 'Salon discovery and appointments'],
  ['prime-safari-dubai', 'Tour reservations'],
  ['fonalize-brand-website', 'Online retail'],
];

export default function ClientFeedback({ compact = false }) {
  const selections = compact ? stories.slice(0, 3) : stories;
  return (
    <section aria-labelledby="feedback-heading" className="client-feedback">
      <div className="page-shell">
        <div className="feedback-heading">
          <h2 id="feedback-heading">In our clients’ words</h2>
          {compact && <Link to="/testimonials">More feedback ↗</Link>}
        </div>
        <div className="feedback-stories">
          {selections.map(([slug, topic]) => {
            const project = getProjectBySlug(slug);
            if (!project?.testimonial) return null;
            const { quote, author } = project.testimonial;
            return (
              <figure key={slug}>
                <blockquote>“{quote}”</blockquote>
                <figcaption>
                  <strong>{author}</strong>
                  <Link to={`/projects/${slug}`}>{topic} <span aria-hidden="true">↗</span></Link>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
