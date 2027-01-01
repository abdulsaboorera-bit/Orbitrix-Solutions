import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const menus = {
  Services: {
    heading: 'What do you need help with?',
    featured: ['/services', 'Explore all services'],
    groups: [
      ['Web development', ['/services/wordpress-development', 'WordPress websites'], ['/services/react-development', 'React & web applications'], ['/services/ecommerce-development', 'E-commerce stores']],
      ['Site improvements', ['/services/website-redesign', 'Website redesign'], ['/services/website-maintenance', 'Maintenance & support'], ['/services/seo-services', 'Search engine optimization']],
      ['Marketing', ['/services/digital-marketing', 'Digital marketing'], ['/services/ai-ads-marketing', 'Paid advertising'], ['/services/social-media-account-management', 'Social media management']],
      ['Automation', ['/services/ai-automation-services', 'AI assistants & chatbots'], ['/services/n8n-automation', 'n8n workflows']],
    ],
  },
  Company: {
    heading: 'Get to know Orbitrix',
    featured: ['/about', 'About us'],
    groups: [
      ['People', ['/about/ceo', 'Meet the founder'], ['/careers', 'Careers'], ['/partners', 'Partner with us']],
      ['Approach', ['/how-we-work', 'How we work'], ['/testimonials', 'Client feedback'], ['/industries', 'Industries'], ['/locations', 'Where we work']],
    ],
  },
  Resources: {
    heading: 'Plan your next project',
    featured: ['/tools', 'All free tools'],
    groups: [
      ['Learn', ['/compare/wordpress-vs-react', 'WordPress or React?'], ['/compare/wix-vs-custom-website', 'Wix or a custom site?'], ['/compare/in-house-vs-agency', 'In-house or agency?'], ['/blog', 'Articles & guides'], ['/webinars', 'Webinars']],
      ['Plan & test', ['/free-seo-audit', 'Free SEO audit'], ['/tools/speed-test', 'Website speed test'], ['/tools/meta-tag-generator', 'Meta tag generator']],
    ],
  },
};

function Navigation({ mobile = false }) {
  const { pathname } = useLocation();
  const [opened, setOpened] = useState(null);
  const nav = useRef(null);
  const timer = useRef();
  const hovered = useRef(null);

  function select(label, fromHover = false) {
    clearTimeout(timer.current);
    hovered.current = fromHover ? label : null;
    setOpened(label);
  }

  useEffect(() => {
    function dismiss(event) {
      if (!nav.current?.contains(event.target)) select(null);
    }
    function escape(event) {
      if (event.key === 'Escape') select(null);
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
      clearTimeout(timer.current);
    };
  }, []);

  function group(label) {
    const { heading, featured, groups } = menus[label];
    const id = (mobile ? 'drawer-' : 'desktop-') + label;
    const expanded = opened === label;
    const active = [featured, ...groups.flatMap((items) => items.slice(1))].some(([url]) => pathname === url || pathname.startsWith(url + '/'));
    return (
      <div
        className="orbit-nav-group"
        onPointerEnter={(event) => {
          if (mobile || event.pointerType !== 'mouse') return;
          clearTimeout(timer.current);
          if (!expanded && !nav.current.querySelector('.orbit-panel:focus-within')) {
            timer.current = setTimeout(() => select(label, true), 115);
          }
        }}
        onPointerLeave={(event) => {
          if (mobile || event.pointerType !== 'mouse') return;
          clearTimeout(timer.current);
          if (hovered.current === label && !event.currentTarget.contains(document.activeElement)) {
            timer.current = setTimeout(() => select(null), 170);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && expanded) {
            event.stopPropagation();
            event.preventDefault();
            select(null);
            event.currentTarget.querySelector('button').focus();
          }
        }}
        onBlur={(event) => {
          if (expanded && !event.currentTarget.contains(event.relatedTarget)) select(null);
        }}
      >
        <button type="button" className={active ? 'active' : ''} aria-expanded={expanded} aria-controls={id}
          onClick={() => select(expanded && hovered.current !== label ? null : label)}>
          {label}
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="orbit-panel" id={id} inert={!expanded}>
          <div className="orbit-panel-inner">
            <div className="orbit-panel-heading">
              <strong>{heading}</strong>
              <NavLink to={featured[0]} end>{featured[1]} <span aria-hidden="true">↗</span></NavLink>
            </div>
            <div className="orbit-panel-groups">
              {groups.map(([name, ...links]) => (
                <div className="orbit-panel-group" key={name}>
                  <span>{name}</span>
                  {links.map(([url, text]) => <NavLink key={url} to={url} end>{text}</NavLink>)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <nav className={mobile ? 'orbit-mobile-nav' : 'orbit-nav'} ref={nav} aria-label={mobile ? 'Mobile navigation' : 'Main navigation'}>
      <NavLink to="/" end>Home</NavLink>
      {group('Services')}
      <NavLink to="/projects">Our Work</NavLink>
      {group('Company')}
      {group('Resources')}
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

function TalkLink() {
  return <Link className="orbit-header-cta" to="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>;
}

export default function Navbar() {
  const location = useLocation();
  const drawerRef = useRef(null);
  const mobileButtonRef = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 981px)');
    function handleResize() {
      if (desktop.matches && drawerRef.current?.open) drawerRef.current.close();
    }
    desktop.addEventListener('change', handleResize);
    return () => desktop.removeEventListener('change', handleResize);
  }, []);

  return (
    <header className="orbit-header">
      <div className="orbit-header-inner">
        <Link className="orbit-header-brand" to="/" aria-label="Orbitrix Solutions home">
          <img src="/logo-nav-1x.webp" srcSet="/logo-nav.webp 2x" width="220" height="80" alt="Orbitrix Solutions" />
        </Link>
        <Navigation key={location.key} />
        <div className="orbit-actions">
          <a className="orbit-phone" href="tel:+923284678752">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 3H4C1 3 3 11 8 16s13 7 13 4v-3l-5-2-2 2a18 18 0 0 1-7-7l2-2-2-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            +92 328 467 8752
          </a>
          <TalkLink />
          <button className="orbit-menu-button" type="button" ref={mobileButtonRef} aria-haspopup="dialog"
            aria-controls="orbit-mobile-navigation" aria-label="Open menu" onClick={() => drawerRef.current.showModal()}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M8 18h14" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>
      </div>
      <dialog id="orbit-mobile-navigation" className="orbit-mobile-drawer" aria-labelledby="orbit-mobile-title"
        ref={drawerRef} onClose={() => mobileButtonRef.current.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget || event.target.closest('a')) drawerRef.current.close();
        }}>
        <div className="orbit-drawer-content">
          <div className="orbit-drawer-head">
            <h2 id="orbit-mobile-title">Menu</h2>
            <button type="button" className="orbit-menu-button" onClick={() => drawerRef.current.close()} aria-label="Close menu">×</button>
          </div>
          <Navigation key={location.key} mobile />
          <TalkLink />
          <a className="orbit-mobile-call" href="tel:+923284678752">Call +92 328 467 8752</a>
        </div>
      </dialog>
    </header>
  );
}
