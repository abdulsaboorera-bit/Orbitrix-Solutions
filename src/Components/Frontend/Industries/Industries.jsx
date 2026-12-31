import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import PageIntro from '../../PageIntro';
import Footer from '../../Footer';

const industries = [
  ['startups', 'Startups', 'Build a first release around the task your customers need most.'],
  ['saas', 'Software companies', 'Improve sign-up, onboarding, and product information.'],
  ['ecommerce', 'E-commerce', 'Help shoppers find products and finish checking out.'],
  ['healthcare', 'Healthcare', 'Make services, hours, and appointment options easy to find.'],
  ['real-estate', 'Real estate agencies', 'Make property listings easier to search and manage.'],
  ['real-estate-agents', 'Real estate agents', 'Give buyers a clear way to ask about a property.'],
  ['small-business', 'Small businesses', 'Publish services and make it easier to get an inquiry.'],
  ['construction', 'Construction', 'Show completed jobs and collect useful quote requests.'],
  ['law-firms', 'Law firms', 'Explain practice areas and make the first inquiry straightforward.'],
  ['restaurants', 'Restaurants', 'Keep menus, opening hours, and reservations easy to find.'],
  ['dentists', 'Dental practices', 'Help patients choose a service and request an appointment.'],
];

export default function Industries() {
  const description = 'People use a restaurant site differently from a patient portal or an online store. See how we approach websites for different businesses.';
  return (
    <main id="main-content">
      <SEO title="Web Development by Industry | Orbitrix Solutions" description={description} />
      <Breadcrumbs />
      <PageIntro title="Websites for the way your industry works" description={description} />
      <nav className="page-directory page-shell" aria-label="Industries">
        {industries.map(([slug, name, summary]) => (
          <Link key={slug} to={`/industries/${slug}`}>
            <div><span>{name}</span><p>{summary}</p></div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
      <Footer />
    </main>
  );
}
