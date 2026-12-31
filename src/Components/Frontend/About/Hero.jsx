import React from 'react'

const Hero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-inner reveal-blur">
        <span className="about-hero-badge">Orbitrix Solutions</span>
        <h1 className="about-hero-title">The people behind Orbitrix</h1>
        <p className="about-hero-copy">
          We’re a web development and automation team based in Lahore. We work remotely with businesses that need a site they can manage, a better way to reach customers, or help with tasks they still do by hand.
        </p>

        <div className="about-hero-stats">
          <div className="about-hero-stat">
            <h3>80+</h3>
            <p>Projects delivered</p>
          </div>
          <div className="about-hero-stat">
            <h3>2+ years</h3>
            <p>Building websites and software</p>
          </div>
          <div className="about-hero-stat">
            <h3>15+</h3>
            <p>Countries served</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
