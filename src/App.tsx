import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactBookingSection } from './components/ContactBookingSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { HoursSection } from './components/HoursSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SALON_SERVICES } from './data/salon';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SALON_SERVICES[0].name);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF8F5] text-[#2D1F1A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#2D1F1A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FBF8F5]"
        >
          Skip to main content
        </a>

        <Navbar onBookClick={scrollToContact} />

        <main id="main-content">
          <Hero onRequestAppointment={scrollToContact} />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <GallerySection />
          <HoursSection />
          <ContactBookingSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
