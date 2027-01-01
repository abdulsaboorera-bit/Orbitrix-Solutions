import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../SEO';
import Breadcrumbs from '../../Breadcrumbs';
import PageIntro, { PageGuide, PageSections } from '../../PageIntro';
import Questions from '../../Questions';
import Footer from '../../Footer';

const questions = [
  {
    question: 'Do we need a complete brief before we get in touch?',
    answer: 'A rough note is fine. Tell us who uses the service, what they need to finish and the point where a colleague usually steps in. A link to the current page or an anonymised example gives us something to discuss.',
  },
  {
    question: 'Who should join the first conversation?',
    answer: 'Invite someone who can decide what matters for launch and someone who handles the task today. The person answering the phone often knows about exceptions that never made it into the written process.',
  },
  {
    question: 'What if we discover another requirement during testing?',
    answer: 'We look at who would be affected if it waited. A missing step that stops someone completing a booking needs attention before launch. A new reporting view might be useful after a few weeks of real bookings.',
  },
  {
    question: 'How do we review work across time zones?',
    answer: 'We can collect comments against the same preview and keep an agreed list of open decisions. A short call helps when two options have different consequences for your team. We’ll agree review windows around your working hours.',
  },
  {
    question: 'Can we manage the site ourselves afterwards?',
    answer: 'Tell us which changes you want to make independently. We can include those tasks in handover, confirm who controls the relevant accounts and agree which changes need technical support.',
  },
];

const description = 'Follow a class booking from a rough idea to launch. See what to put in a brief, how to review a working version and what to check before customers use it.';

export default function HowWeWork() {
  return (
    <main id="main-content">
      <SEO title="How We Work | Planning a Website with Orbitrix Solutions" description={description} />
      <Breadcrumbs currentLabel="How we work" />
      <PageIntro label="A project walkthrough" title="How we work with you" description={description}>
        <div className="page-intro-actions">
          <a href="#brief" className="page-intro-primary">See the example brief ↓</a>
          <Link className="page-intro-secondary" to="/contact">Tell us about your idea ↗</Link>
        </div>
      </PageIntro>
      <PageSections items={[['brief', 'The brief'], ['scope', 'First release'], ['review', 'Review'], ['launch', 'Handover'], ['questions', 'Questions']]} />
      <PageGuide id="brief" title="Start with a busy Saturday"
        intro="Imagine a pottery studio taking bookings by message. On Friday evening, the teacher is comparing a notebook, a spreadsheet and a set of messages to see who’s coming. Here’s how that could become a project brief."
        items={[
          ['Who needs this?', 'Students need to choose a class and know whether they have a place. Teachers need a single list they can open on a phone before the first class starts.'],
          ['What goes wrong today?', 'The last two seats sometimes go to three people because enquiries arrive through different channels. A cancellation in the inbox may never reach the paper list.'],
          ['What would a good week look like?', 'Each student has a clear answer. The teacher can see who is coming, add a phone booking and release a cancelled place without reconciling three records.'],
        ]} />
      <div className="page-guide-band">
        <PageGuide id="scope" title="Decide what earns a place in the first release"
          intro="We’d draw one route from the class page to the attendance list. At each step we’d ask who controls the information and what happens if two people act at once."
          items={[
            ['Keep the working parts', 'If the current calendar can track capacity and cancellations, we’d test that connection first. Ask the person who runs the classes to show us how they add an extra session.'],
            ['Agree the rules', 'Does a request hold a seat or does a teacher approve it? Can a parent reserve two places together? These answers determine what the page and confirmation message should say.'],
            ['Write down what can wait', 'A loyalty scheme, gift vouchers and a student account may be useful later. Start with the timetable, a reliable place count, a clear confirmation and a staff view.'],
          ]}>
          <Link to="/compare/wordpress-vs-react">How the platform choice affects this ↗</Link>
        </PageGuide>
      </div>
      <PageGuide id="review" title="Try the awkward cases together"
        intro="A useful review is a rehearsal. Give a teacher and a colleague the same preview, a few fictional names and a class with one place left. Ask them to talk through what they see."
        items={[
          ['Two people want the last seat', 'Submit both requests close together. Only one student should receive confirmation. Check that the other person can choose another session without entering all their details again.'],
          ['A student phones to cancel', 'Have the teacher find the booking, cancel it and check the attendance list. Open the public page on a second device to see whether the place has become available.'],
          ['An email fails to arrive', 'Check how staff distinguish a missing email from a missing booking. A teacher should be able to verify the place before sending another confirmation.'],
        ]} />
      <div className="page-guide-band">
        <PageGuide id="launch" title="Hand over the next Saturday"
          intro="Before publishing, we’d ask the studio to manage a new class from start to finish. If they still need a developer to change the date, we have something concrete to improve."
          items={[
            ['Before launch', 'Agree who can publish, confirm the recovery plan and check any old timetable links. Use one test booking to verify the live form, email and attendance list, then remove the test entry.'],
            ['At handover', 'Keep the instructions close to the work. A short guide should cover adding a class, closing a session, resending a message and knowing whom to contact if a connection fails.'],
            ['After the first classes', 'Review the calls the studio still receives. If students keep asking what to bring, improve the class description and confirmation before adding another feature.'],
          ]}>
          <Link to="/services/website-maintenance">Explore ongoing support ↗</Link>
        </PageGuide>
      </div>
      <section className="page-guide page-shell" id="questions" aria-labelledby="work-questions">
        <div>
          <h2 id="work-questions">Planning your own project</h2>
          <p>Try finishing this sentence. “When a customer does ___, our team has to ___, and we’d like to make it easier to ___.”</p>
          <Link to="/contact">Send us your version ↗</Link>
        </div>
        <Questions openFirst items={questions} />
      </section>
      <Footer />
    </main>
  );
}
