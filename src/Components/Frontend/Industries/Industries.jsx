import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import PageIntro, { PageGuide } from '../../PageIntro';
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
      <div className="page-guide-band">
        <PageGuide id="starting-point" title="Which guide fits your business?"
          intro="A single business can have several audiences. A furniture maker might sell standard shelves online and take enquiries for fitted kitchens. Follow the task you want to improve first."
          items={[
            ['When customers need to choose', 'Start with the online store or property agency guides. Both look at how people narrow down a list, check what’s available and keep a choice when they come back.'],
            ['When someone needs a time or place', 'The restaurant and practice guides cover choosing a branch, getting directions and telling an appointment request from a confirmed booking.'],
            ['When your team needs more context', 'The construction and small business guides show how to gather enough detail for a useful reply without making a customer complete a lengthy form.'],
          ]}>
          <Link to="/contact">Describe a different workflow ↗</Link>
        </PageGuide>
      </div>
      <Footer />
    </main>
  );
}
