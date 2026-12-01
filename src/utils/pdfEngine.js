import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Configure PDF.js worker via Vite asset URL
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Convert multiple JPG/PNG image files into a single PDF
 */
export async function imagesToPdf(imageFiles, pageSizeMode = 'a4') {
  const pdfDoc = await PDFDocument.create();

  for (const file of imageFiles) {
    const arrayBuffer = await file.arrayBuffer();
    let embeddedImage;

    if (file.type === 'image/png') {
      embeddedImage = await pdfDoc.embedPng(arrayBuffer);
    } else {
      // Convert non-JPG/PNG (like WebP) via canvas to JPG first
      const jpgBuffer = await fileToJpegBuffer(file);
      embeddedImage = await pdfDoc.embedJpg(jpgBuffer);
    }

    const imgDims = embeddedImage.scale(1);

    if (pageSizeMode === 'fit') {
      const page = pdfDoc.addPage([imgDims.width, imgDims.height]);
      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width: imgDims.width,
        height: imgDims.height
      });
    } else {
      // Standard A4 Portrait (595.28 x 841.89 pts) with 28pt margin
      const a4Width = 595.28;
      const a4Height = 841.89;
      const margin = 28;
      const maxW = a4Width - margin * 2;
      const maxH = a4Height - margin * 2;

      const scale = Math.min(maxW / imgDims.width, maxH / imgDims.height, 1);
      const drawW = imgDims.width * scale;
      const drawH = imgDims.height * scale;

      const page = pdfDoc.addPage([a4Width, a4Height]);
      page.drawImage(embeddedImage, {
        x: (a4Width - drawW) / 2,
        y: (a4Height - drawH) / 2,
        width: drawW,
        height: drawH
      });
    }
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeKB: Number((blob.size / 1024).toFixed(2)),
    pageCount: pdfDoc.getPageCount()
  };
}

/**
 * Merge multiple PDF files into one PDF
 */
export async function mergePdfFiles(pdfFiles) {
  const mergedPdf = await PDFDocument.create();

  for (const file of pdfFiles) {
    const arrayBuffer = await file.arrayBuffer();
    const donorPdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
    const copiedPages = await mergedPdf.copyPages(donorPdf, donorPdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedBytes = await mergedPdf.save();
  const blob = new Blob([mergedBytes], { type: 'application/pdf' });
  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeKB: Number((blob.size / 1024).toFixed(2)),
    pageCount: mergedPdf.getPageCount()
  };
}

/**
 * Compress a PDF by rendering pages at controlled DPI/scale and JPEG quality
 * Ideal for Marksheets, Caste/Domicile Certificates (target 100KB - 300KB)
 */
export async function compressPdfFile(pdfFile, options = {}) {
  const {
    quality = 0.65, // 0.3 (High compression) to 0.85 (Light compression)
    scale = 1.35,   // Render resolution multiplier
    onProgress = null
  } = options;

  const arrayBuffer = await pdfFile.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const sourcePdf = await loadingTask.promise;
  const totalPages = sourcePdf.numPages;

  const outPdf = await PDFDocument.create();

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    if (onProgress) {
      onProgress(Math.round(((pageNum - 1) / totalPages) * 100));
    }

    const page = await sourcePdf.getPage(pageNum);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport }).promise;

    const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
    const jpegBytes = await fetch(jpegDataUrl).then((r) => r.arrayBuffer());
    const embeddedJpg = await outPdf.embedJpg(jpegBytes);

    // Keep original PDF point dimensions
    const origViewport = page.getViewport({ scale: 1 });
    const newPage = outPdf.addPage([origViewport.width, origViewport.height]);
    newPage.drawImage(embeddedJpg, {
      x: 0,
      y: 0,
      width: origViewport.width,
      height: origViewport.height
    });
  }

  if (onProgress) onProgress(100);

  const compressedBytes = await outPdf.save();
  const blob = new Blob([compressedBytes], { type: 'application/pdf' });

  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeKB: Number((blob.size / 1024).toFixed(2)),
    pageCount: totalPages
  };
}

function fileToJpegBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        canvas.toBlob(
          async (blob) => {
            if (!blob) return reject(new Error('Image conversion failed'));
            resolve(await blob.arrayBuffer());
          },
          'image/jpeg',
          0.92
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}