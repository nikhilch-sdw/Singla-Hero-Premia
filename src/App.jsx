import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { AboutSection } from './components/AboutSection';
import { MotorcyclesSection } from './components/MotorcyclesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { MapSection } from './components/MapSection';
import { Footer } from './components/Footer';
import { LightboxModal, LegalModal } from './components/Modals';
import { GALLERY_ITEMS, MOTORCYCLES } from './data/dealershipData';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);

  return (
    <>
      {/* 1. Top Bar and Sticky Navigation Header */}
      <Header />

      <main>
        {/* 2. Full-Width Hero Banner Slider — 3 Slides */}
        <HeroSlider />

        {/* 3. About Us — Left Image and Right Content */}
        <AboutSection />

        {/* 4. Our Motorcycles — Minimal Title-Only Cards */}
        <MotorcyclesSection />

        {/* 5. Why Choose Us — Four Icon Boxes */}
        <WhyChooseUs />

        {/* 6. Showroom Gallery */}
        <GallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />

        {/* 7. Customer Testimonials Slider */}
        <TestimonialsSlider />

        {/* 8. Frequently Asked Questions */}
        <FaqSection />

        {/* 9. Contact Us and Enquiry Form */}
        <ContactSection selectedMotorcycle={MOTORCYCLES[0].name} />

        {/* 10. Google Maps Location */}
        <MapSection />
      </main>

      {/* 11. Footer */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Lightbox & Legal Modals */}
      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />

      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </>
  );
}
