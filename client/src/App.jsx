import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ShowcaseStrip from './components/ShowcaseStrip';
import MusicClassesSection from './components/MusicClassesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import EnquiriesDrawer from './components/EnquiriesDrawer';
import { IconCheck, IconWhatsApp } from './components/Icons';
import {
  FALLBACK_CLASSES,
  FALLBACK_SERVICES,
  STUDIO_INFO,
  makeWhatsAppUrl,
} from './data/studioInfo';
import {
  fetchClasses,
  fetchEnquiries,
  fetchHealth,
  fetchServices,
} from './services/api';

export default function App() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [classes, setClasses] = useState(FALLBACK_CLASSES);
  const [enquiries, setEnquiries] = useState([]);
  const [dbMode, setDbMode] = useState('offline');

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadEnquiries = useCallback(async () => {
    try {
      const res = await fetchEnquiries();
      if (Array.isArray(res.data)) {
        setEnquiries(res.data);
      }
      if (res.source) {
        setDbMode(res.source === 'mongodb' ? 'mongodb' : 'local-json-fallback');
      }
    } catch {
      // keep existing state when API is unreachable
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        const [health, svcRes, clsRes, enqRes] = await Promise.all([
          fetchHealth(),
          fetchServices(),
          fetchClasses(),
          fetchEnquiries(),
        ]);
        if (!active) return;
        if (health?.database) setDbMode(health.database);
        if (Array.isArray(svcRes?.data) && svcRes.data.length) setServices(svcRes.data);
        if (Array.isArray(clsRes?.data) && clsRes.data.length) setClasses(clsRes.data);
        if (Array.isArray(enqRes?.data)) setEnquiries(enqRes.data);
      } catch {
        if (active) setDbMode('offline');
      }
    }
    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenBooking = (service) => {
    setSelectedService(service || null);
    setBookingModalOpen(true);
  };

  const handleEnquirySaved = (newItem) => {
    setEnquiries((prev) => [newItem, ...prev.filter((item) => item._id !== newItem._id)]);
  };

  const floatingWaHref = makeWhatsAppUrl(
    STUDIO_INFO.phones[0].raw,
    'Hello akmusic.com! I would like details about your studio services / music classes.'
  );

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="ambient-grid" />
        <div className="ambient-shimmer" />
      </div>

      <Navbar
        enquiryCount={enquiries.length}
        onOpenInbox={() => {
          loadEnquiries();
          setInboxOpen(true);
        }}
      />

      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <ServicesSection services={services} onBookService={handleOpenBooking} />
        <ShowcaseStrip />
        <MusicClassesSection
          classes={classes}
          services={services}
          onEnquirySaved={handleEnquirySaved}
          showToast={showToast}
        />
        <ContactSection showToast={showToast} />
      </main>

      <Footer dbMode={dbMode} />

      <EnquiryModal
        isOpen={bookingModalOpen}
        initialService={selectedService}
        services={services}
        onClose={() => setBookingModalOpen(false)}
        onSaved={handleEnquirySaved}
        showToast={showToast}
      />

      <EnquiriesDrawer
        isOpen={inboxOpen}
        enquiries={enquiries}
        dbMode={dbMode}
        onClose={() => setInboxOpen(false)}
        onRefresh={loadEnquiries}
        showToast={showToast}
      />

      <a
        href={floatingWaHref}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp 7021699393"
      >
        <IconWhatsApp size={20} />
        <span>WhatsApp</span>
      </a>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <IconCheck size={16} />
          {toast}
        </div>
      )}
    </>
  );
}
