import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, Download, FileDown, RefreshCw, CheckCircle2, Eye } from 'lucide-react';
import { compressPdfFile } from '../utils/pdfEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';
import ShareBar from '../components/ShareBar';

export default function PdfCompressor() {
  const [pdfFile, setPdfFile] = useState(null);
  const [origSizeKB, setOrigSizeKB] = useState(0);
  const [mode, setMode] = useState('target'); // 'target' | 'preset'
  const [targetMaxKB, setTargetMaxKB] = useState(200);
  const [level, setLevel] = useState('balanced');
  const [statusText, setStatusText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);

  const levelSettings = {
    extreme: { quality: 0.42, scale: 1.05, label: 'High Compression (Under 100KB–150KB)' },
    balanced: { quality: 0.62, scale: 1.3, label: 'Balanced Quality (Recommended for Marksheets)' },
    light: { quality: 0.8, scale: 1.55, label: 'Light Compression (Sharp Print Quality)' }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfFile(file);
    setOrigSizeKB(Number((file.size / 1024).toFixed(2)));
    setResult(null);
    setStatusText('');
  };

  const handleCompress = async () => {
    if (!pdfFile) return;
    setProcessing(true);
    setResult(null);

    try {
      if (mode === 'preset') {
        const cfg = levelSettings[level];
        const out = await compressPdfFile(pdfFile, {
          quality: cfg.quality,
          scale: cfg.scale,
          onProgress: (p) => setStatusText(`Compressing pages... ${p}%`)
        });
        setResult(out);
      } else {
        const goalKB = Math.max(30, Number(targetMaxKB) || 200);
        const ladder = [
          { quality: 0.72, scale: 1.4 },
          { quality: 0.55, scale: 1.2 },
          { quality: 0.4, scale: 1.0 },
          { quality: 0.28, scale: 0.85 },
          { quality: 0.2, scale: 0.72 }
        ];

        let bestOutput = null;
        for (let step = 0; step < ladder.length; step++) {
          const attempt = ladder[step];
          const out = await compressPdfFile(pdfFile, {
            quality: attempt.quality,
            scale: attempt.scale,
            onProgress: (p) => setStatusText(`Pass ${step + 1}/${ladder.length} (${p}%) — Targeting ≤ ${goalKB} KB...`)
          });
          bestOutput = out;
          if (out.sizeKB <= goalKB) {
            break;
          }
        }
        setResult(bestOutput);
      }
    } catch (err) {
      alert('Could not compress this PDF. Please ensure it is not password-protected.');
      console.error(err);
    } finally {
      setProcessing(false);
      setStatusText('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>Marksheet & Certificate PDF Compressor (Exact Target KB) - FormSaathi</title>
        <meta
          name="description"
          content="Compress 10th/12th marksheet, caste, income, and domicile certificate PDF files under exact target KB (100KB, 200KB, 300KB) with live preview."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <FileDown className="h-3.5 w-3.5" /> Exact Target KB PDF Optimizer
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Marksheet & Certificate PDF Compressor
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Compress scanned marksheets and certificates to fit exact 100KB–300KB exam upload limits and verify readability in the live preview.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-emerald-500">
            <Upload className="h-8 w-8 text-emerald-600" />
            <span className="mt-2 text-sm font-bold text-slate-800">
              {pdfFile ? `${pdfFile.name} (${origSizeKB} KB)` : 'Select PDF File to Compress'}
            </span>
            <span className="mt-1 text-xs text-slate-500">Processed locally inside your browser</span>
            <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
          </label>

          {/* Compression Mode Tabs */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Compression Mode
            </label>
            <div className="mt-1.5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setMode('target')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'target' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                Exact Target Max KB
              </button>
              <button
                type="button"
                onClick={() => setMode('preset')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'preset' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                Quality Presets
              </button>
            </div>
          </div>

          {mode === 'target' ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <label className="block text-xs font-bold text-slate-700">
                Target Maximum File Size (KB)
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <input
                  type="number"
                  min="30"
                  max="5000"
                  value={targetMaxKB}
                  onChange={(e) => setTargetMaxKB(e.target.value)}
                  className="w-36 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-extrabold text-emerald-700"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[100, 150, 200, 300, 500].map((kb) => (
                    <button
                      key={kb}
                      type="button"
                      onClick={() => setTargetMaxKB(kb)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                        Number(targetMaxKB) === kb
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {kb} KB
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {Object.entries(levelSettings).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLevel(key)}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    level === key
                      ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-extrabold uppercase">{key}</div>
                  <div className="mt-1 text-xs text-slate-600">{item.label}</div>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            disabled={!pdfFile || processing}
            onClick={handleCompress}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition ${
              pdfFile && !processing ? 'bg-emerald-600 hover:bg-emerald-700' : 'cursor-not-allowed bg-slate-300'
            }`}
          >
            {processing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> {statusText || 'Compressing PDF...'}
              </>
            ) : (
              <>
                <FileDown className="h-4 w-4" /> Compress PDF Now
              </>
            )}
          </button>
        </div>

        {/* Right Live PDF Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-slate-700">
                <Eye className="h-4 w-4 text-emerald-600" /> Compressed PDF Preview
              </h2>
            </div>

            <div className="mt-4 flex h-[340px] flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100/80">
              {result ? (
                <iframe
                  src={`${result.url}#toolbar=0&navpanes=0&view=FitH`}
                  title="Compressed PDF Preview"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="px-6 text-center text-xs text-slate-400">
                  Select a PDF and click Compress PDF Now to verify text clarity and final KB size here.
                </div>
              )}
            </div>

            {result && (
              <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> {result.pageCount} {result.pageCount === 1 ? 'Page' : 'Pages'}
                  </span>
                  <span className="font-bold text-slate-800">
                    {origSizeKB} KB → <span className="text-emerald-700">{result.sizeKB} KB</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5">
            <a
              href={result ? result.url : '#'}
              download={result ? `compressed_${pdfFile.name}` : undefined}
              onClick={(e) => {
                if (!result) e.preventDefault();
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition ${
                result ? 'bg-emerald-600 hover:bg-emerald-700' : 'cursor-not-allowed bg-slate-300'
              }`}
            >
              <Download className="h-4 w-4" />
              {result ? `Download Compressed PDF (${result.sizeKB} KB)` : 'Compress PDF to Download'}
            </a>

            {result && (
              <ShareBar
                blob={result.blob}
                fileName={`compressed_${pdfFile.name}`}
                title="Compressed PDF Certificate"
              />
            )}
          </div>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="How to Compress Marksheet & Certificate PDF for Exam Portals"
        overview="Most counselling and recruitment portals (like JoSAA, NEET, UPSC DAF, and State PSC) cap PDF certificate uploads between 100KB and 300KB. FormSaathi iteratively optimizes scanned pages locally inside your browser to meet your target KB limit while keeping roll numbers and seals readable."
        steps={[
          'Upload your scanned marksheet, caste certificate, or EWS/NCL PDF.',
          'Enter your portal maximum KB limit (for example 100 KB, 200 KB, or 300 KB).',
          'Click Compress PDF Now, inspect text sharpness in the live preview, and download.'
        ]}
      />
    </div>
  );
}