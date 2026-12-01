export const EXAM_PRESETS = [
  {
    id: 'custom',
    examName: 'Custom Size (Manual)',
    slug: 'custom',
    category: 'General',
    photo: { width: 350, height: 450, minKB: 20, maxKB: 50, dpi: 200, dopRequired: false },
    signature: { width: 300, height: 120, minKB: 10, maxKB: 20, dpi: 200 },
    notes: 'Set your own custom pixel dimensions and target KB size.'
  },
  {
    id: 'ssc-cgl-chsl',
    examName: 'SSC (CGL, CHSL, MTS, GD, JE)',
    slug: 'ssc-photo-resizer',
    category: 'Central Govt',
    photo: { width: 276, height: 354, minKB: 20, maxKB: 50, dpi: 200, dopRequired: true },
    signature: { width: 315, height: 157, minKB: 10, maxKB: 20, dpi: 200 },
    notes: 'SSC requires photo dimensions of 3.5cm x 4.5cm (20KB–50KB) and signature 4.0cm x 2.0cm (10KB–20KB). Use plain light background.'
  },
  {
    id: 'upsc-cse',
    examName: 'UPSC (IAS, NDA, CDS, CAPF)',
    slug: 'upsc-photo-resizer',
    category: 'Civil Services',
    photo: { width: 550, height: 550, minKB: 20, maxKB: 300, dpi: 200, dopRequired: true },
    signature: { width: 550, height: 350, minKB: 20, maxKB: 300, dpi: 200 },
    notes: 'UPSC mandates minimum 350x350 px to maximum 1000x1000 px resolution, 20KB–300KB file size, and Name + Date of Photo (DOP) printed clearly at the bottom.'
  },
  {
    id: 'ibps-sbi',
    examName: 'IBPS / SBI (PO, Clerk, SO)',
    slug: 'ibps-photo-resizer',
    category: 'Banking',
    photo: { width: 200, height: 230, minKB: 20, maxKB: 50, dpi: 200, dopRequired: false },
    signature: { width: 140, height: 60, minKB: 10, maxKB: 20, dpi: 200 },
    notes: 'IBPS & SBI require 200x230 pixels photo (20KB–50KB) and 140x60 pixels signature (10KB–20KB) signed with black ink on white paper.'
  },
  {
    id: 'rrb-ntpc-alp',
    examName: 'Railway RRB (NTPC, Group D, ALP)',
    slug: 'rrb-photo-resizer',
    category: 'Railways',
    photo: { width: 320, height: 240, minKB: 20, maxKB: 50, dpi: 200, dopRequired: false },
    signature: { width: 140, height: 60, minKB: 10, maxKB: 40, dpi: 200 },
    notes: 'RRB requires color passport photo against a white background (20KB–50KB) and running-hand signature (10KB–40KB). Avoid capital-letter signatures.'
  },
  {
    id: 'neet-jee',
    examName: 'NTA (NEET UG, JEE Main, CUET)',
    slug: 'nta-neet-jee-photo-resizer',
    category: 'Entrance Exams',
    photo: { width: 413, height: 531, minKB: 10, maxKB: 200, dpi: 300, dopRequired: true },
    signature: { width: 350, height: 150, minKB: 4, maxKB: 30, dpi: 300 },
    notes: 'NTA exams require 80% face coverage against white background (10KB–200KB) and clear signature on white paper (4KB–30KB).'
  },
  {
    id: 'gate-jam',
    examName: 'GATE / IIT JAM',
    slug: 'gate-photo-resizer',
    category: 'Engineering / PG',
    photo: { width: 480, height: 640, minKB: 5, maxKB: 200, dpi: 300, dopRequired: false },
    signature: { width: 560, height: 160, minKB: 5, maxKB: 150, dpi: 300 },
    notes: 'GATE recommends aspect ratio 3.5cm x 4.5cm (480x640 px ideal) between 5KB–200KB, and rectangular signature (560x160 px) between 5KB–150KB.'
  }
];

export const EXAM_SEO_PAGES = {
  'ssc-photo-resizer': {
    presetId: 'ssc-cgl-chsl',
    title: 'SSC Photo & Signature Resizer (20KB–50KB) + Name & Date Tool',
    metaDescription: 'Resize photo (3.5x4.5cm, 20KB-50KB) and signature (10KB-20KB) for SSC CGL, CHSL, MTS, GD & JE forms. Add Name & Date of Photo (DOP) online free.',
    heading: 'SSC Photo & Signature Resizer (2026 Guidelines)',
    subheading: 'Instant 20KB–50KB Photo & 10KB–20KB Signature Converter with optional Name & Date strip for SSC CGL, CHSL, MTS, and GD.'
  },
  'upsc-photo-resizer': {
    presetId: 'upsc-cse',
    title: 'UPSC Photo & Signature Resizer (20KB–300KB) with Name & Date',
    metaDescription: 'Format UPSC Civil Services, NDA, CDS photo (350x350 to 1000x1000 px, 20KB-300KB) with Name and Date of Photo (DOP) printed at bottom.',
    heading: 'UPSC Photo & Signature Resizer + DOP Generator',
    subheading: 'Automatically sets square resolution (550x550 px) and 20KB–300KB file size compliant with latest UPSC OTR guidelines.'
  },
  'ibps-photo-resizer': {
    presetId: 'ibps-sbi',
    title: 'IBPS & SBI Photo (200x230 px) & Signature (140x60 px) Resizer',
    metaDescription: 'Resize photo to 200x230 pixels (20KB-50KB) and signature to 140x60 pixels (10KB-20KB) for IBPS PO, Clerk, RRB & SBI exams.',
    heading: 'IBPS & SBI PO/Clerk Photo & Signature Resizer',
    subheading: 'Exact 200x230 px photo and 140x60 px signature presets ready for banking application portals.'
  },
  'nta-neet-jee-photo-resizer': {
    presetId: 'neet-jee',
    title: 'NEET & JEE Photo (10KB–200KB) & Signature (4KB–30KB) Resizer',
    metaDescription: 'Convert passport photo and signature for NTA NEET UG, JEE Main, and CUET forms with Name & Date strip and exact KB compression.',
    heading: 'NTA NEET, JEE Main & CUET Photo & Signature Resizer',
    subheading: 'Resize passport photo (10KB–200KB) and signature (4KB–30KB) according to NTA brochure specifications.'
  }
};