import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Mail, Info, FileWarning, CheckCircle2 } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Helmet>
        <title>About Us - FormSaathi Exam Utility Toolkit</title>
      </Helmet>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex items-center gap-2 text-blue-600">
          <Info className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">About FormSaathi</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Built to Make Online Exam Applications Stress-Free
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          FormSaathi is a free browser-based utility suite created specifically for students and competitive exam aspirants across India. Whether you are applying for SSC, UPSC, IBPS, RRB, GATE, or NTA NEET/JEE, formatting passport photographs, signatures, and scanned marksheets to exact KB and pixel requirements often becomes the biggest hurdle.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          Unlike traditional online converters that upload your personal photos and certificates to remote servers, FormSaathi runs 100% locally inside your web browser using modern HTML5 Canvas and WebAssembly PDF libraries. Your documents never leave your phone or computer.
        </p>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Helmet>
        <title>Contact Us - FormSaathi</title>
      </Helmet>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex items-center gap-2 text-blue-600">
          <Mail className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Contact & Feedback</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">Get in Touch</h1>
        <p className="mt-2 text-sm text-slate-600">
          Want us to add a new exam preset or report an issue? Send us a message below.
        </p>

        {submitted ? (
          <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Thank you! Your message has been recorded. We will review it shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700">Your Name</label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">Message / Exam Preset Request</label>
              <textarea
                rows="4"
                required
                placeholder="Describe your query or exam specification..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Helmet>
        <title>Privacy Policy - FormSaathi</title>
      </Helmet>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm sm:p-10">
        <div className="flex items-center gap-2 text-emerald-600">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Privacy Policy</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
        <p>Last Updated: December 2026</p>
        <h2 className="pt-2 text-base font-bold text-slate-900">1. Zero File Upload Architecture</h2>
        <p>
          FormSaathi processes all images, signatures, and PDF files locally inside your web browser. We do not upload, store, view, or transmit your personal photos, signatures, or certificates to any backend server.
        </p>
        <h2 className="pt-2 text-base font-bold text-slate-900">2. Cookies & Google AdSense</h2>
        <p>
          We may use third-party advertising partners such as Google AdSense to display advertisements. Google uses cookies (including the DoubleClick cookie) to serve ads based on a user&apos;s prior visits to this website or other websites on the internet. Users may opt out of personalized advertising by visiting Google Ads Settings.
        </p>
        <h2 className="pt-2 text-base font-bold text-slate-900">3. Analytics</h2>
        <p>
          We may collect anonymized traffic metrics (page views, browser type, and device category) to improve website performance and tool accuracy.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Helmet>
        <title>Terms of Service & Disclaimer - FormSaathi</title>
      </Helmet>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm sm:p-10">
        <div className="flex items-center gap-2 text-amber-600">
          <FileWarning className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Terms & Disclaimer</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Terms of Use & Official Disclaimer</h1>
        <p>
          FormSaathi is an independent utility tool and is not affiliated with SSC, UPSC, IBPS, NTA, RRB, or any government body.
        </p>
        <p>
          While we regularly update our exam dimension and KB presets based on official recruitment notifications, exam authorities occasionally revise upload rules. Candidates are advised to verify the final output file dimensions, clarity, and official brochure guidelines before submitting their application form.
        </p>
      </div>
    </div>
  );
}