import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Ruler, Activity, CheckCircle2, XCircle, ArrowRightLeft, Shield } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';

const FORCE_STANDARDS = [
  {
    id: 'up-police',
    name: 'UP Police (Constable / SI)',
    male: {
      genObcSc: { minHeightCm: 168, minChestUnexp: 79, minChestExp: 84 },
      st: { minHeightCm: 160, minChestUnexp: 77, minChestExp: 82 }
    },
    female: {
      genObcSc: { minHeightCm: 152, minWeightKg: 40 },
      st: { minHeightCm: 147, minWeightKg: 40 }
    },
    note: 'UP Police requires minimum 5 cm chest expansion for male candidates and minimum 40 kg weight for female candidates.'
  },
  {
    id: 'ssc-gd-capf',
    name: 'SSC GD / CAPF (BSF, CRPF, CISF, ITBP, SSB)',
    male: {
      genObcSc: { minHeightCm: 170, minChestUnexp: 80, minChestExp: 85 },
      st: { minHeightCm: 162.5, minChestUnexp: 76, minChestExp: 81 }
    },
    female: {
      genObcSc: { minHeightCm: 157, minWeightKg: 45 },
      st: { minHeightCm: 150, minWeightKg: 42 }
    },
    note: 'CAPF & SSC GD mandate 170 cm height (Male Gen/OBC/SC) and 80–85 cm chest with 5 cm expansion. Hill area relaxations apply per notification.'
  },
  {
    id: 'indian-army-gd',
    name: 'Indian Army Agniveer (General Duty / Tradesman)',
    male: {
      genObcSc: { minHeightCm: 169, minChestUnexp: 77, minChestExp: 82 },
      st: { minHeightCm: 162, minChestUnexp: 77, minChestExp: 82 }
    },
    female: {
      genObcSc: { minHeightCm: 162, minWeightKg: 46 },
      st: { minHeightCm: 158, minWeightKg: 44 }
    },
    note: 'Indian Army height standards vary by region (162 cm to 170 cm across plains, hills, and tribal regions) with mandatory 5 cm chest expansion.'
  },
  {
    id: 'delhi-police',
    name: 'Delhi Police (Constable / SI)',
    male: {
      genObcSc: { minHeightCm: 170, minChestUnexp: 81, minChestExp: 85 },
      st: { minHeightCm: 165, minChestUnexp: 76, minChestExp: 80 }
    },
    female: {
      genObcSc: { minHeightCm: 157, minWeightKg: 45 },
      st: { minHeightCm: 155, minWeightKg: 43 }
    },
    note: 'Delhi Police requires 170 cm male height and 81–85 cm chest (4 cm expansion).'
  }
];

export default function PhysicalMeasurementTool() {
  // Bidirectional Height Converter State
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(7);
  const [cmInput, setCmInput] = useState('170.18');

  // Bidirectional Chest Converter State
  const [chestUnexpCm, setChestUnexpCm] = useState(80);
  const [chestExpCm, setChestExpCm] = useState(85);

  // Weight & Force Eligibility Checker State
  const [weightKg, setWeightKg] = useState(62);
  const [selectedForce, setSelectedForce] = useState('up-police');
  const [gender, setGender] = useState('male');
  const [categoryGroup, setCategoryGroup] = useState('genObcSc');

  // Update CM when Feet or Inches change
  const handleFeetInchChange = (newFeet, newInches) => {
    const f = parseFloat(newFeet) || 0;
    const i = parseFloat(newInches) || 0;
    setFeet(newFeet);
    setInches(newInches);
    const totalInches = f * 12 + i;
    const convertedCm = (totalInches * 2.54).toFixed(2);
    setCmInput(convertedCm);
  };

  // Update Feet & Inches when CM changes
  const handleCmChange = (newCm) => {
    setCmInput(newCm);
    const cm = parseFloat(newCm) || 0;
    const totalInches = cm / 2.54;
    const calcFeet = Math.floor(totalInches / 12);
    const calcInches = Number((totalInches % 12).toFixed(1));
    setFeet(calcFeet);
    setInches(calcInches);
  };

  // Derived Metrics
  const numericHeightCm = parseFloat(cmInput) || 0;
  const heightMeters = numericHeightCm / 100;
  const bmi = heightMeters > 0 ? Number((Number(weightKg) / (heightMeters * heightMeters)).toFixed(1)) : 0;

  const unexpInches = Number(((parseFloat(chestUnexpCm) || 0) / 2.54).toFixed(2));
  const expInches = Number(((parseFloat(chestExpCm) || 0) / 2.54).toFixed(2));
  const expansionDiff = Number(((parseFloat(chestExpCm) || 0) - (parseFloat(chestUnexpCm) || 0)).toFixed(1));

  // Force Standard Evaluation
  const forceObj = FORCE_STANDARDS.find((f) => f.id === selectedForce) || FORCE_STANDARDS[0];
  const req = forceObj[gender][categoryGroup];

  const heightPass = numericHeightCm >= req.minHeightCm;
  const chestPass =
    gender === 'male'
      ? Number(chestUnexpCm) >= req.minChestUnexp &&
        Number(chestExpCm) >= req.minChestExp &&
        expansionDiff >= (req.minChestExp - req.minChestUnexp)
      : true;
  const weightPass = gender === 'female' ? Number(weightKg) >= req.minWeightKg : true;
  const overallEligible = heightPass && chestPass && weightPass;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>Police & Army Height, Chest Converter (Feet to CM) & PST Checker - FormSaathi</title>
        <meta
          name="description"
          content="Convert height from Feet & Inches to CM and check physical eligibility (Height, Chest Expansion, Weight & BMI) for UP Police, SSC GD, BSF, CRPF, CISF, and Indian Army."
        />
      </Helmet>

      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
          <Shield className="h-3.5 w-3.5" /> Police, CAPF & Defence Physical Standard (PST) Tool
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-4xl">
          Height, Chest & Physical Dimension Converter
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Convert Height (Feet/Inches ↔ CM) and Chest measurements (CM ↔ Inches), and verify PST eligibility for UP Police, SSC GD, BSF, CRPF, and Army recruitment.
        </p>
      </div>

      {/* Top Converters Grid: Height & Chest */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: Bidirectional Height Converter */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Ruler className="h-4 w-4 text-blue-600" /> 1. Height Converter (Feet/Inch ↔ CM)
            </h2>
            <span className="text-xs font-semibold text-slate-400">Live Sync</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600">Feet (ft)</label>
              <input
                type="number"
                min="0"
                max="8"
                value={feet}
                onChange={(e) => handleFeetInchChange(e.target.value, inches)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600">Inches (in)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="11.9"
                value={inches}
                onChange={(e) => handleFeetInchChange(feet, e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900"
              />
            </div>
          </div>

          <div className="my-3 flex items-center justify-center text-slate-400">
            <ArrowRightLeft className="h-4 w-4" />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600">Height in Centimeters (cm)</label>
            <input
              type="number"
              step="0.1"
              value={cmInput}
              onChange={(e) => handleCmChange(e.target.value)}
              className="mt-1 w-full rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-lg font-extrabold text-blue-800"
            />
          </div>

          {/* Quick Height Presets */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: '152 cm (UP Police F)', cm: '152' },
              { label: '157 cm (SSC GD F)', cm: '157' },
              { label: '168 cm (UP Police M)', cm: '168' },
              { label: '170 cm (SSC GD / Army)', cm: '170' }
            ].map((item) => (
              <button
                key={item.cm}
                type="button"
                onClick={() => handleCmChange(item.cm)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Chest Expansion & Weight/BMI */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Activity className="h-4 w-4 text-emerald-600" /> 2. Chest Expansion & Weight / BMI
            </h2>
            <span className="text-xs font-semibold text-slate-400">CM ↔ Inches</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600">Unexpanded Chest (cm)</label>
              <input
                type="number"
                step="0.5"
                value={chestUnexpCm}
                onChange={(e) => setChestUnexpCm(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900"
              />
              <span className="mt-1 block text-[11px] text-slate-500">
                = {unexpInches} inches
              </span>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600">Expanded Chest (cm)</label>
              <input
                type="number"
                step="0.5"
                value={chestExpCm}
                onChange={(e) => setChestExpCm(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900"
              />
              <span className="mt-1 block text-[11px] text-slate-500">
                = {expInches} inches
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600">Body Weight (kg)</label>
              <input
                type="number"
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900"
              />
            </div>
            <div className="flex flex-col justify-center rounded-xl bg-slate-50 px-4 py-2.5">
              <span className="text-[11px] font-semibold uppercase text-slate-500">Chest Expansion & BMI</span>
              <div className="mt-0.5 text-sm font-extrabold text-slate-900">
                +{expansionDiff} cm <span className="font-normal text-slate-400">|</span> BMI: {bmi}
              </div>
              <span className={`text-[11px] font-semibold ${expansionDiff >= 5 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {expansionDiff >= 5 ? 'Meets 5 cm expansion rule' : 'Min 5 cm expansion usually required'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Force-Wise Physical Eligibility Checker */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
          3. Force-Wise Physical Standard Test (PST) Eligibility Check
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Select your target force, gender, and category to check if your measurements above meet standard physical cut-offs.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs font-bold text-slate-700">Target Force / Exam</label>
            <select
              value={selectedForce}
              onChange={(e) => setSelectedForce(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
            >
              {FORCE_STANDARDS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Category</label>
            <select
              value={categoryGroup}
              onChange={(e) => setCategoryGroup(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
            >
              <option value="genObcSc">General / OBC / SC</option>
              <option value="st">Scheduled Tribe (ST)</option>
            </select>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs text-blue-900">
          <strong>Official Rule Note:</strong> {forceObj.note}
        </div>

        {/* Eligibility Result Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`rounded-xl border p-4 ${heightPass ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'}`}>
            <div className="text-xs font-bold uppercase text-slate-500">Height Check</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">
              Your: {numericHeightCm} cm <span className="text-xs font-medium text-slate-500">(Req: {req.minHeightCm} cm)</span>
            </div>
            <div className={`mt-1.5 flex items-center gap-1 text-xs font-bold ${heightPass ? 'text-emerald-700' : 'text-rose-700'}`}>
              {heightPass ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {heightPass ? 'Qualified' : `Short by ${(req.minHeightCm - numericHeightCm).toFixed(1)} cm`}
            </div>
          </div>

          {gender === 'male' ? (
            <div className={`rounded-xl border p-4 ${chestPass ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'}`}>
              <div className="text-xs font-bold uppercase text-slate-500">Chest Check</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">
                Your: {chestUnexpCm}–{chestExpCm} cm <span className="text-xs font-medium text-slate-500">(Req: {req.minChestUnexp}–{req.minChestExp} cm)</span>
              </div>
              <div className={`mt-1.5 flex items-center gap-1 text-xs font-bold ${chestPass ? 'text-emerald-700' : 'text-rose-700'}`}>
                {chestPass ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {chestPass ? 'Qualified' : 'Below Required Chest / Expansion'}
              </div>
            </div>
          ) : (
            <div className={`rounded-xl border p-4 ${weightPass ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'}`}>
              <div className="text-xs font-bold uppercase text-slate-500">Minimum Weight Check</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">
                Your: {weightKg} kg <span className="text-xs font-medium text-slate-500">(Req: {req.minWeightKg} kg)</span>
              </div>
              <div className={`mt-1.5 flex items-center gap-1 text-xs font-bold ${weightPass ? 'text-emerald-700' : 'text-rose-700'}`}>
                {weightPass ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {weightPass ? 'Qualified' : `Underweight by ${(req.minWeightKg - Number(weightKg)).toFixed(1)} kg`}
              </div>
            </div>
          )}

          <div className={`flex flex-col justify-center rounded-xl border p-4 text-center ${overallEligible ? 'border-emerald-300 bg-emerald-100/70' : 'border-amber-300 bg-amber-50'}`}>
            <div className="text-xs font-bold uppercase text-slate-600">Overall PST Status</div>
            <div className={`mt-1 text-base font-extrabold ${overallEligible ? 'text-emerald-900' : 'text-amber-900'}`}>
              {overallEligible ? 'Meets Standard Criteria' : 'Review Highlighted Metric'}
            </div>
          </div>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="UP Police, SSC GD, CAPF & Indian Army Physical Measurement Standards"
        overview="Defence and police recruitment boards measure candidate height in centimeters (cm) and chest expansion in centimeters during the Physical Standard Test (PST). Knowing your exact conversion from feet and inches to centimeters helps verify eligibility before applying."
        tableHeaders={['Force / Recruitment', 'Male Height (Gen/OBC/SC)', 'Male Height (ST)', 'Male Chest (cm)', 'Female Height (Gen/OBC/SC)']}
        tableRows={[
          ['UP Police Constable & SI', '168 cm (5 ft 6.1 in)', '160 cm (5 ft 3.0 in)', '79 – 84 cm', '152 cm (4 ft 11.8 in)'],
          ['SSC GD / BSF / CRPF / CISF', '170 cm (5 ft 6.9 in)', '162.5 cm (5 ft 4.0 in)', '80 – 85 cm', '157 cm (5 ft 1.8 in)'],
          ['Indian Army Agniveer (GD)', '169 cm (5 ft 6.5 in)', '162 cm (5 ft 3.8 in)', '77 – 82 cm', '162 cm (5 ft 3.8 in)'],
          ['Delhi Police Constable / SI', '170 cm (5 ft 6.9 in)', '165 cm (5 ft 5.0 in)', '81 – 85 cm', '157 cm (5 ft 1.8 in)']
        ]}
        faqs={[
          {
            q: 'How many centimeters is 5 feet 7 inches?',
            a: '5 feet 7 inches equals 67 inches, which converts to 170.18 cm (67 × 2.54)—meeting the 170 cm height standard for SSC GD, CAPF, and Delhi Police.'
          },
          {
            q: 'How is chest expansion measured in Police and Army recruitment?',
            a: 'First your normal unexpanded chest circumference is measured in centimeters, followed by maximum deep-breath expansion. Most forces require a minimum 5 cm difference between unexpanded and expanded measurements.'
          }
        ]}
      />
    </div>
  );
}