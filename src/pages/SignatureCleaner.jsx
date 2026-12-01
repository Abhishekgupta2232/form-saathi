import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, Download, PenTool, Sliders } from 'lucide-react';
import {
  loadImageFromFile,
  cleanSignatureImage,
  compressCanvasToTargetKB
} from '../utils/imageEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';
import ShareBar from '../components/ShareBar';

export default function SignatureCleaner() {
  const [loadedImg, setLoadedImg] = useState(null);
  const [fileName, setFileName] = useState('');
  const [threshold, setThreshold] = useState(165);
  const [inkColor, setInkColor] = useState('black');
  const [maxKB, setMaxKB] = useState(20);
  const [result, setResult] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = await loadImageFromFile(file);
    setFileName(file.name);
    setLoadedImg(img);
  };

  useEffect(() => {
    if (!loadedImg) return;
    let active = true;

    async function processSig() {
      const cleanedCanvas = cleanSignatureImage(loadedImg, {
        threshold: Number(threshold),
        inkColor
      });
      const compressed = await compressCanvasToTargetKB(cleanedCanvas, {
        minKB: 5,
        maxKB: Number(maxKB) || 20,
        format: 'image/jpeg'
      });
      if (active) setResult(compressed);
    }

    const timer = setTimeout(processSig, 120);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadedImg, threshold, inkColor, maxKB]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>Signature Background Cleaner & Ink Enhancer Online - FormSaathi</title>
        <meta
          name="description"
          content="Convert phone camera signature photo into crisp white background and dark black or blue ink for SSC, UPSC, IBPS, and bank forms."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <PenTool className="h-3.5 w-3.5" /> Scanner-Quality Signature Tool
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Signature Background Cleaner & Contrast Enhancer
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Turn mobile-clicked signature photos with grey shadows into pure white background and crisp black/blue ink under 20KB.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center hover:border-blue-500">
            <Upload className="h-8 w-8 text-blue-600" />
            <span className="mt-2 text-sm font-bold text-slate-800">
              {fileName ? `Loaded: ${fileName}` : 'Upload Signature Photo'}
            </span>
            <span className="mt-1 text-xs text-slate-500">Sign on plain white paper and click a clear photo</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1">
                  <Sliders className="h-3.5 w-3.5 text-blue-600" /> Background Whitening Threshold
                </span>
                <span className="text-blue-600">{threshold}</span>
              </div>
              <input
                type="range"
                min="90"
                max="235"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="mt-2 w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>Keep Faint Strokes</span>
                <span>Remove Dark Shadows</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700">Output Ink Color</label>
                <select
                  value={inkColor}
                  onChange={(e) => setInkColor(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                >
                  <option value="black">Deep Black Ink (Recommended)</option>
                  <option value="blue">Royal Blue Ink</option>
                  <option value="original">Keep Original Ink</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Max File Size (KB)</label>
                <input
                  type="number"
                  value={maxKB}
                  onChange={(e) => setMaxKB(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Cleaned Signature Preview
            </h2>
            <div className="mt-4 flex min-h-[210px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 p-4">
              {result ? (
                <img src={result.url} alt="Cleaned Signature" className="max-h-48 rounded border bg-white object-contain shadow-sm" />
              ) : (
                <span className="text-xs text-slate-400">Upload your signature to clean background</span>
              )}
            </div>
            {result && (
              <p className="mt-3 text-center text-xs font-semibold text-emerald-700">
                Cleaned Output Size: {result.sizeKB} KB ({result.width}×{result.height} px)
              </p>
            )}
          </div>

          <div className="mt-6">
            <a
              href={result ? result.url : '#'}
              download={result ? `clean_signature_${result.sizeKB}kb.jpg` : undefined}
              onClick={(e) => {
                if (!result) e.preventDefault();
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition ${
                result ? 'bg-blue-600 hover:bg-blue-700' : 'cursor-not-allowed bg-slate-300'
              }`}
            >
              <Download className="h-4 w-4" />
              {result ? `Download Clean Signature (${result.sizeKB} KB)` : 'Upload Signature First'}
            </a>

            {result && (
              <ShareBar
                blob={result.blob}
                fileName={`clean_signature_${result.sizeKB}kb.jpg`}
                title="Cleaned Exam Signature"
              />
            )}
          </div>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="How to Clean Signature Photo Taken from Mobile Camera"
        overview="When you capture your signature using a smartphone camera, uneven room lighting often turns white paper grey or yellowish—leading to rejection on SSC, IBPS, and UPSC portals. Our threshold contrast filter turns the paper background pure white (#FFFFFF) while darkening your ink strokes."
        steps={[
          'Sign with a black or blue ballpoint/gel pen on unruled white paper.',
          'Crop tightly around your signature and upload the image above.',
          'Adjust the Background Whitening Threshold slider until all paper shadows disappear without breaking thin pen lines.',
          'Set your target KB limit (usually 10KB–20KB) and download the crisp JPEG.'
        ]}
        faqs={[
          {
            q: 'Should I choose Black Ink or Blue Ink for government exams?',
            a: 'Most exams including IBPS, SBI, and SSC explicitly prefer black ink signatures on white paper. Always check your exam notification.'
          }
        ]}
      />
    </div>
  );
}