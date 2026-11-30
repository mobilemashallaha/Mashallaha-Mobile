import {useState} from 'react';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ServicesSection} from './components/ServicesSection';
import {PortfolioSection} from './components/PortfolioSection';
import {CraftSection} from './components/CraftSection';
import {BookingLocationSection} from './components/BookingLocationSection';
import {Footer} from './components/Footer';
import {MEHNDI_SERVICES, MehndiService} from './data/studioData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MEHNDI_SERVICES[0].id
  );
  const [designNote, setDesignNote] = useState<string>('');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleBookBridal = () => {
    setSelectedServiceId(MEHNDI_SERVICES[0].id);
    scrollToBooking();
  };

  const handleSelectService = (service: MehndiService) => {
    setSelectedServiceId(service.id);
    scrollToBooking();
  };

  const handleRequestDesign = (workTitle: string) => {
    setDesignNote(`Inspired by: ${workTitle}`);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#041B15] text-[#F4ECD8]">
      <Header onBookClick={scrollToBooking} />
      <main>
        <Hero onBookBridal={handleBookBridal} />
        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />
        <PortfolioSection onRequestDesign={handleRequestDesign} />
        <CraftSection />
        <BookingLocationSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          designNote={designNote}
          onDesignNoteChange={setDesignNote}
        />
      </main>
      <Footer />
    </div>
  );
}
