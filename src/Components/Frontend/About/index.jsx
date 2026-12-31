import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'
import PageIntro, { PageGuide, PageSections } from '../../PageIntro';
import SEO from '../../SEO'
import Footer from '../../Footer'
import Breadcrumbs from '../../Breadcrumbs'
import founderPhoto from '../../../Images/AbdulSaboor.webp'
import './index.css'

const teamMembers = [
  {
    name: 'Abdul Saboor',
    role: 'Founder & Lead Developer',
    bio: 'Abdul leads development at Orbitrix. He works with React and WordPress and builds integrations that connect websites to the tools teams use every day.',
    linkedin: 'https://www.linkedin.com/in/abdul-saboor-5677643b4/',
    github: 'https://github.com/abdulsaboorera-bit',
  },
]

const values = [
  {
    title: 'Agree on what success looks like',
    description: 'We start with a task you want to improve, such as getting more booking inquiries or spending less time updating listings.',
  },
  {
    title: 'Show the work as it develops',
    description: 'We share drafts and demos so you can give feedback before the final build.',
  },
  {
    title: 'Test the parts people rely on',
    description: 'Before launch, we check the paths people take to book, make an inquiry, or find what they came for.',
  },
  {
    title: 'Make the handover clear',
    description: 'We show your team how to make everyday updates and explain where to get help if you need it.',
  },
]

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Orbitrix Solutions",
  "description": "Learn about Orbitrix Solutions, a results-driven web development and digital marketing agency offering SEO, AI automation, and custom web development.",
  "url": "https://orbitrixsolutions.com/about",
  "mainEntity": {
    "@type": "Organization",
    "name": "Orbitrix Solutions",
    "url": "https://orbitrixsolutions.com",
    "foundingDate": "2024",
    "areaServed": [
      "United States", "Canada", "United Kingdom", "Germany", "Netherlands"
    ]
  }
}

const Index = () => {
  return (
    <main id="main-content">
      <SEO
        title="About Orbitrix Solutions | Our Team and Approach"
        description="Meet Orbitrix Solutions, a Lahore-based team building websites, improving search visibility, and automating everyday business workflows."
        keywords="about Orbitrix Solutions, web development agency, AI automation agency, SEO services, React development, WordPress development"
        schema={aboutSchema}
      />
      <Breadcrumbs />
      <PageIntro
        label="About Orbitrix"
        title="The people behind the work"
        description="We’re a web development and automation team based in Lahore. We work remotely with businesses that need a site they can manage, a better way to reach customers, or help with tasks they still do by hand."
      >
        <div className="page-intro-actions">
          <a className="page-intro-primary" href="#founder">Meet the founder <span aria-hidden="true">&darr;</span></a>
          <Link className="page-intro-secondary" to="/contact">Get in touch</Link>
        </div>
      </PageIntro>
      <PageSections items={[['our-story', 'Our story'], ['principles', 'Working principles'], ['founder', 'Meet the founder'], ['collaboration', 'Staying in touch']]} />
      <PageGuide id="our-story" title="Why we work on both sides of the screen"
        intro="A visitor sees a booking button. Behind it, someone has to check availability, send a confirmation and keep a calendar up to date. We think about both people when we design a website."
        items={[
          ['Where we started', 'Orbitrix is based in Lahore, Pakistan. Our work in WordPress and React brings us into contact with the people who manage sites every day, from the editor updating a product to the person answering the phone. Their questions shape what we build.'],
          ['Where search and automation fit', 'A redesign can leave an old link pointing to an error page. A new form can send a sales lead to an inbox nobody checks. That’s why we trace the route from a customer’s search to the person who handles the request.'],
          ['What we want to leave behind', 'Your team should be able to publish a change, check what came in and see what needs attention. We plan training, access and handover alongside the design so you can keep working after launch.'],
        ]}>
        <Link to="/projects">See examples of our work ↗</Link>
      </PageGuide>

      {/* Values Section */}
      <section id="principles" className="about-values-section reveal-blur">
        <div className="about-values-container">
          <div className="about-values-header">
            <h2>How we work with you</h2>
          </div>
          <div className="about-values-grid stagger-children">
            {values.map((value) => (
              <div className="about-value-card reveal-scale" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section reveal-blur" id="founder">
        <div className="about-team-container">
          <div className="about-team-header">
            <h2>Meet the founder</h2>
          </div>

          <div className="about-team-grid stagger-children">
            {teamMembers.map((member) => (
              <div className="about-team-card reveal-scale" key={member.name}>
                <img className="about-team-portrait" src={founderPhoto} alt={member.name} width="711" height="648" loading="lazy" decoding="async" />
                <div className="about-team-details">
                  <h3><Link to="/about/ceo">{member.name}</Link></h3>
                  <span className="about-team-role">{member.role}</span>
                  <p>{member.bio}</p>
                  <div className="about-team-socials">
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} LinkedIn`}>
                        <FontAwesomeIcon icon={faLinkedin} />
                      </a>
                    )}
                    {member.github && (
                      <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} GitHub`}>
                        <FontAwesomeIcon icon={faGithub} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageGuide id="collaboration" title="Working together across time zones"
        intro="If your team is several hours away from Lahore, a question about a button shouldn’t cost you a whole day. We agree on the times and channels that suit the people doing the work."
        items={[
          ['A clear person to ask', 'We identify who can answer product questions, who looks after technical access and who makes the final decision. Those can be three different people or just you.'],
          ['Feedback that travels well', 'A working link or a short walkthrough gives you something concrete to try. We ask for feedback on specific tasks, such as whether a first-time buyer can find delivery costs before checkout.'],
          ['When priorities change', 'If a new requirement comes up, we explain its effect on the plan. You can swap it for something less urgent, adjust the schedule or keep it for a later release.'],
        ]}>
        <Link to="/testimonials">Read client feedback ↗</Link>
      </PageGuide>

      <Footer />
    </main>
  )
}

export default Index
