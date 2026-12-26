import { useState } from 'react';
import { AboutSection, HowItWorksSection, LocationsSection, WhyChooseSection } from './components/AboutAndProcess';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection, ReviewsSection } from './components/FaqAndReviews';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedLocation, setPreselectedLocation] = useState<string | null>(null);
  const [selectionVersion, setSelectionVersion] = useState(0);

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookService = (serviceName: string) => {
    setPreselectedService(serviceName);
    setSelectionVersion((v) => v + 1);
    scrollToBooking();
  };

  const handleSelectLocation = (locationName: string) => {
    setPreselectedLocation(locationName);
    setSelectionVersion((v) => v + 1);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1712]">
      <Header onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <AboutSection />
        <ServicesSection onBookService={handleBookService} />
        <WhyChooseSection />
        <HowItWorksSection />
        <LocationsSection onSelectLocation={handleSelectLocation} />
        <GallerySection />
        <ReviewsSection />
        <BookingSection
          preselectedService={preselectedService}
          preselectedLocation={preselectedLocation}
          selectionVersion={selectionVersion}
        />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer
        onSelectService={handleBookService}
        onSelectLocation={handleSelectLocation}
      />
      <FloatingWhatsApp />
    </div>
  );
}
