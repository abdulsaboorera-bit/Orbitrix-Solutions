import React from 'react';
import Questions from '../../Questions';
import contactQuestions from './contactQuestions';

export default function FAQ() {
  return (
    <section className="page-shell contact-questions" id="faq" aria-labelledby="contact-faq-title">
      <div>
        <h2 id="contact-faq-title">Frequently asked questions</h2>
        <p>Have a question about your project? You can also reach us directly.</p>
        <a href="mailto:info@orbitrixsolutions.com">info@orbitrixsolutions.com ↗</a>
      </div>
      <Questions items={contactQuestions} openFirst />
    </section>
  );
}
