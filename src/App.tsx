import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SavingsCalculator from './components/SavingsCalculator';
import Packages from './components/Packages';
import ProductGrid from './components/ProductGrid';
import OffGridSolutions from './components/OffGridSolutions';
import BatteryRange from './components/BatteryRange';
import TrustSection from './components/TrustSection';
import FAQs from './components/FAQs';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [prefilledBill, setPrefilledBill] = useState(4500);
  const [prefilledState, setPrefilledState] = useState('Maharashtra');

  const handleOpenQuoteWithData = (bill: number, stateName: string) => {
    setPrefilledBill(bill);
    setPrefilledState(stateName);
    setIsQuoteOpen(true);
  };

  const handleOpenQuoteGeneric = () => {
    setPrefilledBill(4500);
    setPrefilledState('Maharashtra');
    setIsQuoteOpen(true);
  };

  const handleInquireItem = (itemName: string) => {
    // We can prefills higher configurations or keep it default base
    // for direct consultation reference
    setPrefilledBill(8000); // Set a medium-high bill load for items matching commercial/accessories
    setIsQuoteOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfffb] text-slate-800 selection:bg-emerald-500 selection:text-white overflow-x-hidden antialiased">
      {/* Sticky Navigation */}
      <Navbar onNavClick={scrollToSection} onOpenQuote={handleOpenQuoteGeneric} />

      {/* Main Sections */}
      <main className="relative">
        <Hero onCtaClick={handleOpenQuoteGeneric} onScrollToSection={scrollToSection} />
        
        <SavingsCalculator onOpenQuote={handleOpenQuoteWithData} />
        
        <Packages onSelectPackage={handleInquireItem} />
        
        <ProductGrid onSelectProduct={handleInquireItem} />
        
        <OffGridSolutions onInquire={handleInquireItem} />
        
        <BatteryRange onInquire={handleInquireItem} />
        
        <TrustSection onCtaClick={handleOpenQuoteGeneric} />
        
        <FAQs />
      </main>

      {/* Footer */}
      <Footer onQuickLinkClick={scrollToSection} />

      {/* Global Consult / Free Quote Multi-step Form Modal */}
      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
        initialBill={prefilledBill}
        initialState={prefilledState}
      />
    </div>
  );
}
export { App };
