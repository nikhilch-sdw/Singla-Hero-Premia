import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, Menu, X } from 'lucide-react';
import { HeroPremiaLogo } from './HeroPremiaLogo';
import { DEALERSHIP_INFO } from '../data/dealershipData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Motorcycles', href: '#motorcycles' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 1A. Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-group">
            <span className="top-bar-item top-bar-address">
              <MapPin size={13} aria-hidden="true" />
              <span>{DEALERSHIP_INFO.address}</span>
            </span>
            <span className="top-bar-item top-bar-hours">
              <Clock size={13} aria-hidden="true" />
              <span>{DEALERSHIP_INFO.hours}</span>
            </span>
          </div>

          <div className="top-bar-group top-bar-right">
            <a href={DEALERSHIP_INFO.phoneHref} className="top-bar-item">
              <Phone size={13} aria-hidden="true" />
              <span>{DEALERSHIP_INFO.phoneDisplay}</span>
            </a>
            <a href={`mailto:${DEALERSHIP_INFO.email}`} className="top-bar-item top-bar-email">
              <Mail size={13} aria-hidden="true" />
              <span>{DEALERSHIP_INFO.email}</span>
            </a>
            <div className="top-bar-socials">
              <a
                href={DEALERSHIP_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="top-bar-social-btn top-bar-social-btn--instagram"
                aria-label="Follow Singla Hero Premia on Instagram"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={DEALERSHIP_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="top-bar-social-btn top-bar-social-btn--facebook"
                aria-label="Follow Singla Hero Premia on Facebook"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 1B. Sticky Navigation Header */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label="Singla Hero Premia Home"
          >
            <HeroPremiaLogo variant="dark" showDealership />
          </a>

          <nav aria-label="Primary Navigation">
            <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-mobile-cta">
                <a
                  href={DEALERSHIP_INFO.phoneHref}
                  className="btn-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>Book a Test Ride</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href={DEALERSHIP_INFO.phoneHref} className="btn-primary">
              Book a Test Ride
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
