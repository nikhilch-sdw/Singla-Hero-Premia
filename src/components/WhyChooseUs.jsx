import React from 'react';
import { ShieldCheck, Compass, CreditCard, Wrench } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/dealershipData';

const ICON_MAP = {
  shield: ShieldCheck,
  compass: Compass,
  creditCard: CreditCard,
  wrench: Wrench,
};

export function WhyChooseUs() {
  return (
    <section className="section section-dark" id="why-us">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="section-title">Built Around Rider Confidence</h2>
          <p className="section-subtitle">
            Riders across Delhi NCR choose Singla Hero Premia for transparent pricing, dedicated
            test rides, and certified after-sales support.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <article className="why-card" key={item.num}>
                <div className="why-card-top">
                  <div className="why-icon" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <span className="why-num">{item.num}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
