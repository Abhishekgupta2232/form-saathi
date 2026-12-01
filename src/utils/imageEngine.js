/**
 * Core Client-Side Image Processing Engine
 * Supports: Custom Crop Coordinates, Exact Pixel Resize, CM/MM/Inch to Pixel Conversion,
 * Name & Date of Photo (DOP) Strip, Signature Background Cleaner,
 * and Binary-Search Target KB Compression.
 */

export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image file.'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

export function convertUnitToPixels(value, unit, dpi = 200) {
  const num = parseFloat(value) || 0;
  if (unit === 'px') return Math.round(num);
  if (unit === 'cm') return Math.round((num * dpi) / 2.54);
  if (unit === 'mm') return Math.round((num * dpi) / 25.4);
  if (unit === 'in') return Math.round(num * dpi);
  return Math.round(num);
}

export function convertPixelsToUnit(pixels, unit, dpi = 200) {
  const px = parseFloat(pixels) || 0;
  if (unit === 'px') return Math.round(px);
  if (unit === 'cm') return Number(((px * 2.54) / dpi).toFixed(2));
  if (unit === 'mm') return Number(((px * 25.4) / dpi).toFixed(1));
  if (unit === 'in') return Number((px / dpi).toFixed(2));
  return Math.round(px);
}

/**
 * Renders resized image with optional interactive crop box & Name & Date (DOP) footer strip
 */
export function renderProcessedCanvas(img, options) {
  const {
    targetWidth,
    targetHeight,
    fitMode = 'cover', // 'cover' | 'contain' | 'stretch'
    cropArea = null,     // { x, y, width, height } in source image pixels
    addDop = false,
    candidateName = '',
    dopDate = '',
    bgColor = '#ffffff'
  } = options;

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(10, Math.round(targetWidth));
  canvas.height = Math.max(10, Math.round(targetHeight));
  const ctx = canvas.getContext('2d');

  // Fill background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Reserve bottom 18% height if Name & Date strip is enabled
  const stripHeight = addDop && (candidateName.trim() || dopDate.trim())
    ? Math.max(26, Math.round(canvas.height * 0.18))
    : 0;
  const photoAreaHeight = canvas.height - stripHeight;

  // Source region (either user-selected cropArea or full image)
  const sx = cropArea ? cropArea.x : 0;
  const sy = cropArea ? cropArea.y : 0;
  const sWidth = cropArea ? cropArea.width : img.width;
  const sHeight = cropArea ? cropArea.height : img.height;

  // Draw cropped/full image onto photo area
  if (cropArea || fitMode === 'stretch') {
    ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, canvas.width, photoAreaHeight);
  } else if (fitMode === 'contain') {
    const scale = Math.min(canvas.width / sWidth, photoAreaHeight / sHeight);
    const drawW = sWidth * scale;
    const drawH = sHeight * scale;
    const offsetX = (canvas.width - drawW) / 2;
    const offsetY = (photoAreaHeight - drawH) / 2;
    ctx.drawImage(img, sx, sy, sWidth, sHeight, offsetX, offsetY, drawW, drawH);
  } else {
    // 'cover' (center crop without distortion)
    const scale = Math.max(canvas.width / sWidth, photoAreaHeight / sHeight);
    const drawW = sWidth * scale;
    const drawH = sHeight * scale;
    const offsetX = (canvas.width - drawW) / 2;
    const offsetY = (photoAreaHeight - drawH) / 2;
    ctx.drawImage(img, sx, sy, sWidth, sHeight, offsetX, offsetY, drawW, drawH);
  }

  // Draw Name & DOP Strip at bottom
  if (stripHeight > 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, photoAreaHeight, canvas.width, stripHeight);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, photoAreaHeight);
    ctx.lineTo(canvas.width, photoAreaHeight);
    ctx.stroke();

    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const cleanName = candidateName.trim().toUpperCase();
    const cleanDate = dopDate ? `DOP: ${formatDateDDMMYYYY(dopDate)}` : '';

    if (cleanName && cleanDate) {
      const fontSize = Math.max(9, Math.floor(stripHeight * 0.34));
      ctx.font = `700 ${fontSize}px Arial, sans-serif`;
      ctx.fillText(cleanName, canvas.width / 2, photoAreaHeight + stripHeight * 0.32, canvas.width - 8);
      ctx.font = `600 ${Math.max(8, fontSize - 1)}px Arial, sans-serif`;
      ctx.fillText(cleanDate, canvas.width / 2, photoAreaHeight + stripHeight * 0.72, canvas.width - 8);
    } else {
      const singleLine = cleanName || cleanDate;
      const fontSize = Math.max(10, Math.floor(stripHeight * 0.45));
      ctx.font = `700 ${fontSize}px Arial, sans-serif`;
      ctx.fillText(singleLine, canvas.width / 2, photoAreaHeight + stripHeight * 0.52, canvas.width - 8);
    }
  }

  return canvas;
}

/**
 * Binary-Search Compression to hit under maxKB while staying above minKB
 */
export async function compressCanvasToTargetKB(canvas, options = {}) {
  const {
    minKB = 10,
    maxKB = 50,
    format = 'image/jpeg'
  } = options;

  const canvasToBlob = (targetCanvas, quality) =>
    new Promise((resolve) => {
      targetCanvas.toBlob((blob) => resolve(blob), format, quality);
    });

  let bestBlob = await canvasToBlob(canvas, 0.96);

  if (bestBlob.size / 1024 <= maxKB && bestBlob.size / 1024 >= minKB) {
    return buildResult(bestBlob, canvas.width, canvas.height);
  }

  if (bestBlob.size / 1024 > maxKB) {
    let low = 0.08;
    let high = 0.95;

    for (let i = 0; i < 8; i++) {
      const mid = (low + high) / 2;
      const candidate = await canvasToBlob(canvas, mid);
      const sizeKB = candidate.size / 1024;

      if (sizeKB <= maxKB) {
        bestBlob = candidate;
        low = mid;
      } else {
        high = mid;
      }
    }
  }

  let workingCanvas = canvas;
  let scaleAttempts = 0;
  while (bestBlob.size / 1024 > maxKB && scaleAttempts < 4) {
    scaleAttempts++;
    const scaled = document.createElement('canvas');
    scaled.width = Math.max(80, Math.round(workingCanvas.width * 0.85));
    scaled.height = Math.max(80, Math.round(workingCanvas.height * 0.85));
    const sCtx = scaled.getContext('2d');
    sCtx.drawImage(workingCanvas, 0, 0, scaled.width, scaled.height);
    workingCanvas = scaled;
    bestBlob = await canvasToBlob(workingCanvas, 0.75);
  }

  if (bestBlob.size / 1024 < minKB && format === 'image/jpeg') {
    const targetBytes = Math.ceil((minKB + 1.5) * 1024);
    const currentBuffer = await bestBlob.arrayBuffer();
    if (currentBuffer.byteLength < targetBytes) {
      const padded = new Uint8Array(targetBytes);
      padded.set(new Uint8Array(currentBuffer), 0);
      bestBlob = new Blob([padded], { type: 'image/jpeg' });
    }
  }

  return buildResult(bestBlob, workingCanvas.width, workingCanvas.height);
}

function buildResult(blob, width, height) {
  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeKB: Number((blob.size / 1024).toFixed(2)),
    width,
    height
  };
}

/**
 * Signature Cleaner: Removes grey/shadow paper background and enhances ink contrast
 */
export function cleanSignatureImage(img, options = {}) {
  const {
    threshold = 165,
    inkColor = 'black',
    targetWidth = null,
    targetHeight = null
  } = options;

  const outW = targetWidth || img.width;
  const outH = targetHeight || img.height;

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, outW, outH);
  ctx.drawImage(img, 0, 0, outW, outH);

  const imageData = ctx.getImageData(0, 0, outW, outH);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum > threshold) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    } else {
      const darkness = Math.max(0, (lum / threshold) * 60);
      if (inkColor === 'blue') {
        data[i] = Math.round(darkness * 0.2);
        data[i + 1] = Math.round(darkness * 0.4);
        data[i + 2] = Math.min(220, 140 + Math.round(darkness));
      } else if (inkColor === 'black') {
        data[i] = Math.round(darkness);
        data[i + 1] = Math.round(darkness);
        data[i + 2] = Math.round(darkness);
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function formatDateDDMMYYYY(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}