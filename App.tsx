
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LandingPage from './sections/LandingPage';
import ServicesPage from './sections/ServicesPage';
import MembershipPage from './sections/MembershipPage';
import AboutPage from './sections/AboutPage';
import ContactPage from './sections/ContactPage';
import BookingModal from './components/BookingModal';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <LandingPage setPage={setCurrentPage} onBook={() => setIsBookingOpen(true)} />;
      case 'services': return <ServicesPage onBook={() => setIsBookingOpen(true)} />;
      case 'membership': return <MembershipPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <LandingPage setPage={setCurrentPage} onBook={() => setIsBookingOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        isScrolled={isScrolled} 
        onBook={() => setIsBookingOpen(true)}
      />
      
      <main className="flex-grow pt-20">
        <div key={currentPage} className="fade-in">
          {renderPage()}
        </div>
      </main>

      <Footer setPage={setCurrentPage} />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
};

export default App;
