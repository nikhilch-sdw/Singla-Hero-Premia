import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { HeroPremiaLogo } from './HeroPremiaLogo';
import { DEALERSHIP_INFO, MOTORCYCLES } from '../data/dealershipData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Motorcycles', href: '#motorcycles' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ onOpenLegal }) {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Identity */}
          <div className="footer-brand-col">
            <a
              href="#home"
              onClick={(e) => handleSmoothScroll(e, '#home')}
              aria-label="Back to top"
            >
              <HeroPremiaLogo variant="light" showDealership />
            </a>
            <p className="footer-brand-desc">
              Authorized Hero MotoCorp Premia dealership in Okhla Phase 1, New Delhi — offering
              flagship motorcycles, electric mobility, transparent finance, and certified 3S care.
            </p>
            <div className="footer-socials">
              <a
                href={DEALERSHIP_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-btn--instagram"
                aria-label="Follow Singla Hero Premia on Instagram"
              >
                <svg
                  width="15"
                  height="15"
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
                <span>Instagram</span>
              </a>
              <a
                href={DEALERSHIP_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-btn--facebook"
                aria-label="Follow Singla Hero Premia on Facebook"
              >
                <svg
                  width="15"
                  height="15"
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
                <span>Facebook</span>
              </a>
              <a
                href={DEALERSHIP_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-social-btn--maps"
                aria-label="Open Singla Hero Premia location on Google Maps"
              >
                <MapPin size={15} aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={(e) => handleSmoothScroll(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Premia Lineup */}
          <div>
            <h3 className="footer-heading">Premia Lineup</h3>
            <ul className="footer-links">
              {MOTORCYCLES.slice(0, 6).map((bike) => (
                <li key={bike.id}>
                  <a href="#motorcycles" onClick={(e) => handleSmoothScroll(e, '#motorcycles')}>
                    {bike.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Showroom Desk */}
          <div>
            <h3 className="footer-heading">Showroom Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPin size={15} />
                </span>
                <span>{DEALERSHIP_INFO.address}</span>
              </li>
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <Phone size={15} />
                </span>
                <a href={DEALERSHIP_INFO.phoneHref}>{DEALERSHIP_INFO.phoneDisplay}</a>
              </li>
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <Mail size={15} />
                </span>
                <a href={`mailto:${DEALERSHIP_INFO.email}`}>{DEALERSHIP_INFO.email}</a>
              </li>
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <Clock size={15} />
                </span>
                <span>{DEALERSHIP_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {DEALERSHIP_INFO.legalName}. All rights reserved.
          </span>
          <div className="footer-legal-links">
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => onOpenLegal('privacy')}
            >
              Privacy Policy
            </button>
            <span className="footer-legal-sep" aria-hidden="true">
              &middot;
            </span>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => onOpenLegal('terms')}
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
