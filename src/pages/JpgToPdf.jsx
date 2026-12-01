import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Upload,
  Download,
  FileText,
  Trash2,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  CheckCircle2,
  Eye
} from 'lucide-react';
import { imagesToPdf } from '../utils/pdfEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';
import ShareBar from '../components/ShareBar';

export default function JpgToPdf() {
  const [items, setItems] = useState([]); // [{ id, file, thumbUrl }]
  const [pageSizeMode, setPageSizeMode] = useState('a4'); // 'a4' | 'fit'
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);

  const handleAddImages = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const newEntries = selected.map((file, i) => ({
      id: `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 7)}`,
      file,
      thumbUrl: URL.createObjectURL(file)
    }));

    setItems((prev) => [...prev, ...newEntries]);
    e.target.value = '';
  };

  const removeFile = (index) => {
    setItems((prev) => {
      const target = prev[index];
      if (target?.thumbUrl) URL.revokeObjectURL(target.thumbUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const moveFile = (index, direction) => {
    const updated = [...items];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= updated.length) return;
    [updated[index], updated[targetIdx]] = [updated[targetIdx], updated[index]];
    setItems(updated);
  };

  // Auto-generate live PDF preview whenever images or page layout changes
  useEffect(() => {
    if (items.length === 0) {
      setResult(null);
      return;
    }

    let active = true;
    let generatedUrl = null;

    async function buildLivePdf() {
      setGenerating(true);
      try {
        const rawFiles = items.map((entry) => entry.file);
        const pdfOut = await imagesToPdf(rawFiles, pageSizeMode);
        generatedUrl = pdfOut.url;
        if (active) {
          setResult(pdfOut);
        } else if (generatedUrl) {
          URL.revokeObjectURL(generatedUrl);
        }
      } catch (err) {
        console.error('Live PDF preview error:', err);
      } finally {
        if (active) setGenerating(false);
      }
    }

    const timer = setTimeout(buildLivePdf, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [items, pageSizeMode]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>JPG / PNG to PDF Converter Online with Live Preview - FormSaathi</title>
        <meta
          name="description"
          content="Convert multiple JPG, JPEG, or PNG photos of marksheets and certificates into a single A4 PDF file with live side-by-side preview free in your browser."
        />
      </Helmet>

      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <FileText className="h-3.5 w-3.5" /> Multi-Image to PDF Tool
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          JPG / PNG to PDF Converter
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Combine front and back photos of ID cards, marksheets, or certificates into a single clean PDF and inspect the live preview before downloading.
        </p>
      </div>

      {/* Main Split Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Panel: Upload & Reorder */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-7 text-center transition hover:border-blue-500 hover:bg-blue-50/30">
            <Upload className="h-8 w-8 text-blue-600" />
            <span className="mt-2 text-sm font-bold text-slate-800">
              {items.length > 0 ? 'Add More Images (JPG, PNG, WebP)' : 'Select One or Multiple Images (JPG, PNG, WebP)'}
            </span>
            <span className="mt-1 text-xs text-slate-500">
              Reorder pages anytime — the live PDF preview updates automatically
            </span>
            <input type="file" accept="image/*" multiple onChange={handleAddImages} className="hidden" />
          </label>

          {items.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Selected Images ({items.length})
                </span>
                <select
                  value={pageSizeMode}
                  onChange={(e) => setPageSizeMode(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
                >
                  <option value="a4">Standard A4 Page (Recommended)</option>
                  <option value="fit">Fit Page to Original Image Size</option>
                </select>
              </div>

              <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
                {items.map((item, idx) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.thumbUrl}
                        alt={`Page ${idx + 1}`}
                        className="h-10 w-10 shrink-0 rounded border border-slate-300 bg-white object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate font-bold text-slate-800">
                          Page {idx + 1}: {item.file.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {(item.file.size / 1024).toFixed(1)} KB
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveFile(idx, -1)}
                        disabled={idx === 0}
                        className="rounded p-1.5 text-slate-600 hover:bg-slate-200 disabled:opacity-30"
                        title="Move Page Up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveFile(idx, 1)}
                        disabled={idx === items.length - 1}
                        className="rounded p-1.5 text-slate-600 hover:bg-slate-200 disabled:opacity-30"
                        title="Move Page Down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="rounded p-1.5 text-rose-600 hover:bg-rose-50"
                        title="Remove Page"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Panel: Live PDF Preview & Download */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-slate-700">
                <Eye className="h-4 w-4 text-blue-600" /> Live PDF Preview
              </h2>
              {generating && (
                <span className="flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Building PDF...
                </span>
              )}
            </div>

            <div className="mt-4 flex h-[380px] flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100/80">
              {result ? (
                <iframe
                  src={`${result.url}#toolbar=0&navpanes=0&view=FitH`}
                  title="Generated PDF Preview"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="px-6 text-center text-xs text-slate-400">
                  Upload one or more JPG/PNG images on the left to see your live formatted PDF pages here before downloading.
                </div>
              )}
            </div>

            {result && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Ready ({result.pageCount} {result.pageCount === 1 ? 'Page' : 'Pages'})
                </span>
                <span className="font-bold text-slate-700">
                  Final Size: {result.sizeKB} KB
                </span>
              </div>
            )}
          </div>

          <div className="mt-5">
            <a
              href={result ? result.url : '#'}
              download={result ? `formsaathi_documents_${result.pageCount}pages.pdf` : undefined}
              onClick={(e) => {
                if (!result) e.preventDefault();
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition ${
                result
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'cursor-not-allowed bg-slate-300'
              }`}
            >
              <Download className="h-4 w-4" />
              {result ? `Download PDF (${result.sizeKB} KB)` : 'Select Images to Generate PDF'}
            </a>

            {result && (
              <ShareBar
                blob={result.blob}
                fileName={`formsaathi_documents_${result.pageCount}pages.pdf`}
                title="Converted PDF Document"
              />
            )}
          </div>
        </div>
      </div>

      <AdBanner />

      <SeoGuide
        title="How to Combine Front & Back Document Photos into One PDF"
        overview="When applying for government exams or scholarship portals, you often need to upload both sides of an Aadhaar card, caste certificate, or multiple semester marksheets as a single PDF. FormSaathi builds the PDF locally on your device with zero watermark."
        steps={[
          'Click the upload box and select all JPG, PNG, or WebP images you want to include.',
          'Use the Up/Down arrows to arrange pages in the exact sequence needed while watching the live PDF preview on the right.',
          'Choose Standard A4 Page layout (or Fit Page to Original Image Size) and click Download PDF.'
        ]}
      />
    </div>
  );
}