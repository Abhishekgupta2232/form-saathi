import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Ruler, ArrowRightLeft } from 'lucide-react';
import { convertUnitToPixels, convertPixelsToUnit } from '../utils/imageEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';

export default function DimensionConverter() {
  const [unit, setUnit] = useState('cm');
  const [dpi, setDpi] = useState(200);
  const [widthVal, setWidthVal] = useState(3.5);
  const [heightVal, setHeightVal] = useState(4.5);

  const pxWidth = convertUnitToPixels(widthVal, unit, dpi);
  const pxHeight = convertUnitToPixels(heightVal, unit, dpi);

  const applyCommonPreset = (w, h, u, d) => {
    setWidthVal(w);
    setHeightVal(h);
    setUnit(u);
    setDpi(d);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>CM / MM / Inches to Pixels Converter (with DPI) - FormSaathi</title>
        <meta
          name="description"
          content="Convert 3.5cm x 4.5cm, 4cm x 2cm, millimeters, and inches into exact pixels at 100, 200, or 300 DPI for online exam forms."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <Ruler className="h-3.5 w-3.5" /> Physical Unit to Pixel Calculator
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          CM / MM / Inches to Pixel Dimension Converter
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Calculate exact pixel width and height from physical measurements (cm, mm, inches) based on DPI resolution.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {/* Quick Common Exam Buttons */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyCommonPreset(3.5, 4.5, 'cm', 200)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50"
          >
            3.5 × 4.5 cm (200 DPI)
          </button>
          <button
            type="button"
            onClick={() => applyCommonPreset(4.0, 2.0, 'cm', 200)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50"
          >
            4.0 × 2.0 cm Signature (200 DPI)
          </button>
          <button
            type="button"
            onClick={() => applyCommonPreset(35, 45, 'mm', 300)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50"
          >
            35 × 45 mm (300 DPI)
          </button>
          <button
            type="button"
            onClick={() => applyCommonPreset(2, 2, 'in', 300)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50"
          >
            2 × 2 Inch Visa/Passport (300 DPI)
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div>
            <label className="text-xs font-bold text-slate-600">Width</label>
            <input
              type="number"
              step="any"
              value={widthVal}
              onChange={(e) => setWidthVal(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600">Height</label>
            <input
              type="number"
              step="any"
              value={heightVal}
              onChange={(e) => setHeightVal(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600">Input Unit</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold"
            >
              <option value="cm">Centimeters (cm)</option>
              <option value="mm">Millimeters (mm)</option>
              <option value="in">Inches (in)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600">DPI Resolution</label>
            <select
              value={dpi}
              onChange={(e) => setDpi(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold"
            >
              <option value={72}>72 DPI (Web)</option>
              <option value={100}>100 DPI</option>
              <option value={150}>150 DPI</option>
              <option value={200}>200 DPI (Exam Standard)</option>
              <option value={300}>300 DPI (Print Quality)</option>
            </select>
          </div>
        </div>

        {/* Result Box */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            <ArrowRightLeft className="h-4 w-4" /> Exact Pixel Dimensions at {dpi} DPI
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {pxWidth} × {pxHeight} <span className="text-lg font-semibold text-slate-500">pixels</span>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Equivalent in Inches: {convertPixelsToUnit(pxWidth, 'in', dpi)} in × {convertPixelsToUnit(pxHeight, 'in', dpi)} in
          </p>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="Formula to Convert Centimeters (CM) & Millimeters (MM) to Pixels"
        overview="Exam notifications often specify photo dimensions in centimeters (like 3.5 cm × 4.5 cm) while image editors ask for pixels. The exact pixel count depends on Dots Per Inch (DPI)."
        tableHeaders={['Physical Size', 'At 100 DPI', 'At 200 DPI (Standard)', 'At 300 DPI (High Res)']}
        tableRows={[
          ['3.5 cm × 4.5 cm (Passport Photo)', '138 × 177 px', '276 × 354 px', '413 × 531 px'],
          ['4.0 cm × 2.0 cm (SSC Signature)', '157 × 79 px', '315 × 157 px', '472 × 236 px'],
          ['3.5 cm × 1.5 cm (NTA Signature)', '138 × 59 px', '276 × 118 px', '413 × 177 px'],
          ['2.0 in × 2.0 in (US/Indian Visa)', '200 × 200 px', '400 × 400 px', '600 × 600 px']
        ]}
      />
    </div>
  );
}