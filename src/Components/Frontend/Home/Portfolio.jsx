import React from 'react';
import { Link } from 'react-router-dom';
import stayImage from '../../../Images/Stay.webp';
import safariImage from '../../../Images/PrimeSafariDubai.webp';

const projects = [
  {
    slug: 'stay-pakistan',
    name: 'Stay Pakistan',
    description: 'We gave guests a way to filter stays by location and dates, and gave the team a way to manage listings and bookings.',
    image: stayImage,
    alt: 'Stay Pakistan homepage with a destination and date search over a map',
    width: 1900,
    height: 872,
  },
  {
    slug: 'prime-safari-dubai',
    name: 'Prime Safari Dubai',
    description: 'We put tour photos, itineraries, and booking options together so travelers can compare packages before they reserve.',
    image: safariImage,
    alt: 'Prime Safari Dubai tour listings with photos and booking options',
    width: 1903,
    height: 874,
  },
];

export default function Portfolio() {
  return (
    <section className="studio-wrap studio-section studio-work" id="work" aria-labelledby="work-heading">
      <div className="studio-section-head">
        <h2 id="work-heading">Selected work</h2>
        <Link className="studio-link" to="/projects">All projects <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="studio-projects">
        {projects.map((project) => (
          <article key={project.slug} data-studio-reveal>
            <Link className="studio-project" to={`/projects/${project.slug}`}>
              <div className="studio-project-image">
                <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" decoding="async" />
              </div>
              <div className="studio-project-caption">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="studio-arrow" aria-hidden="true">↗</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
