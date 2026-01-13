import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const Fleet = lazy(() => import('./pages/Fleet'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NATOSummitBlog = lazy(() => import('./pages/NATOSummitBlog'));
const COP31AntalyaBlog = lazy(() => import('./pages/COP31AntalyaBlog'));
const Contact = lazy(() => import('./pages/Contact'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const KVKKCompliance = lazy(() => import('./pages/KVKKCompliance'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const ArmoredVehicleRental = lazy(() => import('./pages/ArmoredVehicleRental'));
const UEFAFinalTransfer = lazy(() => import('./pages/UEFAFinalTransfer'));
const NATOSummitAnkara = lazy(() => import('./pages/NATOSummitAnkara'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const NotFound = lazy(() => import('./pages/NotFound'));
const WhatsAppButton = lazy(() => import('./components/Layout/WhatsAppButton'));
const CookieConsent = lazy(() => import('./components/Shared/CookieConsent'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-midnight-blue">
    <div className="w-16 h-16 border-4 border-brushed-gold border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ComponentFallback = () => (
  <div style={{ minHeight: '200px' }}></div>
);

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-midnight-blue">
          <Header />
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/nato-summit-ankara-2026" element={<NATOSummitBlog />} />
              <Route path="/blog/cop31-antalya-2026-vip-transportation" element={<COP31AntalyaBlog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/kvkk-compliance" element={<KVKKCompliance />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/armored-vehicle-rental-turkey" element={<ArmoredVehicleRental />} />
              <Route path="/uefa-europa-league-final-2026-istanbul-vip-transfer" element={<UEFAFinalTransfer />} />
              <Route path="/nato-summit-ankara-2026-vip-transportation" element={<NATOSummitAnkara />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
          <Suspense fallback={<ComponentFallback />}>
            <WhatsAppButton />
            <CookieConsent />
          </Suspense>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
