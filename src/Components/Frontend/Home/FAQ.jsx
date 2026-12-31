import React from 'react';
import Questions from '../../Questions';
import { Link } from 'react-router-dom';

const questions = [
  {
    question: 'Do you work with clients outside Pakistan?',
    answer: 'Yes. We’re based in Lahore and work remotely. We agree on a time for calls and use written updates or demos so your team can review the work in its own time.',
  },
  {
    question: 'What does Orbitrix do?',
    answer: 'We build WordPress sites and React applications, help people discover them through SEO and marketing, and automate tasks such as sorting inquiries or sending appointment reminders.',
  },
  {
    question: 'Where is AI useful in a small business?',
    answer: 'A good starting point is a repetitive task with clear examples, like sorting incoming email or drafting replies to common questions. We test what needs a human decision before connecting anything to a live inbox.',
  },
  {
    question: 'What should I bring to the first call?',
    answer: 'Tell us what you want to change, when you need it, and what you have in place today. If you already have a website, send us the link.',
  },
  {
    question: 'How long does a website take?',
    answer: 'The timeline depends on the number of pages, any integrations, and how much content is ready. We agree on a schedule before the project starts.',
  },
  {
    question: 'Can you improve the site I already have?',
    answer: 'Yes. We can review your current site, identify what is slowing it down or making it hard to find, and help you decide which fixes to tackle first.',
  },
  {
    question: 'Can you help after launch?',
    answer: 'Yes. We offer ongoing maintenance, optimization, and marketing support. You can discuss monthly support when we plan the project.',
  },
];

export default function FAQ() {
  return (
    <section className="studio-wrap studio-section studio-split studio-faq" id="faq" aria-labelledby="faq-heading">
      <div>
        <h2 id="faq-heading">Before we start</h2>
        <p>Still have a question?</p>
        <Link className="studio-link" to="/contact">Ask our team <span aria-hidden="true">↗</span></Link>
      </div>
      <Questions items={questions} openFirst />
    </section>
  );
}
