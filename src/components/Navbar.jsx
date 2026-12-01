import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  FileCheck2,
  Menu,
  X,
  ChevronDown,
  Image as ImageIcon,
  PenTool,
  Ruler,
  FileText,
  Files,
  FileDown,
  Calculator,
  GraduationCap,
  Shield
} from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const imageTools = [
    { to: '/', label: 'Photo & Signature Resizer', desc: 'SSC, UPSC, IBPS, GATE presets + DOP', icon: ImageIcon },
    { to: '/signature-cleaner', label: 'Signature Background Cleaner', desc: 'Remove grey paper shadows', icon: PenTool },
    { to: '/dimension-converter', label: 'CM / MM to Pixel Converter', desc: 'Convert dimensions with DPI', icon: Ruler }
  ];

  const pdfTools = [
    { to: '/pdf-compressor', label: 'Marksheet PDF Compressor', desc: 'Compress PDF to 100KB–300KB', icon: FileDown },
    { to: '/jpg-to-pdf', label: 'JPG / PNG to PDF', desc: 'Combine certificates into PDF', icon: FileText },
    { to: '/pdf-merger', label: 'PDF Merger', desc: 'Merge multiple PDFs into one', icon: Files }
  ];

  const calcTools = [
    { to: '/physical-measurement', label: 'Height, Chest & Physical PST', desc: 'Feet to CM & Police/Army check', icon: Shield },
    { to: '/age-calculator', label: 'Exam Age Eligibility Calculator', desc: 'Check cut-off age & relaxation', icon: Calculator },
    { to: '/cgpa-to-percentage', label: 'CGPA to Percentage Converter', desc: 'CBSE, VTU & University formulas', icon: GraduationCap }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Form<span className="text-blue-600">Saathi</span>
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Exam Form & Document Toolkit
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            Photo Resizer
          </NavLink>

          {/* Image Tools Dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Image & Signature <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
            <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {imageTools.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-start gap-3 rounded-lg p-2.5 hover:bg-slate-50"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <div>
                        <div className="text-sm font-semibold text-slate-800">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* PDF Tools Dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              PDF Tools <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
            <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {pdfTools.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-start gap-3 rounded-lg p-2.5 hover:bg-slate-50"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <div>
                        <div className="text-sm font-semibold text-slate-800">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Calculators Dropdown */}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Calculators <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
            <div className="invisible absolute right-0 top-full w-72 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {calcTools.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-start gap-3 rounded-lg p-2.5 hover:bg-slate-50"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <div className="text-sm font-semibold text-slate-800">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Prominent Top Action Pill for Police / Army Physical Converter */}
          <NavLink
            to="/physical-measurement"
            className={({ isActive }) =>
              `ml-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`
            }
          >
            <Shield className="h-3.5 w-3.5" /> Height & Physical PST
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="space-y-4">
            <div>
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                Image & Signature Tools
              </div>
              <div className="space-y-1">
                {imageTools.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                PDF & Certificate Tools
              </div>
              <div className="space-y-1">
                {pdfTools.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                Physical & Exam Calculators
              </div>
              <div className="space-y-1">
                {calcTools.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}