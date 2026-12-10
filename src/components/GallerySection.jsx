import React from 'react';
import { GALLERY_ITEMS } from '../data/dealershipData';

export function GallerySection({ onOpenLightbox }) {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Showroom Gallery</span>
          <h2 className="section-title">Inside Singla Hero Premia</h2>
          <p className="section-subtitle">
            Explore our showroom floor, dedicated delivery bay, customer lounge, and Premia
            certified service facility in Okhla Phase 1.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="gallery-card"
              tabIndex={0}
              role="button"
              aria-label={`Open image: ${item.caption}`}
              onClick={() => onOpenLightbox(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenLightbox(idx);
                }
              }}
            >
              <img src={item.src} alt={item.caption} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
