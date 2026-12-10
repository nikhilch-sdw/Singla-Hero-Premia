import React from 'react';
import { DEALERSHIP_INFO } from '../data/dealershipData';

export function AboutSection({ onOpenTestRide }) {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-img-wrap">
            <img
              src="/images/showroom/about-showroom.jpg"
              alt="Singla Hero Premia showroom interior and consultation lounge in Okhla Phase 1"
              loading="lazy"
            />
          </div>
          <div className="about-float-card">
            <div className="about-float-score">4.9★</div>
            <div className="about-float-meta">
              <strong>Authorized Hero Premia</strong>
              <span>{DEALERSHIP_INFO.shortAddress}</span>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">About Us</span>
          <h2 className="section-title">Your Authorized Hero Premia Dealership in New Delhi</h2>
          <p>
            Singla Hero Premia brings Hero MotoCorp&rsquo;s flagship architectural retail experience
            to Okhla Industrial Area Phase 1, New Delhi. Designed around discerning riders, our
            showroom presents the complete Premia portfolio—from the torque-rich Mavrick 440 and
            Harley-Davidson X440 to the Karizma XMR, Xpulse 210, and Xtreme 250R.
          </p>
          <p>
            Every visit is guided by trained product specialists offering back-to-back test rides,
            transparent on-road pricing, rapid finance approvals, fair two-wheeler trade-in
            valuations, and certified Premia 3S after-sales workshop care.
          </p>

          <div style={{ marginTop: '24px' }}>
            <button type="button" className="btn-primary" onClick={() => onOpenTestRide('')}>
              Schedule a Showroom Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
