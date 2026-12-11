import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { DEALERSHIP_INFO, HERO_SLIDES } from '../data/dealershipData';

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleScrollAction = (action) => {
    const targetId = action === 'scroll-contact' ? '#contact' : '#motorcycles';
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="hero-slider"
      id="home"
      aria-label="Singla Hero Premia Showcase Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-slides">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const HeadingTag = index === 0 ? 'h1' : 'h2';

          return (
            <article
              key={slide.id}
              className={`hero-slide ${isActive ? 'is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="hero-bg"
                style={{ objectPosition: slide.objectPosition || 'center' }}
              />
              <div className="hero-scrim" aria-hidden="true" />
              <div className="container hero-content-wrap">
                <div className="hero-text-box">
                  <div className="hero-accent-line" aria-hidden="true" />
                  <p className="hero-eyebrow">{slide.eyebrow}</p>
                  <HeadingTag className="hero-title">{slide.title}</HeadingTag>
                  <p className="hero-desc">{slide.description}</p>
                  <div className="hero-cta-row">
                    {slide.ctaAction === 'open-test-ride' ? (
                      <a href={DEALERSHIP_INFO.phoneHref} className="btn-primary">
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleScrollAction(slide.ctaAction)}
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    )}

                    {slide.secondaryAction === 'open-test-ride' ? (
                      <a href={DEALERSHIP_INFO.phoneHref} className="btn-outline btn-outline--light">
                        {slide.secondaryLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn-outline btn-outline--light"
                        onClick={() => handleScrollAction(slide.secondaryAction)}
                      >
                        {slide.secondaryLabel}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <button
        type="button"
        className="slider-arrow slider-arrow--prev"
        aria-label="Previous slide"
        onClick={goPrev}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        className="slider-arrow slider-arrow--next"
        aria-label="Next slide"
        onClick={goNext}
      >
        <ChevronRight size={20} />
      </button>

      <div className="hero-controls">
        <div className="hero-dots" role="tablist" aria-label="Hero slide controls">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`hero-dot ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
