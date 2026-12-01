import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <FileCheck2 className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold text-slate-900">
                Form<span className="text-blue-600">Saathi</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Free client-side photo resizer, signature cleaner, PDF compressor, and eligibility tools built for Indian competitive exam aspirants.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Browser-Side Processing — Files Never Leave Your Device
            </div>
          </div>

          {/* Exam Presets */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Exam Photo Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/ssc-photo-resizer" className="hover:text-blue-600">SSC CGL / CHSL Photo Resizer</Link></li>
              <li><Link to="/upsc-photo-resizer" className="hover:text-blue-600">UPSC CSE / NDA Photo & DOP</Link></li>
              <li><Link to="/ibps-photo-resizer" className="hover:text-blue-600">IBPS / SBI PO & Clerk Resizer</Link></li>
              <li><Link to="/nta-neet-jee-photo-resizer" className="hover:text-blue-600">NTA NEET & JEE Photo Tool</Link></li>
              <li><Link to="/signature-cleaner" className="hover:text-blue-600">Signature Background Cleaner</Link></li>
            </ul>
          </div>

          {/* PDF & Calculators */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              PDF & Helper Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/physical-measurement" className="hover:text-blue-600">Height & Chest Converter (Police/Army)</Link></li>
              <li><Link to="/pdf-compressor" className="hover:text-blue-600">Marksheet PDF Compressor</Link></li>
              <li><Link to="/jpg-to-pdf" className="hover:text-blue-600">JPG / PNG to PDF Converter</Link></li>
              <li><Link to="/pdf-merger" className="hover:text-blue-600">Merge Multiple PDFs</Link></li>
              <li><Link to="/dimension-converter" className="hover:text-blue-600">CM / MM to Pixel Converter</Link></li>
              <li><Link to="/age-calculator" className="hover:text-blue-600">Exam Age Eligibility Calculator</Link></li>
              <li><Link to="/cgpa-to-percentage" className="hover:text-blue-600">CGPA to Percentage Converter</Link></li>
            </ul>
          </div>

          {/* Legal & AdSense Compliance */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Information & Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-600">Terms & Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} FormSaathi. All rights reserved. Always verify official exam notification guidelines before final form submission.
        </div>
      </div>
    </footer>
  );
}