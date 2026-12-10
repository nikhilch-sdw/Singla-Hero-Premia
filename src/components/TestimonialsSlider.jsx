import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/dealershipData';

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const visibleCount = isMobile ? 1 : 2;
  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const translatePercent = safeIndex * (100 / visibleCount);
  const gapOffset = safeIndex * (24 / visibleCount);

  return (
    <section className="section section-soft" id="testimonials">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Customer Testimonials</span>
          <h2 className="section-title">What Our Riders Say</h2>
          <p className="section-subtitle">
            Verified ownership experiences from riders across South Delhi, Noida, and Gurugram.
          </p>
        </div>

        <div className="testimonial-slider-wrap">
          <div className="testimonial-viewport">
            <div
              className="testimonial-track"
              style={{
                transform: `translateX(calc(-${translatePercent}% - ${gapOffset}px))`,
              }}
            >
              {TESTIMONIALS.map((review) => (
                <article className="testimonial-slide" key={review.id}>
                  <div>
                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star key={starIdx} size={15} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <blockquote className="testimonial-quote">&ldquo;{review.quote}&rdquo;</blockquote>
                  </div>

                  <div className="testimonial-author">
                    <strong>{review.author}</strong>
                    <span>{review.meta}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="testimonial-nav">
            <button
              type="button"
              className="testimonial-arrow"
              aria-label="Previous testimonial"
              onClick={handlePrev}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="testimonial-dots" role="tablist" aria-label="Testimonial slides">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`Show review group ${idx + 1}`}
                  className={`testimonial-dot ${idx === safeIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="testimonial-arrow"
              aria-label="Next testimonial"
              onClick={handleNext}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
