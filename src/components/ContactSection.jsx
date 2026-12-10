import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { DEALERSHIP_INFO } from '../data/dealershipData';
import { EnquiryForm } from './EnquiryForm';

export function ContactSection({ selectedMotorcycle, onOpenTestRide }) {
  return (
    <section className="section section-soft" id="contact">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Contact Us</span>
          <h2 className="section-title">Connect With Singla Hero Premia</h2>
          <p className="section-subtitle">
            Request an on-road price quote, schedule a test ride, or speak with our finance and
            service advisors.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Showroom &amp; Service Desk</h3>
            <p className="contact-info-lead">
              Visit our Okhla Phase 1 flagship showroom or reach out directly by phone or email for
              priority assistance.
            </p>

            <ul className="contact-detail-list">
              <li className="contact-detail-item">
                <div className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <strong>Showroom Address</strong>
                  <span>{DEALERSHIP_INFO.address}</span>
                </div>
              </li>

              <li className="contact-detail-item">
                <div className="contact-detail-icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <strong>Sales &amp; Test Ride Helpline</strong>
                  <a href={DEALERSHIP_INFO.phoneHref}>{DEALERSHIP_INFO.phoneDisplay}</a>
                </div>
              </li>

              <li className="contact-detail-item">
                <div className="contact-detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <strong>Official Email</strong>
                  <a href={`mailto:${DEALERSHIP_INFO.email}`}>{DEALERSHIP_INFO.email}</a>
                </div>
              </li>

              <li className="contact-detail-item">
                <div className="contact-detail-icon" aria-hidden="true">
                  <Clock size={18} />
                </div>
                <div>
                  <strong>Showroom Timings</strong>
                  <span>{DEALERSHIP_INFO.hours}</span>
                </div>
              </li>
            </ul>

            <button type="button" className="btn-primary" onClick={() => onOpenTestRide('')}>
              Book a Test Ride Popup
            </button>
          </div>

          <div className="enquiry-form-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Send an Enquiry</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Select your motorcycle of interest and our team will respond promptly.
            </p>
            <EnquiryForm
              selectedMotorcycle={selectedMotorcycle}
              defaultEnquiryType="On-Road Price Quote"
              idPrefix="section"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
