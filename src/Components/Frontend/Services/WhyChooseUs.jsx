import React from 'react';

const steps = [
  ['Understand the work', 'Show us the site, tool, or process you have today. We’ll talk through what needs to change and what success would look like.'],
  ['Agree on a scope', 'We outline the work, who needs to be involved, and where you’ll review it. We confirm the timeline and deliverables before we start.'],
  ['Review before launch', 'You’ll see drafts or working demos while there’s time to adjust. Before the handover, we test the parts people rely on.'],
];

export default function WhyChooseUs() {
  return (
    <section id="service-process" className="why-choose-services-section" aria-labelledby="service-process-title">
      <div className="why-choose-services-container">
        <div className="why-choose-services-header">
          <h2 id="service-process-title">What happens after you get in touch</h2>
          <p>We break the work into a few steps so you know what we need from you and when you’ll see progress.</p>
        </div>
        <ol className="why-choose-services-grid service-process-list">
          {steps.map(([title, copy]) => (
            <li className="why-choose-reason-card" key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
