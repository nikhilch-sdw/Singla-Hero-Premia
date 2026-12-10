import React, { useEffect } from 'react';
import { X, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';
import { DEALERSHIP_INFO } from '../data/dealershipData';

function useEscapeKey(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);
}

export function ProductModal({ motorcycle, onClose, onBookTestRide, onEnquire }) {
  useEscapeKey(Boolean(motorcycle), onClose);

  if (!motorcycle) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
              }}
            >
              {motorcycle.category} · {motorcycle.displacement}
            </span>
            <h3 id="product-modal-title">{motorcycle.name}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close motorcycle details"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="product-modal-top">
            <div className="product-modal-img-box">
              <img src={motorcycle.image} alt={motorcycle.name} />
            </div>

            <div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '1.45rem', fontWeight: 700, fontFamily: 'DM Sans, sans-serif' }}>
                  {motorcycle.price}
                </span>
                <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {motorcycle.priceNote} (Indicative starting price)
                </span>
              </div>

              <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                {motorcycle.summary}
              </p>

              <p
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '8px',
                }}
              >
                Available Colours
              </p>
              <div className="color-pills">
                {motorcycle.colors.map((color) => (
                  <span className="color-pill" key={color}>
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <h4 style={{ fontSize: '0.96rem', marginBottom: '10px' }}>Key Specifications</h4>
          <div className="product-specs-grid">
            {motorcycle.specs.map((spec) => (
              <div className="spec-tile" key={spec.label}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>

          <h4 style={{ fontSize: '0.96rem', marginBottom: '10px' }}>Key Highlights</h4>
          <ul className="highlight-bullets">
            {motorcycle.highlights.map((point) => (
              <li key={point}>
                <Check size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '8px' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onBookTestRide(motorcycle.name)}
            >
              Book a Test Ride
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onEnquire(motorcycle.name)}
            >
              Enquire for On-Road Price
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EnquiryModal({
  isOpen,
  selectedMotorcycle,
  enquiryType,
  onClose,
}) {
  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog--narrow">
        <div className="modal-header">
          <div>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
              }}
            >
              Singla Hero Premia
            </span>
            <h3 id="enquiry-modal-title">
              {enquiryType === 'Book a Test Ride' ? 'Book a Test Ride' : 'Motorcycle Enquiry'}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close enquiry popup"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
            Complete the details below and our product advisor will confirm your appointment at our
            Okhla Phase 1 showroom.
          </p>
          <EnquiryForm
            selectedMotorcycle={selectedMotorcycle}
            defaultEnquiryType={enquiryType}
            idPrefix="modal"
          />
        </div>
      </div>
    </div>
  );
}

export function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const currentItem = items[activeIndex];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Image Preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-inner">
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close lightbox"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <img src={currentItem.src} alt={currentItem.caption} />

        <button
          type="button"
          className="lightbox-nav lightbox-nav--prev"
          aria-label="Previous image"
          onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="lightbox-nav lightbox-nav--next"
          aria-label="Next image"
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export function LegalModal({ type, onClose }) {
  useEscapeKey(Boolean(type), onClose);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog--narrow">
        <div className="modal-header">
          <h3 id="legal-modal-title">{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h3>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body legal-content">
          {isPrivacy ? (
            <>
              <p>
                <strong>{DEALERSHIP_INFO.legalName}</strong> respects your privacy and is committed
                to safeguarding the personal details you share while enquiring about Hero Premia
                motorcycles, test rides, finance, or servicing.
              </p>
              <h4>1. Information We Collect</h4>
              <p>
                When you submit an enquiry or test ride request, we collect your name, mobile
                number, email address, preferred motorcycle model, and optional appointment notes.
              </p>
              <h4>2. Purpose of Collection</h4>
              <p>
                Your details are used solely to coordinate test rides, provide on-road price
                quotations, assist with two-wheeler finance eligibility, or schedule workshop
                appointments at our Okhla Phase 1 showroom.
              </p>
              <h4>3. Data Security &amp; Contact</h4>
              <p>
                We do not sell or rent customer contact information to unauthorized third parties.
                For privacy requests, write to{' '}
                <a href={`mailto:${DEALERSHIP_INFO.email}`} style={{ textDecoration: 'underline' }}>
                  {DEALERSHIP_INFO.email}
                </a>{' '}
                or call {DEALERSHIP_INFO.phoneDisplay}.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the official single-page website of{' '}
                <strong>{DEALERSHIP_INFO.legalName}</strong>. By submitting an enquiry or booking a
                test ride through this website, you agree to the following dealership terms:
              </p>
              <h4>1. Indicative Pricing &amp; Specifications</h4>
              <p>
                Ex-showroom prices displayed on this website are indicative for New Delhi and are
                subject to revision by Hero MotoCorp Ltd. Final on-road pricing includes applicable
                RTO registration, insurance, and chosen accessories at the time of invoicing.
              </p>
              <h4>2. Test Ride Eligibility</h4>
              <p>
                All test ride participants must present an original, valid two-wheeler driving
                licence and wear an approved helmet provided at the showroom. Test rides are subject
                to model availability and showroom timings ({DEALERSHIP_INFO.hours}).
              </p>
              <h4>3. Finance, Exchange &amp; Bookings</h4>
              <p>
                Two-wheeler finance approval is at the sole discretion of partnering financial
                institutions. Vehicle exchange valuations are confirmed only after physical
                inspection and RC verification at our Okhla Phase 1 dealership.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
