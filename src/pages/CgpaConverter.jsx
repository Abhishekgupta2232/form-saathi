import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { GraduationCap } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';

export default function CgpaConverter() {
  const [cgpa, setCgpa] = useState(8.4);
  const [formula, setFormula] = useState('cbse');
  const [customMultiplier, setCustomMultiplier] = useState(9.5);

  const formulas = {
    cbse: {
      name: 'CBSE / Standard 9.5 Multiplier (CGPA × 9.5)',
      calc: (val) => val * 9.5,
      note: 'Used by CBSE Class 10th and many Indian boards.'
    },
    aicte: {
      name: 'AICTE / B.Tech Standard ((CGPA - 0.75) × 10)',
      calc: (val) => (val - 0.75) * 10,
      note: 'Used by VTU, MAKAUT, and several state technical universities.'
    },
    mumbai: {
      name: 'Mumbai University (7.1 × CGPA + 11)',
      calc: (val) => 7.1 * val + 11,
      note: 'Standard Mumbai University 10-point grading conversion.'
    },
    direct10: {
      name: 'Direct 10x Scale (CGPA × 10)',
      calc: (val) => val * 10,
      note: 'Used by universities like Delhi University (DU) & Anna University.'
    },
    custom: {
      name: 'Custom University Multiplier',
      calc: (val) => val * (Number(customMultiplier) || 9.5),
      note: 'Check the back of your marksheet for your university conversion factor.'
    }
  };

  const numericCgpa = Math.min(10, Math.max(0, parseFloat(cgpa) || 0));
  const rawPercent = formulas[formula].calc(numericCgpa);
  const percentage = Math.min(100, Math.max(0, Number(rawPercent.toFixed(2))));

  const division =
    percentage >= 75
      ? 'First Class with Distinction'
      : percentage >= 60
      ? 'First Division'
      : percentage >= 50
      ? 'Second Division'
      : percentage >= 33
      ? 'Pass Class'
      : 'Below Passing Threshold';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>CGPA to Percentage Converter (CBSE, VTU, DU, Mumbai Univ) - FormSaathi</title>
        <meta
          name="description"
          content="Convert 10-point CGPA into exact percentage for SSC, UPSC, and IBPS application forms using CBSE (9.5x), AICTE/VTU, DU, and Mumbai University formulas."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
          <GraduationCap className="h-3.5 w-3.5" /> Academic Marks Converter
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          CGPA to Percentage Converter
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Convert your 10-point CGPA into accurate percentage marks required in online recruitment forms.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-slate-700">Enter Your CGPA (Out of 10)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-lg font-extrabold text-slate-900"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Board / University Formula</label>
            <select
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
            >
              {Object.entries(formulas).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {formula === 'custom' && (
          <div className="mt-4">
            <label className="text-xs font-bold text-slate-700">Custom Multiplier Value</label>
            <input
              type="number"
              step="0.1"
              value={customMultiplier}
              onChange={(e) => setCustomMultiplier(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold sm:w-48"
            />
          </div>
        )}

        <p className="mt-3 text-xs text-slate-500">{formulas[formula].note}</p>

        <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/70 p-6 text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Equivalent Percentage
          </div>
          <div className="mt-1.5 text-4xl font-extrabold text-slate-900">{percentage}%</div>
          <div className="mt-2 inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-purple-800 shadow-sm">
            {division}
          </div>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="University-Wise CGPA to Percentage Conversion Rules"
        overview="Online forms like IBPS, SBI, and SSC require candidates whose universities award CGPA/OGPA to enter equivalent percentage marks calculated as per their university's official conversion formula."
        tableHeaders={['Board / University', 'Official Formula', 'Example (8.0 CGPA)']}
        tableRows={[
          ['CBSE Class 10', 'CGPA × 9.5', '76.00%'],
          ['AICTE / VTU / MAKAUT', '(CGPA - 0.75) × 10', '72.50%'],
          ['Delhi University (DU) / Anna Univ', 'CGPA × 10', '80.00%'],
          ['Mumbai University', '(7.1 × CGPA) + 11', '67.80%']
        ]}
      />
    </div>
  );
}