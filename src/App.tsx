import { useState, useEffect } from 'react';
import { PageId, ServiceItem } from './types';
import { SERVICES } from './data/content';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ServicesView } from './components/ServicesView';
import { ResearchView } from './components/ResearchView';
import { GalleryView } from './components/GalleryView';
import { ContactView } from './components/ContactView';
import { ServiceModal } from './components/ServiceModal';
import { ProductView } from './components/ProductView';
import { CareersView } from './components/CareersView';
import { PresilionView } from './components/PresilionView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const [preselectedContactService, setPreselectedContactService] = useState<string | undefined>(undefined);

  // Sync with browser hash if present
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'services', 'products', 'research', 'presilion', 'gallery', 'careers', 'contact'].includes(hash)) {
        setCurrentPage(hash as PageId);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (page: PageId, serviceId?: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    setSelectedServiceId(serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedContactService(serviceTitle);
    }
    setCurrentPage('contact');
    window.location.hash = 'contact';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050b18] text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white relative">
      {/* Top Bar Navigation with Full Menu & Removed Reference Video */}
      <Navbar
        currentPage={currentPage}
        currentServiceId={selectedServiceId}
        onNavigate={handleNavigate}
      />

      {/* Main Content View Container */}
      <main className="flex-1 relative z-10">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenServiceModal={(service) => setActiveModalService(service)}
          />
        )}

        {currentPage === 'about' && (
          <AboutView onNavigateContact={() => handleNavigateContact()} />
        )}

        {currentPage === 'services' && (
          <ServicesView
            initialServiceId={selectedServiceId}
            onNavigateContact={handleNavigateContact}
          />
        )}

        {currentPage === 'products' && (
          <ProductView onNavigateContact={handleNavigateContact} />
        )}

        {currentPage === 'research' && (
          <ResearchView
            onNavigateContact={() => handleNavigateContact()}
            onNavigatePresilion={() => handleNavigate('presilion')}
          />
        )}

        {currentPage === 'presilion' && (
          <PresilionView onNavigateContact={handleNavigateContact} />
        )}

        {currentPage === 'gallery' && (
          <GalleryView />
        )}

        {currentPage === 'careers' && (
          <CareersView onNavigateContact={() => handleNavigateContact()} />
        )}

        {currentPage === 'contact' && (
          <ContactView preselectedService={preselectedContactService} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Quick Service Detail Modal */}
      <ServiceModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onSchedule={(serviceTitle) => handleNavigateContact(serviceTitle)}
      />
    </div>
  );
}
