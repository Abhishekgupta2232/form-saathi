import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ExamSpecificPage from './pages/ExamSpecificPage';
import SignatureCleaner from './pages/SignatureCleaner';
import DimensionConverter from './pages/DimensionConverter';
import PdfCompressor from './pages/PdfCompressor';
import JpgToPdf from './pages/JpgToPdf';
import PdfMerger from './pages/PdfMerger';
import AgeCalculator from './pages/AgeCalculator';
import CgpaConverter from './pages/CgpaConverter';
import PhysicalMeasurementTool from './pages/PhysicalMeasurementTool';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage
} from './pages/LegalPages';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Dedicated Exam SEO Landing Pages */}
          <Route path="/ssc-photo-resizer" element={<ExamSpecificPage forcedSlug="ssc-photo-resizer" />} />
          <Route path="/upsc-photo-resizer" element={<ExamSpecificPage forcedSlug="upsc-photo-resizer" />} />
          <Route path="/ibps-photo-resizer" element={<ExamSpecificPage forcedSlug="ibps-photo-resizer" />} />
          <Route path="/nta-neet-jee-photo-resizer" element={<ExamSpecificPage forcedSlug="nta-neet-jee-photo-resizer" />} />

          {/* Image & Signature Tools */}
          <Route path="/signature-cleaner" element={<SignatureCleaner />} />
          <Route path="/dimension-converter" element={<DimensionConverter />} />

          {/* PDF Tools */}
          <Route path="/pdf-compressor" element={<PdfCompressor />} />
          <Route path="/jpg-to-pdf" element={<JpgToPdf />} />
          <Route path="/pdf-merger" element={<PdfMerger />} />

          {/* Physical & Student Calculators */}
          <Route path="/physical-measurement" element={<PhysicalMeasurementTool />} />
          <Route path="/age-calculator" element={<AgeCalculator />} />
          <Route path="/cgpa-to-percentage" element={<CgpaConverter />} />

          {/* Mandatory AdSense Legal Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);