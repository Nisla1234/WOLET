import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PassengersPage from './pages/PassengersPage';
import DriverPartnersPage from './pages/DriverPartnersPage';
import LocationsPage from './pages/LocationsPage';
import ContactPage from './pages/ContactPage';
import PolicyPage from './pages/PolicyPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#0B2545] font-sans antialiased selection:bg-[#FDD207] selection:text-[#0B2545] overflow-x-clip">
          <TopBar />
          <Header />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/passengers" element={<PassengersPage />} />
              <Route path="/driver-partners" element={<DriverPartnersPage />} />
              <Route path="/locations" element={<LocationsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/policies/privacy" element={<PolicyPage policyKey="privacy" />} />
              <Route path="/policies/terms" element={<PolicyPage policyKey="terms" />} />
              <Route
                path="/policies/service-information"
                element={<PolicyPage policyKey="service-information" />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer />
          <FloatingActions />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
