import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import Offers from './components/Offers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import CookieConsent from './components/CookieConsent';

const App: React.FC = () => {
  const [serviceToBook, setServiceToBook] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSelectService = (serviceName: string) => {
      setServiceToBook(serviceName);
      // Smooth scroll to booking section
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <div className="animated-bg min-h-screen overflow-x-hidden">
      <Header isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      <main>
        <Hero />
        <div id="services" className="py-12 md:py-12 scroll-mt-20"><Services onBookService={handleSelectService} /></div>
        <div id="reviews" className="py-12 md:py-12 scroll-mt-20"><Reviews /></div>
        <div id="book" className="py-12 md:py-12 scroll-mt-20"><Booking selectedService={serviceToBook} /></div>
        <div id="offers" className="py-12 md:py-12 scroll-mt-20"><Offers /></div>
        <div id="contact" className="py-12 md:py-12 scroll-mt-20"><Contact /></div>
      </main>
      <Footer />
      <Chatbot isMobileMenuOpen={isMobileMenuOpen} />
      <CookieConsent />
    </div>
  );
};

export default App;
