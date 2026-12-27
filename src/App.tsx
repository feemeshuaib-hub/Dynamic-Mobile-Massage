import { useEffect, useState } from 'react';
import { AboutSection, HowItWorksSection, LocationsSection, WhyChooseSection } from './components/AboutAndProcess';
import { BookingPage } from './components/BookingPage';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection, ReviewsSection } from './components/FaqAndReviews';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';

type ActiveRoute = 'home' | 'booking';

function detectRoute(): ActiveRoute {
  if (typeof window === 'undefined') return 'home';
  const { pathname, hash } = window.location;
  if (pathname === '/book' || pathname === '/booking' || hash === '#/book' || hash === '#/booking') {
    return 'booking';
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(detectRoute);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedLocation, setPreselectedLocation] = useState<string | null>(null);
  const [selectionVersion, setSelectionVersion] = useState(0);

  useEffect(() => {
    const onPopState = () => {
      setRoute(detectRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToBooking = () => {
    if (window.location.hash !== '#/book') {
      window.history.pushState(null, '', '#/book');
    }
    setRoute('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    if (route !== 'home' || window.location.hash.startsWith('#/')) {
      window.history.pushState(null, '', window.location.pathname || '/');
      setRoute('home');
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          if (sectionId) {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      });
      return;
    }

    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookService = (serviceName: string) => {
    setPreselectedService(serviceName);
    setSelectionVersion((v) => v + 1);
    navigateToBooking();
  };

  const handleSelectLocation = (locationName: string) => {
    setPreselectedLocation(locationName);
    setSelectionVersion((v) => v + 1);
    navigateToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1712]">
      <Header
        activeRoute={route}
        onBookClick={navigateToBooking}
        onNavigateSection={navigateToHome}
      />

      <main className="flex-1">
        {route === 'booking' ? (
          <BookingPage
            preselectedService={preselectedService}
            preselectedLocation={preselectedLocation}
            selectionVersion={selectionVersion}
            onBackHome={() => navigateToHome()}
          />
        ) : (
          <>
            <HeroSection onBookClick={navigateToBooking} />
            <AboutSection />
            <ServicesSection onBookService={handleBookService} />
            <WhyChooseSection />
            <HowItWorksSection />
            <LocationsSection onSelectLocation={handleSelectLocation} />
            <GallerySection />
            <ReviewsSection />
            <BookingSection onOpenBookingPage={navigateToBooking} />
            <FaqSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onSelectService={handleBookService}
        onSelectLocation={handleSelectLocation}
        onNavigateSection={navigateToHome}
      />
      <FloatingWhatsApp />
    </div>
  );
}
