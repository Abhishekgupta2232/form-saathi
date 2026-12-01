import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calculator, CheckCircle2, XCircle } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';

export default function AgeCalculator() {
  const [dob, setDob] = useState('2000-05-15');
  const [cutoffDate, setCutoffDate] = useState('2026-08-01');
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(27);
  const [category, setCategory] = useState('gen');

  const relaxationMap = {
    gen: { label: 'General / EWS (0 Years)', extra: 0 },
    obc: { label: 'OBC Non-Creamy Layer (+3 Years)', extra: 3 },
    scst: { label: 'SC / ST (+5 Years)', extra: 5 },
    pwbd_gen: { label: 'PwBD General (+10 Years)', extra: 10 },
    pwbd_obc: { label: 'PwBD OBC (+13 Years)', extra: 13 },
    pwbd_scst: { label: 'PwBD SC/ST (+15 Years)', extra: 15 }
  };

  function calculateExactAge(birthStr, targetStr) {
    const birth = new Date(birthStr);
    const target = new Date(targetStr);
    if (isNaN(birth) || isNaN(target) || birth > target) return null;

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const diffMs = target - birth;
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays };
  }

  const age = calculateExactAge(dob, cutoffDate);
  const effectiveMaxAge = Number(maxAge) + (relaxationMap[category]?.extra || 0);

  let isEligible = false;
  if (age) {
    const aboveMin = age.years >= Number(minAge);
    const belowMax =
      age.years < effectiveMaxAge ||
      (age.years === effectiveMaxAge && age.months === 0 && age.days === 0);
    isEligible = aboveMin && belowMax;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>Exam Age Eligibility Calculator (SSC, UPSC, IBPS Cut-Off Date) - FormSaathi</title>
        <meta
          name="description"
          content="Calculate your exact age in Years, Months, and Days as on the exam cut-off date with OBC, SC/ST, and PwBD age relaxation check."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          <Calculator className="h-3.5 w-3.5" /> Official Cut-Off Date Age Checker
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Exam Age Eligibility Calculator
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Check your exact age on any recruitment cut-off date (e.g., 01-08-2026) along with category age relaxation.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-slate-700">Date of Birth (DOB)</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Age Reckoning / Cut-Off Date</label>
            <input
              type="date"
              value={cutoffDate}
              onChange={(e) => setCutoffDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs font-bold text-slate-700">Min Age Limit (Years)</label>
            <input
              type="number"
              value={minAge}
              onChange={(e) => setMinAge(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Upper Age Limit (General)</label>
            <input
              type="number"
              value={maxAge}
              onChange={(e) => setMaxAge(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Category Relaxation</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
            >
              {Object.entries(relaxationMap).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {age ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Exact Age on Cut-Off Date
              </div>
              <div className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {age.years} Years, {age.months} Months, {age.days} Days
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Total Days Lived: {age.totalDays.toLocaleString()} days | Effective Upper Age Limit: {effectiveMaxAge} Years
              </div>
            </div>

            <div
              className={`mt-5 flex items-center justify-center gap-2 rounded-xl p-3.5 text-sm font-bold ${
                isEligible
                  ? 'bg-emerald-100/80 text-emerald-900'
                  : 'bg-rose-100/80 text-rose-900'
              }`}
            >
              {isEligible ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Eligible! Your age falls within {minAge} to {effectiveMaxAge} years.
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-rose-600" />
                  Not Eligible based on {minAge}–{effectiveMaxAge} years limit.
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-rose-50 p-4 text-center text-xs font-semibold text-rose-700">
            Please ensure Date of Birth is earlier than the Cut-Off Date.
          </div>
        )}
      </div>

      <AdBanner />

      <SeoGuide
        title="Standard Central Government Age Relaxation Rules"
        overview="Recruiting bodies like SSC, UPSC, RRB, and IBPS calculate candidate age against a specific cut-off date mentioned in the official notification (often 1st January or 1st August of the exam year)."
        tableHeaders={['Category', 'Upper Age Relaxation', 'Applicable Documents']}
        tableRows={[
          ['OBC (Non-Creamy Layer)', '+ 3 Years', 'Valid Central OBC-NCL Certificate'],
          ['SC / ST', '+ 5 Years', 'Caste Certificate in Prescribed Format'],
          ['PwBD (General / EWS)', '+ 10 Years', 'UDID / Disability Certificate (40%+)'],
          ['PwBD (OBC)', '+ 13 Years', 'Disability + OBC-NCL Certificates'],
          ['PwBD (SC / ST)', '+ 15 Years', 'Disability + SC/ST Certificates']
        ]}
      />
    </div>
  );
}