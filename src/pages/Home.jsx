import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Cropper from 'react-easy-crop';
import {
  Upload,
  Download,
  Sliders,
  CheckCircle2,
  UserCheck,
  PenTool,
  FileDown,
  Calculator,
  Sparkles,
  RefreshCw,
  Image as ImageIcon,
  Ruler,
  FileText,
  Files,
  GraduationCap,
  Shield,
  Crop,
  X
} from 'lucide-react';
import { EXAM_PRESETS } from '../data/examPresets';
import {
  loadImageFromFile,
  convertUnitToPixels,
  renderProcessedCanvas,
  compressCanvasToTargetKB
} from '../utils/imageEngine';
import AdBanner from '../components/AdBanner';
import SeoGuide from '../components/SeoGuide';
import ShareBar from '../components/ShareBar';

export default function Home({ defaultPresetId = 'ssc-cgl-chsl', customSeo = null }) {
  const [selectedPresetId, setSelectedPresetId] = useState(defaultPresetId);
  const [mode, setMode] = useState('photo'); // 'photo' | 'signature'
  const [sourceFile, setSourceFile] = useState(null);
  const [sourceDataUrl, setSourceDataUrl] = useState(null);
  const [loadedImg, setLoadedImg] = useState(null);
  const [origMeta, setOrigMeta] = useState(null);

  // Dimensions & Compression settings
  const [unit, setUnit] = useState('px'); // 'px' | 'cm' | 'mm'
  const [dpi, setDpi] = useState(200);
  const [widthInput, setWidthInput] = useState(276);
  const [heightInput, setHeightInput] = useState(354);
  const [minKB, setMinKB] = useState(20);
  const [maxKB, setMaxKB] = useState(50);
  const [fitMode, setFitMode] = useState('cover');

  // Interactive Cropper State
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [tempCroppedPixels, setTempCroppedPixels] = useState(null);
  const [appliedCropArea, setAppliedCropArea] = useState(null);

  // Name & Date of Photo (DOP)
  const [addDop, setAddDop] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [dopDate, setDopDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Output state
  const [result, setResult] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    setSelectedPresetId(defaultPresetId);
    applyPreset(defaultPresetId, 'photo');
  }, [defaultPresetId]);

  function applyPreset(presetId, targetMode) {
    const preset = EXAM_PRESETS.find((p) => p.id === presetId) || EXAM_PRESETS[0];
    const spec = targetMode === 'signature' ? preset.signature : preset.photo;
    setUnit('px');
    setDpi(spec.dpi || 200);
    setWidthInput(spec.width);
    setHeightInput(spec.height);
    setMinKB(spec.minKB);
    setMaxKB(spec.maxKB);
    if (targetMode === 'photo' && spec.dopRequired) {
      setAddDop(true);
    } else if (targetMode === 'signature') {
      setAddDop(false);
    }
  }

  const handlePresetChange = (e) => {
    const newId = e.target.value;
    setSelectedPresetId(newId);
    applyPreset(newId, mode);
    setAppliedCropArea(null);
  };

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    applyPreset(selectedPresetId, newMode);
    setAppliedCropArea(null);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const img = await loadImageFromFile(file);
      const objectUrl = URL.createObjectURL(file);
      setSourceFile(file);
      setSourceDataUrl(objectUrl);
      setLoadedImg(img);
      setAppliedCropArea(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setOrigMeta({
        name: file.name,
        sizeKB: Number((file.size / 1024).toFixed(2)),
        width: img.width,
        height: img.height
      });
    } catch (err) {
      alert('Please upload a valid JPG, PNG, or WebP image.');
    }
  };

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setTempCroppedPixels(croppedAreaPixels);
  }, []);

  const handleApplyCrop = () => {
    setAppliedCropArea(tempCroppedPixels);
    setCropModalOpen(false);
  };

  // Re-process automatically whenever image, crop, or parameters change
  useEffect(() => {
    if (!loadedImg) return;
    let active = true;

    async function process() {
      setProcessing(true);
      try {
        const pxW = convertUnitToPixels(widthInput, unit, dpi);
        const pxH = convertUnitToPixels(heightInput, unit, dpi);
        const canvas = renderProcessedCanvas(loadedImg, {
          targetWidth: pxW,
          targetHeight: pxH,
          fitMode,
          cropArea: appliedCropArea,
          addDop: mode === 'photo' ? addDop : false,
          candidateName,
          dopDate
        });
        const compressed = await compressCanvasToTargetKB(canvas, {
          minKB: Number(minKB) || 5,
          maxKB: Number(maxKB) || 50,
          format: 'image/jpeg'
        });
        if (active) setResult(compressed);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setProcessing(false);
      }
    }

    const timer = setTimeout(process, 180);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadedImg, widthInput, heightInput, unit, dpi, minKB, maxKB, fitMode, appliedCropArea, addDop, candidateName, dopDate, mode]);

  const activePreset = EXAM_PRESETS.find((p) => p.id === selectedPresetId) || EXAM_PRESETS[0];

  const pxW = Math.max(10, convertUnitToPixels(widthInput, unit, dpi));
  const pxH = Math.max(10, convertUnitToPixels(heightInput, unit, dpi));
  const effectivePhotoH = mode === 'photo' && addDop ? Math.round(pxH * 0.82) : pxH;
  const cropAspect = pxW / Math.max(10, effectivePhotoH);

  const pageTitle = customSeo?.title || 'FormSaathi - Exam Photo & Signature Resizer (20KB–50KB) + Name & Date';
  const pageDesc =
    customSeo?.metaDescription ||
    'Resize passport photo and signature for SSC, UPSC, IBPS, GATE, NEET & RRB forms. Add Name & Date of Photo (DOP) and compress to exact target KB online.';

  const coreTools = [
    {
      to: '/',
      title: 'Photo & Signature Resizer',
      desc: 'Resize & crop photo or signature for SSC, UPSC, IBPS, NEET & GATE with Name & Date (DOP) strip.',
      badge: 'Most Used',
      icon: ImageIcon,
      color: 'text-blue-600'
    },
    {
      to: '/physical-measurement',
      title: 'Height & Physical PST Converter',
      desc: 'Convert Height (Feet/Inch ↔ CM) & Chest and check UP Police, SSC GD & Army eligibility.',
      badge: 'Police / Army',
      icon: Shield,
      color: 'text-rose-600'
    },
    {
      to: '/signature-cleaner',
      title: 'Signature Background Cleaner',
      desc: 'Remove grey paper shadows from phone photos and sharpen black or blue ink strokes.',
      badge: 'Image Tool',
      icon: PenTool,
      color: 'text-sky-600'
    },
    {
      to: '/pdf-compressor',
      title: 'Marksheet PDF Compressor',
      desc: 'Shrink scanned marksheets and certificates to your exact target KB limit (e.g., 100KB–300KB).',
      badge: 'PDF Tool',
      icon: FileDown,
      color: 'text-emerald-600'
    },
    {
      to: '/jpg-to-pdf',
      title: 'JPG / PNG to PDF Converter',
      desc: 'Combine multiple document photos into a single A4 PDF with live page preview.',
      badge: 'PDF Tool',
      icon: FileText,
      color: 'text-teal-600'
    },
    {
      to: '/pdf-merger',
      title: 'Merge Multiple PDFs',
      desc: 'Join multiple certificates and academic marksheet PDFs into one master file.',
      badge: 'PDF Tool',
      icon: Files,
      color: 'text-green-600'
    },
    {
      to: '/dimension-converter',
      title: 'CM / MM to Pixel Converter',
      desc: 'Convert physical centimeters, millimeters, and inches into pixels at 100–300 DPI.',
      badge: 'Dimension',
      icon: Ruler,
      color: 'text-indigo-600'
    },
    {
      to: '/age-calculator',
      title: 'Exam Age Eligibility Calculator',
      desc: 'Calculate exact age on exam cut-off date with OBC, SC, ST, and PwBD relaxation.',
      badge: 'Calculator',
      icon: Calculator,
      color: 'text-amber-600'
    },
    {
      to: '/cgpa-to-percentage',
      title: 'CGPA to Percentage Converter',
      desc: 'Convert 10-point CGPA into exact percentage using CBSE, VTU, DU, and Mumbai Univ rules.',
      badge: 'Calculator',
      icon: GraduationCap,
      color: 'text-purple-600'
    }
  ];

  return (
    <div id="top-tool" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
      </Helmet>

      {/* Hero Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
          <Sparkles className="h-3.5 w-3.5" /> Private Browser-Side Processing
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {customSeo?.heading || 'Exam Photo & Signature Resizer'}
        </h1>
        <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
          {customSeo?.subheading ||
            'Crop, resize passport photos & signatures to exact KB limits, pixels, or cm/mm dimensions with instant Name & Date (DOP) strip.'}
        </p>
      </div>

      {/* Main Tool Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Controls Panel */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
          {/* Step 1: Exam Preset & Mode */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Select Exam Preset
              </label>
              <select
                value={selectedPresetId}
                onChange={handlePresetChange}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {EXAM_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.examName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Document Type
              </label>
              <div className="mt-1.5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('photo')}
                  className={`rounded-lg py-2 text-xs font-bold transition ${
                    mode === 'photo' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Passport Photo
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('signature')}
                  className={`rounded-lg py-2 text-xs font-bold transition ${
                    mode === 'signature' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Signature
                </button>
              </div>
            </div>
          </div>

          {/* Preset Rule Hint */}
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-800">
            <strong>Guideline:</strong> {activePreset.notes}
          </div>

          {/* Step 2: Upload Box + Crop Trigger */}
          <div className="space-y-2.5">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center transition hover:border-blue-500 hover:bg-blue-50/30">
              <Upload className="h-8 w-8 text-blue-600" />
              <span className="mt-2 text-sm font-bold text-slate-800">
                {sourceFile ? `Change File (${sourceFile.name})` : `Upload ${mode === 'photo' ? 'Passport Photo' : 'Signature Image'}`}
              </span>
              <span className="mt-1 text-xs text-slate-500">Supports JPG, JPEG, PNG, WebP (Max 25MB)</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>

            {loadedImg && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <span className="text-xs text-slate-600">
                  {appliedCropArea ? 'Custom face/signature crop applied' : 'Auto-centered framing active'}
                </span>
                <div className="flex items-center gap-2">
                  {appliedCropArea && (
                    <button
                      type="button"
                      onClick={() => setAppliedCropArea(null)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Reset Crop
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setCropModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Crop className="h-3.5 w-3.5" /> Adjust / Crop Area
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Dimensions & Target KB */}
          <div className="border-t border-slate-100 pt-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Sliders className="h-3.5 w-3.5 text-blue-600" /> Dimensions & File Size (KB)
              </span>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                <option value="px">Pixels (px)</option>
                <option value="cm">Centimeters (cm)</option>
                <option value="mm">Millimeters (mm)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="text-xs font-medium text-slate-600">Width ({unit})</label>
                <input
                  type="number"
                  step="any"
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Height ({unit})</label>
                <input
                  type="number"
                  step="any"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Min KB</label>
                <input
                  type="number"
                  value={minKB}
                  onChange={(e) => setMinKB(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Max Target KB</label>
                <input
                  type="number"
                  value={maxKB}
                  onChange={(e) => setMaxKB(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-blue-700"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-slate-600">Image Fit Mode</label>
                <select
                  value={fitMode}
                  disabled={Boolean(appliedCropArea)}
                  onChange={(e) => setFitMode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 disabled:opacity-50"
                >
                  <option value="cover">Smart Crop to Fill (Recommended)</option>
                  <option value="contain">Fit Full Image (With White Border)</option>
                  <option value="stretch">Exact Stretch</option>
                </select>
              </div>
              {unit !== 'px' && (
                <div>
                  <label className="text-xs font-medium text-slate-600">Resolution (DPI)</label>
                  <select
                    value={dpi}
                    onChange={(e) => setDpi(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <option value={100}>100 DPI</option>
                    <option value={200}>200 DPI (Standard Exam)</option>
                    <option value={300}>300 DPI (High Quality)</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Step 4: Name & Date of Photo (DOP) Strip */}
          {mode === 'photo' && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <label className="flex cursor-pointer items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <UserCheck className="h-4 w-4 text-blue-600" />
                  Add Name & Date of Photo (DOP) Strip
                </span>
                <input
                  type="checkbox"
                  checked={addDop}
                  onChange={(e) => setAddDop(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>

              {addDop && (
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-slate-600">Candidate Name</label>
                    <input
                      type="text"
                      placeholder="e.g., RAHUL KUMAR"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm uppercase"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">Date of Photo (DOP)</label>
                    <input
                      type="date"
                      value={dopDate}
                      onChange={(e) => setDopDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Live Preview & Download Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Live Output Preview
              </h2>
              {processing && (
                <span className="flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Optimizing...
                </span>
              )}
            </div>

            <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-100/70 p-4">
              {result ? (
                <img
                  src={result.url}
                  alt="Resized Output Preview"
                  className="max-h-64 rounded border border-slate-300 bg-white object-contain shadow-sm"
                />
              ) : (
                <div className="text-center text-xs text-slate-400">
                  Upload a photo or signature on the left to see instant resized preview here.
                </div>
              )}
            </div>

            {result && origMeta && (
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                <div>
                  <span className="text-slate-500">Original Size:</span>
                  <div className="font-bold text-slate-700">
                    {origMeta.sizeKB} KB ({origMeta.width}×{origMeta.height}px)
                  </div>
                </div>
                <div>
                  <span className="text-slate-500">Final Output:</span>
                  <div className="flex items-center gap-1 font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {result.sizeKB} KB ({result.width}×{result.height}px)
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <a
              href={result ? result.url : '#'}
              download={result ? `formsaathi_${mode}_${result.sizeKB}kb.jpg` : undefined}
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
              {result ? `Download Resized ${mode === 'photo' ? 'Photo' : 'Signature'} (${result.sizeKB} KB)` : 'Upload Image to Download'}
            </a>

            {result && (
              <ShareBar
                blob={result.blob}
                fileName={`formsaathi_${mode}_${result.sizeKB}kb.jpg`}
                title={`Resized Exam ${mode === 'photo' ? 'Photo' : 'Signature'}`}
              />
            )}
          </div>
        </div>
      </div>

      {/* Interactive Crop Modal */}
      {cropModalOpen && sourceDataUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <Crop className="h-4 w-4 text-blue-600" /> Frame Your {mode === 'photo' ? 'Face / Photo' : 'Signature'}
              </h3>
              <button
                type="button"
                onClick={() => setCropModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-80 w-full bg-slate-900">
              <Cropper
                image={sourceDataUrl}
                crop={crop}
                zoom={zoom}
                aspect={cropAspect}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            <div className="space-y-4 p-5">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>Zoom</span>
                  <span>{zoom.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="mt-1.5 w-full"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCropModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleApplyCrop}
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Apply Crop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <AdBanner />

      {/* Complete Exam Form Utility Suite — 9 Unique Core Tools in 3x3 Grid */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              Complete Exam Form Utility Suite
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              All essential photo, signature, PDF, physical PST, and calculator utilities in one place.
            </p>
          </div>
          <span className="text-xs font-semibold text-blue-600">
            {coreTools.length} Core Utilities
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                onClick={() => {
                  if (tool.to === '/') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className={`h-6 w-6 ${tool.color}`} />
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {tool.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SEO Content & Reference Table */}
      <SeoGuide
        title="Exam Photo & Signature Size Guidelines (SSC, UPSC, IBPS, GATE, NEET)"
        overview="Online government and entrance exam portals enforce strict validation on passport photograph and signature uploads. If your file exceeds the maximum KB limit or fails the exact pixel/centimeter aspect ratio, the portal rejects the upload. FormSaathi processes everything directly inside your browser so your personal photos never touch any external server."
        steps={[
          'Choose your target examination (such as SSC, UPSC, IBPS, RRB, or NTA NEET/JEE) from the preset dropdown, or select Custom Size.',
          'Switch between Passport Photo or Signature mode depending on the document you are preparing.',
          'Upload your JPG, PNG, or WebP file and click Adjust / Crop Area to frame your face or signature cleanly.',
          'Enable the Name & Date of Photo (DOP) toggle if your exam notification requires candidate name and date printed at the bottom.',
          'Verify the live preview and exact output file size in KB, then click Download or share directly.'
        ]}
        tableHeaders={['Exam Body', 'Photo Dimensions', 'Photo File Size', 'Signature Dimensions', 'Signature Size']}
        tableRows={[
          ['SSC (CGL, CHSL, MTS, GD)', '3.5 cm × 4.5 cm (276×354 px)', '20 KB – 50 KB', '4.0 cm × 2.0 cm (315×157 px)', '10 KB – 20 KB'],
          ['UPSC (IAS, NDA, CDS)', '350×350 px to 1000×1000 px', '20 KB – 300 KB', '350×350 px to 1000×1000 px', '20 KB – 300 KB'],
          ['IBPS / SBI (PO, Clerk)', '200 × 230 pixels', '20 KB – 50 KB', '140 × 60 pixels', '10 KB – 20 KB'],
          ['RRB (NTPC, ALP, Group D)', '3.5 cm × 4.5 cm (276×354 px)', '20 KB – 50 KB', '140 × 60 pixels', '10 KB – 40 KB'],
          ['NTA (NEET UG, JEE Main)', '3.5 cm × 4.5 cm (413×531 px)', '10 KB – 200 KB', '3.5 cm × 1.5 cm (350×150 px)', '4 KB – 30 KB']
        ]}
        faqs={[
          {
            q: 'Is my photo uploaded to any server when using FormSaathi?',
            a: 'No. All image cropping, resizing, Name & Date printing, and KB compression happen locally inside your web browser using HTML5 Canvas.'
          },
          {
            q: 'How do I add Name and Date of Photo (DOP) for SSC or UPSC forms?',
            a: 'Upload your photo, turn on the "Add Name & Date of Photo (DOP) Strip" switch, enter your full name in capital letters and the date the photo was taken, and download the generated JPEG.'
          },
          {
            q: 'What if my compressed photo is below the minimum 20KB requirement?',
            a: 'FormSaathi automatically pads the JPEG file structure cleanly so the output stays safely between your specified Min KB and Max Target KB range.'
          }
        ]}
      />
    </div>
  );
}