import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, Download, Files, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { mergePdfFiles } from '../utils/pdfEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';
import ShareBar from '../components/ShareBar';

export default function PdfMerger() {
  const [pdfFiles, setPdfFiles] = useState([]);
  const [merging, setMerging] = useState(false);
  const [result, setResult] = useState(null);

  const handleAddPdfs = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    setPdfFiles((prev) => [...prev, ...selected]);
    setResult(null);
  };

  const removePdf = (index) => {
    setPdfFiles((prev) => prev.filter((_, i) => i !== index));
    setResult(null);
  };

  const movePdf = (index, dir) => {
    const updated = [...pdfFiles];
    const target = index + dir;
    if (target < 0 || target >= updated.length) return;
    [updated[index], updated[target]] = [updated[target], updated[index]];
    setPdfFiles(updated);
    setResult(null);
  };

  const handleMerge = async () => {
    if (pdfFiles.length < 2) {
      alert('Please select at least 2 PDF files to merge.');
      return;
    }
    setMerging(true);
    try {
      const merged = await mergePdfFiles(pdfFiles);
      setResult(merged);
    } catch (err) {
      alert('Error merging PDFs. Make sure none of the files are password-protected.');
      console.error(err);
    } finally {
      setMerging(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>Merge Multiple PDF Files Online Free (No Watermark) - FormSaathi</title>
        <meta
          name="description"
          content="Combine multiple PDF certificates, marksheets, and application forms into a single PDF file securely inside your browser."
        />
      </Helmet>

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Files className="h-3.5 w-3.5" /> Offline-Safe PDF Combiner
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Merge Multiple PDF Files
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Join 10th, 12th, Graduation marksheets and category certificates into one master PDF without losing quality.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-7 text-center transition hover:border-emerald-500">
          <Upload className="h-8 w-8 text-emerald-600" />
          <span className="mt-2 text-sm font-bold text-slate-800">
            Add PDF Files to Merge
          </span>
          <span className="mt-1 text-xs text-slate-500">Select 2 or more PDF files</span>
          <input type="file" accept="application/pdf" multiple onChange={handleAddPdfs} className="hidden" />
        </label>

        {pdfFiles.length > 0 && (
          <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
            {pdfFiles.map((file, idx) => (
              <li key={idx} className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="truncate font-semibold text-slate-800">
                  {idx + 1}. {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => movePdf(idx, -1)}
                    disabled={idx === 0}
                    className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePdf(idx, 1)}
                    disabled={idx === pdfFiles.length - 1}
                    className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removePdf(idx)}
                    className="rounded p-1 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          disabled={pdfFiles.length < 2 || merging}
          onClick={handleMerge}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition ${
            pdfFiles.length >= 2 && !merging ? 'bg-emerald-600 hover:bg-emerald-700' : 'cursor-not-allowed bg-slate-300'
          }`}
        >
          <Files className="h-4 w-4" />
          {merging ? 'Merging PDFs...' : `Merge ${pdfFiles.length} PDF Files`}
        </button>

        {result && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-xs text-slate-700">
                <strong className="text-sm text-emerald-900">Merged PDF Ready!</strong> ({result.pageCount} Total Pages, {result.sizeKB} KB)
              </div>
              <a
                href={result.url}
                download={`merged_documents_${result.pageCount}pages.pdf`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" /> Download Merged PDF
              </a>
            </div>

            <ShareBar
              blob={result.blob}
              fileName={`merged_documents_${result.pageCount}pages.pdf`}
              title="Merged PDF Document"
            />
          </div>
        )}
      </div>

      <AdBanner />

      <SeoGuide
        title="Merge PDF Documents for Document Verification & Counselling"
        overview="Document verification portals frequently require all academic transcripts or experience letters combined into a single PDF dossier. FormSaathi preserves original vector text and page formatting locally without uploading sensitive certificates."
        steps={[
          'Upload two or more PDF files using the selector above.',
          'Arrange the PDFs in the required order using the Up and Down buttons.',
          'Click Merge PDF Files and download or share the combined document.'
        ]}
      />
    </div>
  );
}