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
import {
  EnquiryModal,
  LightboxModal,
  LegalModal,
} from './components/Modals';
import { GALLERY_ITEMS, MOTORCYCLES } from './data/dealershipData';

export default function App() {
  const [enquiryModal, setEnquiryModal] = useState({
    isOpen: false,
    motorcycle: MOTORCYCLES[0].name,
    enquiryType: 'Book a Test Ride',
  });
  const [sectionMotorcycle, setSectionMotorcycle] = useState(MOTORCYCLES[0].name);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);

  const openEnquiryModal = (motorcycleName = '', enquiryType = 'Book a Test Ride') => {
    const chosenBike = motorcycleName || MOTORCYCLES[0].name;
    setSectionMotorcycle(chosenBike);
    setEnquiryModal({
      isOpen: true,
      motorcycle: chosenBike,
      enquiryType,
    });
  };

  return (
    <>
      {/* 1. Top Bar and Sticky Navigation Header */}
      <Header onOpenTestRide={(bike) => openEnquiryModal(bike, 'Book a Test Ride')} />

      <main>
        {/* 2. Full-Width Hero Banner Slider — 3 Slides */}
        <HeroSlider onOpenTestRide={(bike) => openEnquiryModal(bike, 'Book a Test Ride')} />

        {/* 3. About Us — Left Image and Right Content */}
        <AboutSection onOpenTestRide={(bike) => openEnquiryModal(bike, 'Book a Test Ride')} />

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
        <ContactSection
          selectedMotorcycle={sectionMotorcycle}
          onOpenTestRide={(bike) => openEnquiryModal(bike, 'Book a Test Ride')}
        />

        {/* 10. Google Maps Location */}
        <MapSection />
      </main>

      {/* 11. Footer */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Interactive Modals & Lightbox */}
      <EnquiryModal
        isOpen={enquiryModal.isOpen}
        selectedMotorcycle={enquiryModal.motorcycle}
        enquiryType={enquiryModal.enquiryType}
        onClose={() => setEnquiryModal((prev) => ({ ...prev, isOpen: false }))}
      />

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
