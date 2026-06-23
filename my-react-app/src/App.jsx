import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

// Helper & Global Components
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import FloatingOffers from './components/FloatingOffers';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Contact from './pages/Contact';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        {/* Reset window scroll on transition */}
        <ScrollToTop />
        
        {/* Page progress bar */}
        <ScrollProgress />
        
        {/* Floating Travel Offers */}
        <FloatingOffers />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}