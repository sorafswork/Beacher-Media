import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLetsTalk = () => {
    scrollToSection('contact');
  };

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      <Header onLetsTalk={handleLetsTalk} />

      <main className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection('services')}
          onLetsTalk={handleLetsTalk}
        />

        <AboutSection />

        <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />

        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
