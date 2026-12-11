import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/dealershipData';

const INITIAL_GALLERY_COUNT = 6;

export function GallerySection({ onOpenLightbox }) {
  const [showAll, setShowAll] = useState(false);

  const hasMore = GALLERY_ITEMS.length > INITIAL_GALLERY_COUNT;
  const visibleItems = showAll
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.slice(0, INITIAL_GALLERY_COUNT);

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
          {visibleItems.map((item, idx) => (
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
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                style={{ objectPosition: item.objectPosition || 'center' }}
              />
            </figure>
          ))}
        </div>

        {hasMore && (
          <div className="lineup-view-all-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Show Less' : 'View All'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
