/* ==========================================================================
   FileToPDF — 100% Client-Side Mobile-First PDF Utility
   Zero build · Zero backend · ES Module
   ========================================================================== */

const PDF_JS_WORKER_URL =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const TOOL_ORDER = [
  {
    id: 'photos-to-pdf',
    title: 'Photos to PDF',
    subtitle: 'Convert images into a clean PDF',
    icon: 'images',
    implemented: true,
    acceptsSinglePdf: false,
  },
  {
    id: 'merge-pdfs',
    title: 'Merge PDFs',
    subtitle: 'Combine multiple PDFs in order',
    icon: 'layers',
    implemented: true,
    acceptsSinglePdf: false,
  },
  {
    id: 'organize-split',
    title: 'Organize & Split',
    subtitle: 'Reorder, rotate, delete, or extract pages',
    icon: 'grid',
    implemented: true,
    acceptsSinglePdf: true,
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    subtitle: 'Shrink file size with quality control',
    icon: 'minimize',
    implemented: true,
    acceptsSinglePdf: true,
  },
  {
    id: 'pdf-to-images',
    title: 'PDF to Images',
    subtitle: 'Export pages as JPG or PNG',
    icon: 'image-export',
    implemented: true,
    acceptsSinglePdf: true,
  },
  {
    id: 'watermark-numbers',
    title: 'Watermark & Numbers',
    subtitle: 'Add text stamps and page numbers',
    icon: 'stamp',
    implemented: true,
    acceptsSinglePdf: true,
  },
  {
    id: 'finger-sign',
    title: 'Finger Sign',
    subtitle: 'Draw and place a signature on any page',
    icon: 'pen',
    implemented: true,
    acceptsSinglePdf: true,
  },
];

const TOOL_MAP = Object.fromEntries(TOOL_ORDER.map((tool) => [tool.id, tool]));

/* Crisp 1.75px stroke inline SVGs (zero Unicode symbols) */
function iconSvg(name, extraClass = '') {
  const cls = extraClass ? `icon ${extraClass}` : 'icon';
  const paths = {
    images:
      '<rect x="3" y="5" width="14" height="14" rx="2"></rect><path d="m7 15 3-3 4 4"></path><circle cx="7.5" cy="9.5" r="1"></circle><path d="M17 9h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-2"></path>',
    layers:
      '<path d="m12 3 9 4.5-9 4.5-9-4.5Z"></path><path d="m3 12 9 4.5 9-4.5"></path><path d="m3 16.5 9 4.5 9-4.5"></path>',
    grid:
      '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
    minimize:
      '<path d="M4 14h6v6"></path><path d="M20 10h-6V4"></path><path d="M14 10 21 3"></path><path d="m3 21 7-7"></path>',
    'image-export':
      '<rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"></path>',
    stamp:
      '<path d="M5 20h14"></path><path d="M12 13v3"></path><path d="M7 16h10a2 2 0 0 1 2 2H5a2 2 0 0 1 2-2Z"></path><path d="M9.5 13a2.5 2.5 0 1 1 5 0"></path><circle cx="12" cy="6.5" r="2.5"></circle>',
    pen:
      '<path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>',
    'chevron-right': '<path d="m9 18 6-6-6-6"></path>',
    'chevron-left': '<path d="m15 18-6-6 6-6"></path>',
    'arrow-up': '<path d="M12 19V5"></path><path d="m6 11 6-6 6 6"></path>',
    'arrow-down': '<path d="M12 5v14"></path><path d="m6 13 6 6 6-6"></path>',
    'arrow-left': '<path d="M19 12H5"></path><path d="m11 6-6 6 6 6"></path>',
    'arrow-right': '<path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path>',
    rotate:
      '<path d="M21 12a9 9 0 1 1-2.64-6.36"></path><path d="M21 3v6h-6"></path>',
    trash:
      '<path d="M3 6h18"></path><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"></path><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    plus: '<path d="M12 5v14"></path><path d="M5 12h14"></path>',
    check: '<path d="m20 6-11 11-5-5"></path>',
    file:
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path>',
    upload:
      '<path d="M12 16V4"></path><path d="m7 9 5-5 5 5"></path><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"></path>',
    info:
      '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><path d="M12 8h.01"></path>',
    alert:
      '<path d="m10.29 3.86-8.4 14.54A1.5 1.5 0 0 0 3.19 20.6h17.62a1.5 1.5 0 0 0 1.3-2.2L13.71 3.86a1.5 1.5 0 0 0-2.6 0Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>',
    home:
      '<path d="m3 10.5 9-7.5 9 7.5"></path><path d="M5 9.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path>',
    refresh:
      '<path d="M3 12a9 9 0 0 1 15.36-6.36L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-15.36 6.36L3 16"></path><path d="M3 21v-5h5"></path>',
    download:
      '<path d="M12 4v12"></path><path d="m7 11 5 5 5-5"></path><path d="M4 18v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2"></path>',
    share:
      '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line>',
    smartphone:
      '<rect x="6" y="2" width="12" height="20" rx="2.5"></rect><path d="M11 18h2"></path>',
  };
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ''}</svg>`;
}

/* Application State (strictly in-memory, 100% local) */
let uidCounter = 1;
const nextId = (prefix) => `${prefix}-${Date.now().toString(36)}-${uidCounter++}`;

const state = {
  activeTool: null, // null = home
  hasPushedHistory: false,
  photos: {
    items: [], // { id, name, size, type, width, height, rotation, objectUrl, file }
    pageSize: 'a4', // 'a4' | 'letter' | 'fit'
    margins: 'small', // 'none' | 'small' | 'clean'
    quality: 'balanced', // 'high' | 'balanced' | 'compact'
    filter: 'original', // 'original' | 'clean' | 'bw'
    filename: 'photos-to-pdf',
  },
  merge: {
    items: [], // { id, name, size, pageCount, bytes }
    filename: 'merged-document',
  },
  organize: {
    file: null, // { name, size, bytes, totalPages }
    pages: [], // { id, origIndex, origRotation, addedRotation, selected }
    initialPages: [], // snapshot for Reset
    filename: '',
    canvasCache: new Map(), // origIndex -> HTMLCanvasElement
    renderJobId: 0,
  },
  compress: {
    file: null, // { name, size, bytes, totalPages }
    preset: 'balanced', // 'compact' | 'balanced' | 'high'
    result: null, // { bytes, size, preset, filename }
  },
  pdfImages: {
    file: null, // { name, size, bytes, totalPages }
    pages: [], // { index, selected }
    format: 'jpg', // 'jpg' | 'png'
    resolution: 'standard', // 'standard' (1.5x) | 'sharp' (2.5x)
    canvasCache: new Map(), // index -> HTMLCanvasElement
    renderJobId: 0,
  },
  watermark: {
    file: null, // { name, size, bytes, totalPages, page1WidthPt, page1HeightPt }
    previewCanvas: null,
    wmEnabled: true,
    wmText: 'CONFIDENTIAL',
    wmPosition: 'diagonal', // 'diagonal' | 'header' | 'footer'
    wmOpacity: 28, // 10..65 (%)
    wmFontSize: 48, // 18..96 (pt)
    wmColor: '#475467', // Slate Gray default
    numEnabled: false,
    numPosition: 'bottom-center', // 'bottom-center' | 'bottom-right' | 'top-right'
    numFormat: 'x-of-n', // 'x-of-n' | 'page-x' | 'x'
  },
  sign: {
    file: null, // { name, size, bytes, totalPages }
    currentPage: 0, // 0-indexed
    pageCanvasCache: new Map(), // pageIdx -> { canvas, widthPt, heightPt }
    inkColor: '#101828', // Black | Navy | Cobalt
    strokes: [], // array of strokes, each stroke = [{ x, y }] normalized [0..1]
    sigDataUrl: null, // transparent cropped PNG data URL
    sigBytes: null, // Uint8Array PNG
    sigAspect: 2.5, // width / height
    xPct: 0.56, // left offset [0..1]
    yPct: 0.76, // top offset [0..1]
    widthPct: 0.34, // width fraction [0.15..0.65]
    renderJobId: 0,
  },
  pendingPdf: null, // { file, name, size } held if needed
  lastOutputPdf: null, // { blob, filename, size, sourceToolId } for tool-to-tool chaining
  lastExportByTool: {}, // toolId -> File for 1-tap native mobile share
  deferredInstallPrompt: null, // BeforeInstallPromptEvent captured for Android/Chrome install
  isAppInstalled: false,
  pendingRevokeTimers: new Map(), // timerId -> objectUrl
  sheetOpen: false,
  sheetCloseTimer: null,
  activeToast: null,
};

/* Cached DOM refs (resolved safely inside DOMContentLoaded) */
const dom = {};

function el(id) {
  return document.getElementById(id);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb < 10 ? mb.toFixed(2) : mb.toFixed(1)} MB`;
}

function sanitizeFilename(raw, fallback) {
  let cleaned = String(raw || '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
  while (/\.pdf$/i.test(cleaned)) {
    cleaned = cleaned.replace(/\.pdf$/i, '').trim();
  }
  cleaned = cleaned.replace(/[. ]+$/g, '').trim();
  return `${cleaned || fallback}.pdf`;
}

function stripExt(filename) {
  return String(filename || '').replace(/\.[^.]+$/, '');
}

const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB per file
const MAX_IMAGE_PIXELS = 64 * 1000 * 1000; // 64 MP decompression guard
const MAX_IMAGE_DIMENSION = 16000;
const PDF_MAGIC_BYTES = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

function hasPdfMagicBytes(bytes) {
  if (!bytes || bytes.length < 5) return false;
  for (let i = 0; i < PDF_MAGIC_BYTES.length; i += 1) {
    if (bytes[i] !== PDF_MAGIC_BYTES[i]) return false;
  }
  return true;
}

async function validatePdfFile(file) {
  if (!file || file.size <= 0) {
    throw new Error('Invalid PDF file');
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File is too large (max 100 MB per file).');
  }
  if (
    file.type &&
    file.type !== 'application/pdf' &&
    file.type !== 'application/x-pdf' &&
    file.type !== 'application/octet-stream'
  ) {
    throw new Error('Invalid PDF file');
  }
  const headerBuf = await file.slice(0, 5).arrayBuffer();
  if (!hasPdfMagicBytes(new Uint8Array(headerBuf))) {
    throw new Error('Invalid PDF file');
  }
}

async function detectImageFormat(file) {
  if (!file || file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return null;
  }
  if (file.type && !/^image\/(jpeg|jpg|png|webp)$/i.test(file.type)) {
    return null;
  }
  const headerBuf = await file.slice(0, 12).arrayBuffer();
  const b = new Uint8Array(headerBuf);
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    return 'jpeg';
  }
  if (
    b.length >= 8 &&
    b[0] === 0x89 &&
    b[1] === 0x50 &&
    b[2] === 0x4e &&
    b[3] === 0x47 &&
    b[4] === 0x0d &&
    b[5] === 0x0a &&
    b[6] === 0x1a &&
    b[7] === 0x0a
  ) {
    return 'png';
  }
  if (
    b.length >= 12 &&
    b[0] === 0x52 &&
    b[1] === 0x49 &&
    b[2] === 0x46 &&
    b[3] === 0x46 &&
    b[8] === 0x57 &&
    b[9] === 0x45 &&
    b[10] === 0x42 &&
    b[11] === 0x50
  ) {
    return 'webp';
  }
  return null;
}

function isPdfFile(file) {
  if (!file) return false;
  return file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
}

function isImageFile(file) {
  if (!file) return false;
  if (/^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '')) return true;
  return /\.(jpe?g|png|webp)$/i.test(file.name || '');
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function waitForGlobal(name, timeoutMs = 6000) {
  return new Promise((resolve, reject) => {
    if (window[name]) {
      resolve(window[name]);
      return;
    }
    const start = Date.now();
    const timer = setInterval(() => {
      if (window[name]) {
        clearInterval(timer);
        resolve(window[name]);
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(timer);
        reject(new Error(`Required library (${name}) failed to load. Check your connection and reload.`));
      }
    }, 60);
  });
}

async function getPDFLib() {
  return waitForGlobal('PDFLib');
}

async function getPdfJs() {
  const lib = await waitForGlobal('pdfjsLib');
  if (lib.GlobalWorkerOptions && lib.GlobalWorkerOptions.workerSrc !== PDF_JS_WORKER_URL) {
    lib.GlobalWorkerOptions.workerSrc = PDF_JS_WORKER_URL;
  }
  return lib;
}

async function getJSZip() {
  return waitForGlobal('JSZip');
}

function isPasswordError(err) {
  if (!err) return false;
  const msg = String(err.message || err.name || '').toLowerCase();
  return (
    err.name === 'PasswordException' ||
    msg.includes('encrypt') ||
    msg.includes('password')
  );
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return blob.size;
}

function triggerDownload(bytes, filename) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  return triggerBlobDownload(blob, filename);
}

/* Native Mobile Share (Web Share API) */
function canShareFile(file) {
  if (!file) return false;
  try {
    return (
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    );
  } catch {
    return false;
  }
}

async function shareOutputFile(file) {
  if (!file || !canShareFile(file)) return;
  try {
    await navigator.share({
      files: [file],
      title: file.name,
    });
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    showToast(err?.message || 'Unable to share this file.', { type: 'error', duration: 3600 });
  }
}

function recordExportFile(bytesOrBlob, filename, mimeType, toolId) {
  if (!toolId) return null;
  const blob =
    bytesOrBlob instanceof Blob
      ? bytesOrBlob
      : new Blob([bytesOrBlob], { type: mimeType || 'application/octet-stream' });
  const file = new File([blob], filename, { type: mimeType || blob.type || 'application/octet-stream' });
  state.lastExportByTool[toolId] = file;
  updateToolShareButton(toolId);
  return file;
}

function clearExportFile(toolId) {
  if (!toolId) return;
  delete state.lastExportByTool[toolId];
  if (state.activeTool === toolId) {
    updateToolShareButton(toolId);
  }
}

function updateToolShareButton(toolId = state.activeTool) {
  if (!dom.toolCtaInner) return;
  const existingAuto = dom.toolCtaInner.querySelector('#btn-tool-share[data-auto-share="true"]');
  if (existingAuto) existingAuto.remove();

  if (!toolId || toolId !== state.activeTool || !dom.toolCtaBar || dom.toolCtaBar.hidden) {
    return;
  }
  if (dom.toolCtaInner.querySelector('#btn-tool-share')) {
    return;
  }

  const outFile = state.lastExportByTool[toolId];
  if (!outFile || !canShareFile(outFile)) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'btn-tool-share';
  btn.className = 'btn btn-share';
  btn.setAttribute('data-auto-share', 'true');
  btn.setAttribute('aria-label', `Share ${outFile.name}`);
  btn.innerHTML = `${iconSvg('share', 'icon-sm')}<span>Share</span>`;
  btn.addEventListener('click', () => shareOutputFile(outFile));
  dom.toolCtaInner.appendChild(btn);
}

/* Personal Local Usage Tracker & Recent Tools (strictly localStorage, safe try/catch) */
const STATS_STORAGE_KEY = 'filetopdf.localStats.v1';

function loadLocalStats() {
  const fallback = { filesProcessed: 0, bytesSaved: 0, recentTools: [] };
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    const filesProcessed =
      Number.isFinite(parsed.filesProcessed) && parsed.filesProcessed > 0
        ? Math.floor(parsed.filesProcessed)
        : 0;
    const bytesSaved =
      Number.isFinite(parsed.bytesSaved) && parsed.bytesSaved > 0
        ? Math.floor(parsed.bytesSaved)
        : 0;
    const recentTools = Array.isArray(parsed.recentTools)
      ? parsed.recentTools.filter((id) => typeof id === 'string' && Boolean(TOOL_MAP[id])).slice(0, 3)
      : [];
    return { filesProcessed, bytesSaved, recentTools };
  } catch {
    return fallback;
  }
}

function saveLocalStats(stats) {
  try {
    window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota / private browsing errors
  }
}

function recordRecentTool(toolId) {
  if (!toolId || !TOOL_MAP[toolId]) return;
  const stats = loadLocalStats();
  stats.recentTools = [toolId, ...stats.recentTools.filter((id) => id !== toolId)].slice(0, 3);
  saveLocalStats(stats);
  renderQuickAccessBar();
}

function recordExportStat({ bytesSaved = 0 } = {}) {
  const stats = loadLocalStats();
  stats.filesProcessed += 1;
  if (Number.isFinite(bytesSaved) && bytesSaved > 0) {
    stats.bytesSaved += Math.floor(bytesSaved);
  }
  saveLocalStats(stats);
  renderLocalUsagePill();
}

function triggerHaptic(ms = 15) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    // Ignore unsupported or blocked vibration calls
  }
}

function renderLocalUsagePill() {
  if (!dom.homeUsageWrap || !dom.homeUsagePill) return;
  const stats = loadLocalStats();
  if (stats.filesProcessed < 1) {
    dom.homeUsageWrap.hidden = true;
    dom.homeUsagePill.textContent = '';
    return;
  }
  const filesLabel = `${stats.filesProcessed} ${
    stats.filesProcessed === 1 ? 'file' : 'files'
  } handled locally`;
  dom.homeUsagePill.textContent =
    stats.bytesSaved > 0
      ? `${filesLabel} · ${formatBytes(stats.bytesSaved)} saved`
      : filesLabel;
  dom.homeUsageWrap.hidden = false;
}

function renderQuickAccessBar() {
  if (!dom.homeQuickAccess || !dom.homeQuickAccessList) return;
  const stats = loadLocalStats();
  const recent = stats.recentTools.filter((id) => Boolean(TOOL_MAP[id])).slice(0, 3);
  if (recent.length === 0) {
    dom.homeQuickAccess.hidden = true;
    dom.homeQuickAccessList.innerHTML = '';
    return;
  }

  dom.homeQuickAccessList.innerHTML = recent
    .map((id) => {
      const tool = TOOL_MAP[id];
      return `
        <button type="button" class="quick-chip" data-quick-tool="${escapeHtml(tool.id)}">
          ${iconSvg(tool.icon, 'icon-sm')}
          <span>${escapeHtml(tool.title)}</span>
        </button>
      `;
    })
    .join('');

  dom.homeQuickAccessList.querySelectorAll('[data-quick-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-quick-tool');
      if (id) navigateToTool(id);
    });
  });

  dom.homeQuickAccess.hidden = false;
}

/* Loading Overlay with 120ms anti-flicker delay, live progress bar & elapsed seconds */
let loadingTimerId = null;
let loadingShowDelayId = null;
let loadingStartedAt = 0;

function inferProgressFromText(subtext) {
  if (!subtext) return null;
  const match = String(subtext).match(/(\d+)\s+of\s+(\d+)/i);
  if (!match) return null;
  const current = Number(match[1]);
  const total = Number(match[2]);
  if (!Number.isFinite(current) || !Number.isFinite(total) || total <= 0) return null;
  return Math.max(0.05, Math.min(1, current / total));
}

function setLoadingProgress(progress) {
  if (!dom.loadingProgressFill) return;
  if (typeof progress === 'number' && Number.isFinite(progress)) {
    const clamped = Math.max(0.04, Math.min(1, progress));
    dom.loadingProgressFill.classList.remove('is-indeterminate');
    dom.loadingProgressFill.style.transform = `scaleX(${clamped})`;
  } else {
    dom.loadingProgressFill.style.transform = '';
    dom.loadingProgressFill.classList.add('is-indeterminate');
  }
}

function updateLoadingElapsed() {
  if (!dom.loadingElapsed) return;
  const elapsedSec = Math.max(0, (Date.now() - loadingStartedAt) / 1000);
  dom.loadingElapsed.textContent = `${elapsedSec.toFixed(1)}s`;
}

function showLoading(text = 'Processing…', subtext = '', progress = null) {
  if (!dom.loadingOverlay) return;
  if (dom.loadingText) dom.loadingText.textContent = text;
  if (dom.loadingSubtext) dom.loadingSubtext.textContent = subtext;

  const isVisible = !dom.loadingOverlay.hidden;
  if (!isVisible && !loadingShowDelayId) {
    loadingStartedAt = Date.now();
    updateLoadingElapsed();
    loadingShowDelayId = setTimeout(() => {
      loadingShowDelayId = null;
      if (!dom.loadingOverlay) return;
      updateLoadingElapsed();
      dom.loadingOverlay.hidden = false;
      if (loadingTimerId) clearInterval(loadingTimerId);
      loadingTimerId = setInterval(updateLoadingElapsed, 100);
    }, 120);
  }

  const resolvedProgress = progress !== null ? progress : inferProgressFromText(subtext);
  setLoadingProgress(resolvedProgress);
}

function updateLoading(text, subtext = '', progress = null) {
  if (dom.loadingText && text !== undefined) dom.loadingText.textContent = text;
  if (dom.loadingSubtext && subtext !== undefined) dom.loadingSubtext.textContent = subtext;
  const resolvedProgress = progress !== null ? progress : inferProgressFromText(subtext);
  if (resolvedProgress !== null) {
    setLoadingProgress(resolvedProgress);
  }
  updateLoadingElapsed();
}

function hideLoading() {
  if (loadingShowDelayId) {
    clearTimeout(loadingShowDelayId);
    loadingShowDelayId = null;
  }
  if (loadingTimerId) {
    clearInterval(loadingTimerId);
    loadingTimerId = null;
  }
  if (!dom.loadingOverlay) return;
  dom.loadingOverlay.hidden = true;
  if (dom.loadingProgressFill) {
    dom.loadingProgressFill.classList.add('is-indeterminate');
    dom.loadingProgressFill.style.transform = '';
  }
}

/* Solid Cobalt Active-Fill Range Slider Helper (zero gradients) */
function renderRangeSlider({ id, min, max, step = 1, value }) {
  const numMin = Number(min);
  const numMax = Number(max);
  const numVal = Number(value);
  const pct = numMax > numMin ? Math.max(0, Math.min(1, (numVal - numMin) / (numMax - numMin))) : 0;
  return `
    <div class="range-wrap">
      <div class="range-track" aria-hidden="true">
        <div class="range-track-fill" data-range-fill="${escapeHtml(id)}" style="transform:scaleX(${pct.toFixed(4)})"></div>
      </div>
      <input
        type="range"
        id="${escapeHtml(id)}"
        class="range-slider"
        min="${numMin}"
        max="${numMax}"
        step="${step}"
        value="${numVal}"
      />
    </div>
  `;
}

function syncRangeFill(inputEl) {
  if (!inputEl || !inputEl.id) return;
  const fillEl = document.querySelector(`[data-range-fill="${CSS.escape(inputEl.id)}"]`);
  if (!fillEl) return;
  const min = Number(inputEl.min || 0);
  const max = Number(inputEl.max || 100);
  const val = Number(inputEl.value || 0);
  const pct = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0;
  fillEl.style.transform = `scaleX(${pct.toFixed(4)})`;
}

/* Toast Notifications */
function showToast(message, options = {}) {
  if (!dom.toastRegion) return;
  const { type = 'info', duration = 3000, actionLabel = null, onAction = null } = options;

  // Replace existing toast cleanly so notifications don't stack awkwardly on mobile
  if (state.activeToast) {
    clearTimeout(state.activeToast.timer);
    state.activeToast.node.remove();
    state.activeToast = null;
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const iconName = type === 'success' ? 'check' : type === 'error' ? 'alert' : 'info';
  const iconClass =
    type === 'success'
      ? 'toast-icon-success check-draw'
      : type === 'error'
      ? 'toast-icon-error'
      : 'toast-icon-info';

  toast.innerHTML = `${iconSvg(iconName, `icon-sm ${iconClass}`)}<span class="toast-message">${escapeHtml(message)}</span>`;

  if (actionLabel && typeof onAction === 'function') {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'toast-action';
    actionBtn.textContent = actionLabel;
    actionBtn.addEventListener('click', () => {
      dismissToast();
      onAction();
    });
    toast.appendChild(actionBtn);
  }

  dom.toastRegion.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });
  });

  const dismissToast = () => {
    if (!toast.isConnected) return;
    toast.classList.remove('is-visible');
    toast.classList.add('is-leaving');
    if (state.activeToast && state.activeToast.node === toast) {
      clearTimeout(state.activeToast.timer);
      state.activeToast = null;
    }
    setTimeout(() => toast.remove(), 220);
  };

  const timer = setTimeout(dismissToast, duration);
  state.activeToast = { node: toast, timer };
}

/* Smooth Bottom Sheets (with touch swipe-to-dismiss) */
function openSheet({ title, contentHtml, onMount }) {
  if (!dom.sheetOverlay || !dom.sheetPanel || !dom.sheetContent || !dom.sheetTitle) return;

  if (state.sheetCloseTimer) {
    clearTimeout(state.sheetCloseTimer);
    state.sheetCloseTimer = null;
  }

  dom.sheetTitle.textContent = title;
  dom.sheetContent.innerHTML = contentHtml;
  dom.sheetPanel.style.transform = '';
  dom.sheetOverlay.hidden = false;
  dom.sheetOverlay.setAttribute('aria-hidden', 'false');
  state.sheetOpen = true;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (dom.sheetOverlay) dom.sheetOverlay.classList.add('is-open');
      if (dom.sheetPanel) dom.sheetPanel.focus({ preventScroll: true });
    });
  });

  if (typeof onMount === 'function') {
    onMount(dom.sheetContent);
  }
}

function closeSheet() {
  if (!dom.sheetOverlay || !dom.sheetPanel || !state.sheetOpen) return;
  state.sheetOpen = false;
  dom.sheetPanel.classList.remove('is-dragging');
  dom.sheetPanel.style.transform = '';
  dom.sheetOverlay.classList.remove('is-open');
  dom.sheetOverlay.setAttribute('aria-hidden', 'true');

  state.sheetCloseTimer = setTimeout(() => {
    if (dom.sheetOverlay && !state.sheetOpen) {
      dom.sheetOverlay.hidden = true;
      if (dom.sheetContent) dom.sheetContent.innerHTML = '';
    }
    state.sheetCloseTimer = null;
  }, 300);
}

function bindSheetGestures() {
  if (!dom.sheetHandleArea || !dom.sheetPanel) return;
  let startY = 0;
  let currentY = 0;
  let dragging = false;

  dom.sheetHandleArea.addEventListener('pointerdown', (e) => {
    if (!state.sheetOpen) return;
    dragging = true;
    startY = e.clientY;
    currentY = startY;
    dom.sheetPanel.classList.add('is-dragging');
    try {
      dom.sheetHandleArea.setPointerCapture(e.pointerId);
    } catch {
      // Pointer capture optional
    }
  });

  dom.sheetHandleArea.addEventListener('pointermove', (e) => {
    if (!dragging || !dom.sheetPanel) return;
    currentY = e.clientY;
    const delta = Math.max(0, currentY - startY);
    dom.sheetPanel.style.transform = `translate3d(0, ${delta}px, 0)`;
  });

  const endDrag = () => {
    if (!dragging || !dom.sheetPanel) return;
    dragging = false;
    const delta = currentY - startY;
    dom.sheetPanel.classList.remove('is-dragging');
    if (delta > 84) {
      closeSheet();
    } else {
      dom.sheetPanel.style.transform = '';
    }
  };

  dom.sheetHandleArea.addEventListener('pointerup', endDrag);
  dom.sheetHandleArea.addEventListener('pointercancel', endDrag);
}

/* FLIP Helper for silky card reordering animations */
function capturePositions(container, selector) {
  const map = new Map();
  if (!container) return map;
  const nodes = container.querySelectorAll(selector);
  nodes.forEach((node) => {
    const key = node.getAttribute('data-flip-id');
    if (key) map.set(key, node.getBoundingClientRect());
  });
  return map;
}

function playFlip(container, selector, prevRects) {
  if (!container || !prevRects || prevRects.size === 0) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const nodes = container.querySelectorAll(selector);
  nodes.forEach((node) => {
    const key = node.getAttribute('data-flip-id');
    const prev = key ? prevRects.get(key) : null;
    if (!prev) return;
    const next = node.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

    node.style.transition = 'none';
    node.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    node.getBoundingClientRect(); // force reflow
    requestAnimationFrame(() => {
      node.style.transition = 'transform 250ms cubic-bezier(0.22, 1, 0.36, 1)';
      node.style.transform = 'translate3d(0, 0, 0)';
      const cleanup = () => {
        node.style.transition = '';
        node.style.transform = '';
        node.removeEventListener('transitionend', cleanup);
      };
      node.addEventListener('transitionend', cleanup);
    });
  });
}

/* Segmented Control Helper with sliding thumb */
function renderSegmented(name, options, activeValue) {
  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.value === activeValue)
  );
  const count = options.length;
  const thumbWidth = `calc((100% - 6px) / ${count})`;
  const thumbTransform = `translate3d(${activeIdx * 100}%, 0, 0)`;

  return `
    <div class="segmented" data-segmented="${escapeHtml(name)}" role="radiogroup">
      <div class="segmented-thumb" style="width:${thumbWidth};transform:${thumbTransform}"></div>
      ${options
        .map(
          (opt) => `
        <button
          type="button"
          class="segmented-option${opt.value === activeValue ? ' is-active' : ''}"
          role="radio"
          aria-checked="${opt.value === activeValue ? 'true' : 'false'}"
          data-seg-name="${escapeHtml(name)}"
          data-seg-value="${escapeHtml(opt.value)}"
        >${escapeHtml(opt.label)}</button>
      `
        )
        .join('')}
    </div>
  `;
}

function updateSegmentedVisual(groupEl, value) {
  if (!groupEl) return;
  const buttons = Array.from(groupEl.querySelectorAll('.segmented-option'));
  const idx = buttons.findIndex((b) => b.getAttribute('data-seg-value') === value);
  if (idx < 0) return;
  buttons.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
  const thumb = groupEl.querySelector('.segmented-thumb');
  if (thumb) {
    thumb.style.transform = `translate3d(${idx * 100}%, 0, 0)`;
  }
}

/* Navigation & History API / Hash Routing */
function getToolIdFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return TOOL_MAP[raw] ? raw : null;
}

function applyViewState(toolId) {
  state.activeTool = toolId;
  if (!dom.viewStack || !dom.viewTool || !dom.viewHome || !dom.toolTitle) return;

  const homeHeader = dom.viewHome.querySelector('.topbar');
  const toolHeader = dom.viewTool.querySelector('.topbar');

  if (!toolId) {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    dom.viewTool.setAttribute('aria-hidden', 'true');
    dom.viewTool.setAttribute('inert', '');
    if (toolHeader) {
      toolHeader.setAttribute('aria-hidden', 'true');
      toolHeader.setAttribute('inert', '');
    }
    dom.viewHome.removeAttribute('inert');
    dom.viewHome.setAttribute('aria-hidden', 'false');
    if (homeHeader) {
      homeHeader.removeAttribute('inert');
      homeHeader.setAttribute('aria-hidden', 'false');
    }
    dom.viewStack.classList.remove('has-tool-open');
    hideToolCtaBar();
    return;
  }

  if (document.activeElement && dom.viewHome.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  dom.viewHome.setAttribute('inert', '');
  dom.viewHome.setAttribute('aria-hidden', 'true');
  if (homeHeader) {
    homeHeader.setAttribute('inert', '');
    homeHeader.setAttribute('aria-hidden', 'true');
  }
  dom.viewTool.removeAttribute('inert');
  dom.viewTool.setAttribute('aria-hidden', 'false');
  if (toolHeader) {
    toolHeader.removeAttribute('inert');
    toolHeader.setAttribute('aria-hidden', 'false');
  }

  const tool = TOOL_MAP[toolId];
  dom.toolTitle.textContent = tool.title;
  dom.viewTool.setAttribute('aria-label', tool.title);
  recordRecentTool(toolId);

  if (dom.toolScroll) {
    dom.toolScroll.scrollTo({ top: 0, behavior: 'auto' });
  }
  renderActiveTool();

  requestAnimationFrame(() => {
    if (dom.viewStack) dom.viewStack.classList.add('has-tool-open');
  });
}

function navigateToTool(toolId, { replace = false } = {}) {
  if (!TOOL_MAP[toolId]) return;
  const targetHash = `#/${toolId}`;
  if (window.location.hash !== targetHash) {
    if (replace) {
      history.replaceState({ toolId }, '', targetHash);
    } else {
      history.pushState({ toolId }, '', targetHash);
      state.hasPushedHistory = true;
    }
  }
  applyViewState(toolId);
}

function navigateHome() {
  if (state.hasPushedHistory && getToolIdFromHash()) {
    state.hasPushedHistory = false;
    history.back();
    return;
  }
  history.replaceState({ toolId: null }, '', '#/');
  applyViewState(null);
}

/* Sticky Bottom CTA Bar & Tool-to-Tool Workflow Chaining */
const CONTINUE_TARGETS = [
  { id: 'organize-split', label: 'Organize' },
  { id: 'compress-pdf', label: 'Compress' },
  { id: 'watermark-numbers', label: 'Watermark' },
  { id: 'finger-sign', label: 'Sign' },
  { id: 'pdf-to-images', label: 'PDF to Images' },
];

function recordOutputPdf(bytesOrBlob, filename, sourceToolId) {
  const blob =
    bytesOrBlob instanceof Blob
      ? bytesOrBlob
      : new Blob([bytesOrBlob], { type: 'application/pdf' });
  state.lastOutputPdf = {
    blob,
    filename,
    size: blob.size,
    sourceToolId,
  };
  updateContinueBar();
}

async function chainToTool(targetId) {
  const output = state.lastOutputPdf;
  if (!output || !output.blob) return;
  const file = new File([output.blob], output.filename || 'document.pdf', {
    type: 'application/pdf',
  });
  navigateToTool(targetId, { replace: true });
  if (targetId === 'organize-split') await loadOrganizePdf(file);
  else if (targetId === 'compress-pdf') await loadCompressPdf(file);
  else if (targetId === 'pdf-to-images') await loadPdfImagesFile(file);
  else if (targetId === 'watermark-numbers') await loadWatermarkPdf(file);
  else if (targetId === 'finger-sign') await loadSignPdf(file);
}

function updateContinueBar() {
  if (!dom.toolContinueBar || !dom.viewTool) return;
  const out = state.lastOutputPdf;
  const shouldShow =
    Boolean(out && out.blob && out.sourceToolId && out.sourceToolId === state.activeTool) &&
    dom.toolCtaBar &&
    !dom.toolCtaBar.hidden;

  if (!shouldShow) {
    dom.toolContinueBar.hidden = true;
    dom.toolContinueBar.innerHTML = '';
    dom.viewTool.classList.remove('has-continue');
    document.body.classList.remove('has-continue-bar');
    return;
  }

  const chips = CONTINUE_TARGETS.filter((t) => t.id !== state.activeTool);
  dom.toolContinueBar.innerHTML = `
    <span class="continue-label">Continue editing</span>
    ${chips
      .map(
        (t) =>
          `<button type="button" class="continue-chip" data-chain-tool="${escapeHtml(t.id)}">${escapeHtml(
            t.label
          )}</button>`
      )
      .join('')}
  `;
  dom.toolContinueBar.hidden = false;
  dom.viewTool.classList.add('has-continue');
  document.body.classList.add('has-continue-bar');

  dom.toolContinueBar.querySelectorAll('[data-chain-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-chain-tool');
      if (targetId) chainToTool(targetId);
    });
  });
}

function setToolCtaBar(html) {
  if (!dom.toolCtaBar || !dom.toolCtaInner) return;
  dom.toolCtaInner.innerHTML = html;
  dom.toolCtaBar.hidden = false;
  document.body.classList.add('has-sticky-cta');
  updateToolShareButton(state.activeTool);
  updateContinueBar();
}

function hideToolCtaBar() {
  if (!dom.toolCtaBar || !dom.toolCtaInner) return;
  dom.toolCtaBar.hidden = true;
  dom.toolCtaInner.innerHTML = '';
  document.body.classList.remove('has-sticky-cta');
  document.body.classList.remove('has-continue-bar');
  updateContinueBar();
}

/* Crisp 3-Page In-Memory Sample PDF Generator (uses pdf-lib) */
async function generateSamplePdfFile() {
  const { PDFDocument, StandardFonts, rgb } = await getPDFLib();
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);

  const ink = rgb(16 / 255, 24 / 255, 40 / 255);
  const muted = rgb(102 / 255, 112 / 255, 133 / 255);
  const line = rgb(228 / 255, 231 / 255, 236 / 255);
  const softBg = rgb(249 / 255, 250 / 255, 251 / 255);
  const cobalt = rgb(37 / 255, 99 / 255, 235 / 255);
  const pageW = 612;
  const pageH = 792;
  const mx = 52;

  const drawHeader = (page, title, subtitle, pageNum) => {
    page.drawRectangle({ x: 0, y: pageH - 10, width: pageW, height: 10, color: cobalt });
    page.drawText('FileToPDF Sample Document', {
      x: mx,
      y: pageH - 54,
      size: 10,
      font: fontBold,
      color: cobalt,
    });
    page.drawText(`Page ${pageNum} of 3`, {
      x: pageW - mx - fontReg.widthOfTextAtSize(`Page ${pageNum} of 3`, 10),
      y: pageH - 54,
      size: 10,
      font: fontReg,
      color: muted,
    });
    page.drawText(title, {
      x: mx,
      y: pageH - 94,
      size: 24,
      font: fontBold,
      color: ink,
    });
    page.drawText(subtitle, {
      x: mx,
      y: pageH - 116,
      size: 11,
      font: fontReg,
      color: muted,
    });
    page.drawLine({
      start: { x: mx, y: pageH - 134 },
      end: { x: pageW - mx, y: pageH - 134 },
      thickness: 1,
      color: line,
    });
  };

  const drawFooter = (page, label) => {
    page.drawLine({
      start: { x: mx, y: 58 },
      end: { x: pageW - mx, y: 58 },
      thickness: 1,
      color: line,
    });
    page.drawText(label, { x: mx, y: 40, size: 9, font: fontReg, color: muted });
  };

  // Page 1: Invoice Summary
  const p1 = doc.addPage([pageW, pageH]);
  drawHeader(p1, 'Sample Page 1', 'Invoice #FTP-1042 · Issued Dec 29, 2026', 1);

  const infoY = pageH - 168;
  p1.drawText('BILLED TO', { x: mx, y: infoY, size: 8, font: fontBold, color: muted });
  p1.drawText('Northwind Studio LLC', { x: mx, y: infoY - 16, size: 12, font: fontBold, color: ink });
  p1.drawText('420 Market Street, Suite 300', { x: mx, y: infoY - 32, size: 10, font: fontReg, color: muted });
  p1.drawText('San Francisco, CA 94105', { x: mx, y: infoY - 46, size: 10, font: fontReg, color: muted });

  const tableTop = pageH - 258;
  p1.drawRectangle({ x: mx, y: tableTop - 28, width: pageW - mx * 2, height: 28, color: softBg });
  p1.drawText('DESCRIPTION', { x: mx + 12, y: tableTop - 18, size: 9, font: fontBold, color: muted });
  p1.drawText('QTY', { x: 380, y: tableTop - 18, size: 9, font: fontBold, color: muted });
  p1.drawText('AMOUNT', { x: 492, y: tableTop - 18, size: 9, font: fontBold, color: muted });

  const items = [
    ['Product Design Sprint', '1', '$3,200.00'],
    ['Design System Documentation', '1', '$1,450.00'],
    ['Frontend Accessibility Audit', '2', '$960.00'],
    ['Performance Optimization Pass', '1', '$820.00'],
    ['Quality Assurance & Release Prep', '1', '$640.00'],
  ];
  items.forEach(([desc, qty, amt], i) => {
    const ry = tableTop - 62 - i * 38;
    p1.drawText(desc, { x: mx + 12, y: ry, size: 11, font: fontReg, color: ink });
    p1.drawText(qty, { x: 386, y: ry, size: 11, font: fontReg, color: muted });
    p1.drawText(amt, { x: 486, y: ry, size: 11, font: fontBold, color: ink });
    p1.drawLine({
      start: { x: mx, y: ry - 14 },
      end: { x: pageW - mx, y: ry - 14 },
      thickness: 0.75,
      color: line,
    });
  });

  const totY = tableTop - 62 - items.length * 38 - 18;
  p1.drawText('Subtotal', { x: 380, y: totY, size: 10, font: fontReg, color: muted });
  p1.drawText('$7,070.00', { x: 486, y: totY, size: 10, font: fontReg, color: ink });
  p1.drawText('Total Due', { x: 380, y: totY - 24, size: 12, font: fontBold, color: ink });
  p1.drawText('$7,070.00', { x: 480, y: totY - 24, size: 13, font: fontBold, color: cobalt });
  drawFooter(p1, 'Sample invoice generated locally in your browser.');

  // Page 2: Project Milestones & Schedule
  const p2 = doc.addPage([pageW, pageH]);
  drawHeader(p2, 'Sample Page 2', 'Statement of Work · Deliverable Breakdown', 2);

  const phases = [
    ['Phase 01 — Discovery & Wireframes', 'Reviewed core user flows, touch targets, and navigation transitions across 360px and desktop viewports.'],
    ['Phase 02 — Visual System & Motion', 'Delivered light-mode surface hierarchy, hairline dividers, and smooth hardware-accelerated sheet motion.'],
    ['Phase 03 — Client-Side Processing', 'Verified PDF conversion, merging, compression, stamping, and signature placement without server uploads.'],
    ['Phase 04 — Final Review & Sign-Off', 'Completed cross-browser quality pass and prepared final approval sheet on Page 3.'],
  ];
  phases.forEach(([heading, body], i) => {
    const py = pageH - 180 - i * 108;
    p2.drawRectangle({ x: mx, y: py - 58, width: pageW - mx * 2, height: 82, color: softBg, borderColor: line, borderWidth: 1 });
    p2.drawText(heading, { x: mx + 16, y: py, size: 13, font: fontBold, color: ink });
    p2.drawText(body.slice(0, 74), { x: mx + 16, y: py - 22, size: 10, font: fontReg, color: muted });
    if (body.length > 74) {
      p2.drawText(body.slice(74).trim(), { x: mx + 16, y: py - 37, size: 10, font: fontReg, color: muted });
    }
  });
  drawFooter(p2, 'Use Organize, Compress, Watermark, or PDF to Images to test edits.');

  // Page 3: Approval & Signature Block
  const p3 = doc.addPage([pageW, pageH]);
  drawHeader(p3, 'Sample Page 3', 'Client Approval & Signature Sheet', 3);

  const bodyLines = [
    'By signing below, the client confirms receipt of the deliverables outlined in this',
    'sample statement of work and approves the invoice total of $7,070.00 USD.',
    '',
    'This page includes a generous open signature box so you can test Finger Sign,',
    'watermark placement, opacity controls, and page numbering immediately.',
  ];
  bodyLines.forEach((txt, i) => {
    if (!txt) return;
    p3.drawText(txt, { x: mx, y: pageH - 180 - i * 20, size: 11, font: fontReg, color: ink });
  });

  const boxY = 260;
  p3.drawRectangle({
    x: mx,
    y: boxY,
    width: pageW - mx * 2,
    height: 150,
    color: softBg,
    borderColor: line,
    borderWidth: 1,
  });
  p3.drawText('AUTHORIZED SIGNATURE', {
    x: mx + 20,
    y: boxY + 122,
    size: 9,
    font: fontBold,
    color: muted,
  });
  p3.drawLine({
    start: { x: mx + 20, y: boxY + 46 },
    end: { x: mx + 290, y: boxY + 46 },
    thickness: 1,
    color: ink,
  });
  p3.drawText('Signature', { x: mx + 20, y: boxY + 30, size: 9, font: fontReg, color: muted });
  p3.drawLine({
    start: { x: mx + 330, y: boxY + 46 },
    end: { x: pageW - mx - 20, y: boxY + 46 },
    thickness: 1,
    color: ink,
  });
  p3.drawText('Date', { x: mx + 330, y: boxY + 30, size: 9, font: fontReg, color: muted });
  drawFooter(p3, 'Generated with FileToPDF · Sample approval page');

  const bytes = await doc.save();
  return new File([bytes], 'sample-invoice.pdf', { type: 'application/pdf' });
}

async function loadSampleIntoTool(toolId) {
  showLoading('Generating sample PDF…', 'Creating 3 pages');
  try {
    const file = await generateSamplePdfFile();
    if (toolId === 'organize-split') await loadOrganizePdf(file);
    else if (toolId === 'compress-pdf') await loadCompressPdf(file);
    else if (toolId === 'pdf-to-images') await loadPdfImagesFile(file);
    else if (toolId === 'watermark-numbers') await loadWatermarkPdf(file);
    else if (toolId === 'finger-sign') await loadSignPdf(file);
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Could not create sample PDF.', { type: 'error' });
  }
}

/* Generate 2 crisp in-memory sample document images via <canvas> for Photos to PDF */
function renderSampleDocCanvas(title, subtitle, lines, tintHex) {
  const w = 900;
  const h = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Slightly warm/tinted paper background so Clean Scan and Crisp B&W visibly pop
  ctx.fillStyle = tintHex;
  ctx.fillRect(0, 0, w, h);

  // Crisp subtle paper border
  ctx.strokeStyle = '#D0D5DD';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  // Header band
  ctx.fillStyle = '#101828';
  ctx.font = 'bold 46px -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif';
  ctx.fillText(title, 96, 154);

  ctx.fillStyle = '#475467';
  ctx.font = '24px -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif';
  ctx.fillText(subtitle, 96, 198);

  ctx.strokeStyle = '#98A2B3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(96, 232);
  ctx.lineTo(w - 96, 232);
  ctx.stroke();

  let y = 310;
  lines.forEach(([label, val]) => {
    ctx.fillStyle = '#101828';
    ctx.font = '600 28px -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif';
    ctx.fillText(label, 96, y);
    if (val) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#344054';
      ctx.fillText(val, w - 96, y);
      ctx.textAlign = 'left';
    }
    ctx.strokeStyle = '#D0D5DD';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, y + 26);
    ctx.lineTo(w - 96, y + 26);
    ctx.stroke();
    y += 88;
  });

  ctx.fillStyle = '#667085';
  ctx.font = '20px -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif';
  ctx.fillText('Generated locally in memory with FileToPDF', 96, h - 96);

  return canvas;
}

async function loadSamplePhotos() {
  showLoading('Generating sample photos…', 'Creating 2 images', 0.4);
  try {
    const c1 = renderSampleDocCanvas(
      'COFFEE ROASTERS',
      'Sample Receipt · Order #4082',
      [
        ['Flat White (Regular)', '$4.75'],
        ['Sourdough Toast', '$6.25'],
        ['Single Origin Beans 250g', '$14.50'],
        ['Subtotal', '$25.50'],
        ['Tax (8%)', '$2.04'],
        ['Total Paid', '$27.54'],
      ],
      '#EAE5DA'
    );
    const c2 = renderSampleDocCanvas(
      'MEETING NOTES',
      'Sample Page · Project Sync',
      [
        ['1. Review mobile layout spacing', 'Done'],
        ['2. Verify offline PDF exports', 'Done'],
        ['3. Confirm zero server uploads', 'Done'],
        ['4. Prepare release notes', 'Next'],
        ['5. Share updated link with team', 'Fri'],
      ],
      '#EEF1F5'
    );
    if (!c1 || !c2) throw new Error('Canvas is unavailable.');

    const toFile = (canvas, name) =>
      new Promise((resolve, reject) => {
        canvas.toBlob(
          (blob) => {
            canvas.width = 0;
            canvas.height = 0;
            if (!blob) {
              reject(new Error('Could not create sample image.'));
              return;
            }
            resolve(new File([blob], name, { type: 'image/png' }));
          },
          'image/png'
        );
      });

    const [f1, f2] = await Promise.all([
      toFile(c1, 'sample-receipt.png'),
      toFile(c2, 'sample-notes.png'),
    ]);
    await addPhotos([f1, f2]);
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Could not create sample photos.', { type: 'error' });
  }
}

/* Generate 2 crisp in-memory sample PDFs via pdf-lib for Merge PDFs */
async function buildSimpleMergeSamplePdf(title, subtitle, bullets, filename) {
  const { PDFDocument, StandardFonts, rgb } = await getPDFLib();
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);

  const page = doc.addPage([612, 792]);
  const ink = rgb(16 / 255, 24 / 255, 40 / 255);
  const muted = rgb(102 / 255, 112 / 255, 133 / 255);
  const line = rgb(228 / 255, 231 / 255, 236 / 255);
  const accent = rgb(37 / 255, 99 / 255, 235 / 255);

  page.drawRectangle({ x: 54, y: 742, width: 32, height: 4, color: accent });
  page.drawText(title, { x: 54, y: 706, size: 22, font: fontBold, color: ink });
  page.drawText(subtitle, { x: 54, y: 682, size: 12, font: fontReg, color: muted });
  page.drawLine({ start: { x: 54, y: 664 }, end: { x: 558, y: 664 }, thickness: 1, color: line });

  let y = 620;
  bullets.forEach((row) => {
    page.drawText(row, { x: 54, y, size: 12, font: fontReg, color: ink });
    page.drawLine({ start: { x: 54, y: y - 16 }, end: { x: 558, y: y - 16 }, thickness: 0.75, color: line });
    y -= 44;
  });

  page.drawText('Generated locally in memory with FileToPDF', {
    x: 54,
    y: 44,
    size: 9,
    font: fontReg,
    color: muted,
  });

  const bytes = await doc.save();
  return new File([bytes], filename, { type: 'application/pdf' });
}

async function loadSampleMergePdfs() {
  showLoading('Generating sample PDFs…', 'Creating 2 documents', 0.4);
  try {
    const [docA, docB] = await Promise.all([
      buildSimpleMergeSamplePdf(
        'Sample Doc A',
        'Part 1 of 2 · Project Brief',
        [
          'Overview: Combine multiple documents cleanly in order.',
          'Privacy: Everything stays inside your browser memory.',
          'Tip: Use the arrows to reorder Doc A and Doc B before merging.',
        ],
        'Sample Doc A.pdf'
      ),
      buildSimpleMergeSamplePdf(
        'Sample Doc B',
        'Part 2 of 2 · Summary Appendix',
        [
          'Deliverables: Single merged PDF with crisp vector text.',
          'Compatibility: Opens in every PDF reader and mobile device.',
          'Next step: Click Merge PDFs below to download the combined file.',
        ],
        'Sample Doc B.pdf'
      ),
    ]);
    await addMergePdfs([docA, docB]);
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Could not create sample PDFs.', { type: 'error' });
  }
}

/* Render Home Tools List */
function renderHomeToolsList() {
  if (!dom.homeToolsList) return;
  dom.homeToolsList.innerHTML = TOOL_ORDER.map(
    (tool) => `
      <button type="button" class="tool-row" role="listitem" data-open-tool="${escapeHtml(tool.id)}">
        <span class="tool-row-icon">${iconSvg(tool.icon, 'icon-sm')}</span>
        <span class="tool-row-body">
          <span class="tool-row-title">${escapeHtml(tool.title)}</span>
          <span class="tool-row-subtitle">${escapeHtml(tool.subtitle)}</span>
        </span>
        ${iconSvg('chevron-right', 'tool-row-chevron')}
      </button>
    `
  ).join('');

  dom.homeToolsList.querySelectorAll('[data-open-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-tool');
      if (id) navigateToTool(id);
    });
  });
}

/* Settings Bottom Sheet */
function getSessionCacheStats() {
  const photoBytes = state.photos.items.reduce((sum, item) => sum + (item.size || 0), 0);
  const mergeBytes = state.merge.items.reduce((sum, item) => sum + (item.size || 0), 0);
  const orgBytes = state.organize.file ? state.organize.file.size : 0;
  const compBytes =
    (state.compress.file ? state.compress.file.size : 0) +
    (state.compress.result ? state.compress.result.size : 0);
  const imgBytes = state.pdfImages.file ? state.pdfImages.file.size : 0;
  const wmBytes = state.watermark.file ? state.watermark.file.size : 0;
  const signBytes = state.sign.file ? state.sign.file.size : 0;
  const pendingBytes = state.pendingPdf ? state.pendingPdf.size : 0;
  const lastOutBytes = state.lastOutputPdf ? state.lastOutputPdf.size : 0;
  const totalBytes =
    photoBytes + mergeBytes + orgBytes + compBytes + imgBytes + wmBytes + signBytes + pendingBytes + lastOutBytes;
  const totalItems =
    state.photos.items.length +
    state.merge.items.length +
    (state.organize.file ? 1 : 0) +
    (state.compress.file ? 1 : 0) +
    (state.pdfImages.file ? 1 : 0) +
    (state.watermark.file ? 1 : 0) +
    (state.sign.file ? 1 : 0) +
    (state.pendingPdf ? 1 : 0) +
    (state.lastOutputPdf ? 1 : 0);
  return { totalBytes, totalItems };
}

function disposeCanvasMap(map) {
  map.forEach((entry) => {
    const canvas = entry && entry.canvas ? entry.canvas : entry;
    if (canvas && typeof canvas.width === 'number') {
      canvas.width = 0;
      canvas.height = 0;
    }
  });
  map.clear();
}

function clearAllCache() {
  // Revoke any pending undo object URLs immediately
  state.pendingRevokeTimers.forEach((url, timerId) => {
    clearTimeout(timerId);
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore revoke error
    }
  });
  state.pendingRevokeTimers.clear();

  // Revoke object URLs to release memory cleanly
  state.photos.items.forEach((item) => {
    if (item.objectUrl) {
      try {
        URL.revokeObjectURL(item.objectUrl);
      } catch {
        // Ignore revoke error
      }
    }
  });
  state.photos.items = [];
  state.photos.filter = 'original';
  state.photos.filename = 'photos-to-pdf';

  state.merge.items = [];
  state.merge.filename = 'merged-document';

  state.organize.renderJobId += 1;
  disposeCanvasMap(state.organize.canvasCache);
  state.organize.file = null;
  state.organize.pages = [];
  state.organize.initialPages = [];
  state.organize.filename = '';

  state.compress.file = null;
  state.compress.result = null;

  state.pdfImages.renderJobId += 1;
  disposeCanvasMap(state.pdfImages.canvasCache);
  state.pdfImages.file = null;
  state.pdfImages.pages = [];

  if (state.watermark.previewCanvas) {
    state.watermark.previewCanvas.width = 0;
    state.watermark.previewCanvas.height = 0;
    state.watermark.previewCanvas = null;
  }
  state.watermark.file = null;

  state.sign.renderJobId += 1;
  disposeCanvasMap(state.sign.pageCanvasCache);
  state.sign.file = null;
  state.sign.currentPage = 0;
  state.sign.strokes = [];
  state.sign.sigDataUrl = null;
  state.sign.sigBytes = null;

  state.pendingPdf = null;
  state.lastOutputPdf = null;
  state.lastExportByTool = {};

  if (state.activeTool) {
    renderActiveTool();
  }
  closeSheet();
  showToast('Cache cleared', { type: 'success' });
}

function openSettingsSheet() {
  const { totalBytes, totalItems } = getSessionCacheStats();
  const cacheSummary =
    totalItems === 0
      ? '0 files in memory'
      : `${totalItems} ${totalItems === 1 ? 'file' : 'files'} · ${formatBytes(totalBytes)}`;

  const canInstall = Boolean(state.deferredInstallPrompt) && !state.isAppInstalled;
  const installSectionHtml = canInstall
    ? `
      <div class="sheet-group">
        <div class="sheet-tip-row">
          <span class="sheet-tip-icon" aria-hidden="true">${iconSvg('smartphone', 'icon-sm')}</span>
          <div class="sheet-tip-body">
            <div class="sheet-info-title">Install FileToPDF</div>
            <p class="sheet-info-text">
              Add FileToPDF to your home screen for full-screen launch and quick access anytime.
            </p>
          </div>
        </div>
        <div class="sheet-install-wrap">
          <button type="button" id="btn-install-app" class="btn btn-primary sheet-install-btn">
            ${iconSvg('download', 'icon-sm')}
            <span>Install FileToPDF App</span>
          </button>
        </div>
      </div>
    `
    : state.isAppInstalled
    ? `
      <div class="sheet-group">
        <div class="sheet-tip-row">
          <span class="sheet-tip-icon" aria-hidden="true">${iconSvg('smartphone', 'icon-sm')}</span>
          <div class="sheet-tip-body">
            <div class="sheet-info-title">Installed on Device</div>
            <p class="sheet-info-text">FileToPDF is running in full-screen app mode.</p>
            <span class="sheet-tip-status">${iconSvg('check', 'icon-sm')}<span>Ready offline</span></span>
          </div>
        </div>
      </div>
    `
    : `
      <div class="sheet-group">
        <div class="sheet-tip-row">
          <span class="sheet-tip-icon" aria-hidden="true">${iconSvg('smartphone', 'icon-sm')}</span>
          <div class="sheet-tip-body">
            <div class="sheet-info-title">Add to Home Screen</div>
            <p class="sheet-info-text">
              In Chrome on your phone, tap the menu button and choose &ldquo;Add to Home screen&rdquo; to launch FileToPDF in one tap&mdash;even offline after loading once.
            </p>
          </div>
        </div>
      </div>
    `;

  openSheet({
    title: 'Privacy & Cache',
    contentHtml: `
      <div class="sheet-group">
        <div class="sheet-info-row">
          <div class="sheet-info-title">Privacy &amp; Local Processing</div>
          <p class="sheet-info-text">
            Every PDF and image stays strictly inside your browser memory. FileToPDF never uploads files, uses servers, or stores documents on disk.
          </p>
        </div>
        <div class="sheet-info-row">
          <div class="sheet-info-kv">
            <span class="sheet-info-title">Processing Mode</span>
            <span class="sheet-info-value">100% On-device</span>
          </div>
        </div>
        <div class="sheet-info-row">
          <div class="sheet-info-kv">
            <span class="sheet-info-title">Session Cache</span>
            <span class="sheet-info-value">${escapeHtml(cacheSummary)}</span>
          </div>
        </div>
      </div>

      ${installSectionHtml}

      <div class="sheet-group">
        <button type="button" id="btn-clear-cache" class="btn btn-danger-text" ${
          totalItems === 0 ? 'disabled' : ''
        }>
          ${iconSvg('trash', 'icon-sm')}
          <span>Clear Cache</span>
        </button>
      </div>
    `,
    onMount: (root) => {
      const installBtn = root.querySelector('#btn-install-app');
      if (installBtn) {
        installBtn.addEventListener('click', async () => {
          const promptEvent = state.deferredInstallPrompt;
          if (!promptEvent) return;
          installBtn.disabled = true;
          try {
            await promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            state.deferredInstallPrompt = null;
            if (choice && choice.outcome === 'accepted') {
              state.isAppInstalled = true;
              closeSheet();
              showToast('FileToPDF installed', { type: 'success' });
            } else {
              closeSheet();
            }
          } catch {
            state.deferredInstallPrompt = null;
            closeSheet();
          }
        });
      }
      const clearBtn = root.querySelector('#btn-clear-cache');
      if (clearBtn) {
        clearBtn.addEventListener('click', clearAllCache);
      }
    },
  });
}

/* Quick-Switch Tool Menu Bottom Sheet */
function openSwitcherSheet() {
  const rowsHtml = TOOL_ORDER.map((tool) => {
    const isCurrent = tool.id === state.activeTool;
    return `
      <button
        type="button"
        class="sheet-action-row${isCurrent ? ' is-current' : ''}"
        data-switch-tool="${escapeHtml(tool.id)}"
      >
        <span class="tool-row-icon">${iconSvg(tool.icon, 'icon-sm')}</span>
        <span class="tool-row-body">
          <span class="tool-row-title">${escapeHtml(tool.title)}</span>
          <span class="tool-row-subtitle">${escapeHtml(tool.subtitle)}</span>
        </span>
        ${isCurrent ? iconSvg('check', 'icon-sm sheet-action-check') : iconSvg('chevron-right', 'tool-row-chevron')}
      </button>
    `;
  }).join('');

  openSheet({
    title: 'Switch Tool',
    contentHtml: `
      <div class="sheet-group">
        <button type="button" class="sheet-action-row" data-switch-home="true">
          <span class="tool-row-icon">${iconSvg('home', 'icon-sm')}</span>
          <span class="tool-row-body">
            <span class="tool-row-title">All Tools</span>
            <span class="tool-row-subtitle">Return to the home screen</span>
          </span>
          ${iconSvg('chevron-right', 'tool-row-chevron')}
        </button>
      </div>
      <div class="sheet-group">${rowsHtml}</div>
    `,
    onMount: (root) => {
      const homeBtn = root.querySelector('[data-switch-home]');
      if (homeBtn) {
        homeBtn.addEventListener('click', () => {
          closeSheet();
          navigateHome();
        });
      }
      root.querySelectorAll('[data-switch-tool]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-switch-tool');
          closeSheet();
          if (targetId && targetId !== state.activeTool) {
            navigateToTool(targetId, { replace: true });
          }
        });
      });
    },
  });
}

/* Single-PDF Smart Routing Bottom Sheet */
function openSinglePdfRouterSheet(file) {
  const targets = TOOL_ORDER.filter((t) => t.acceptsSinglePdf);
  openSheet({
    title: 'Choose Tool',
    contentHtml: `
      <div class="sheet-file-summary">
        ${iconSvg('file')}
        <div class="photo-info">
          <div class="photo-name">${escapeHtml(file.name)}</div>
          <div class="photo-meta">${escapeHtml(formatBytes(file.size))} · PDF document</div>
        </div>
      </div>
      <div class="sheet-group">
        ${targets
          .map(
            (tool) => `
          <button type="button" class="sheet-action-row" data-route-pdf="${escapeHtml(tool.id)}">
            <span class="tool-row-icon">${iconSvg(tool.icon, 'icon-sm')}</span>
            <span class="tool-row-body">
              <span class="tool-row-title">${escapeHtml(tool.title)}</span>
              <span class="tool-row-subtitle">${escapeHtml(tool.subtitle)}</span>
            </span>
            ${iconSvg('chevron-right', 'tool-row-chevron')}
          </button>
        `
          )
          .join('')}
      </div>
    `,
    onMount: (root) => {
      root.querySelectorAll('[data-route-pdf]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const targetId = btn.getAttribute('data-route-pdf');
          closeSheet();
          if (!targetId) return;

          if (targetId === 'organize-split') {
            navigateToTool('organize-split');
            await loadOrganizePdf(file);
          } else if (targetId === 'compress-pdf') {
            navigateToTool('compress-pdf');
            await loadCompressPdf(file);
          } else if (targetId === 'pdf-to-images') {
            navigateToTool('pdf-to-images');
            await loadPdfImagesFile(file);
          } else if (targetId === 'watermark-numbers') {
            navigateToTool('watermark-numbers');
            await loadWatermarkPdf(file);
          } else if (targetId === 'finger-sign') {
            navigateToTool('finger-sign');
            await loadSignPdf(file);
          }
        });
      });
    },
  });
}

/* Smart File Routing from Home Quick-Start Dropzone */
async function handleHomeFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;

  const images = files.filter(isImageFile);
  const pdfs = files.filter(isPdfFile);
  const unsupported = files.length - images.length - pdfs.length;

  if (images.length === 0 && pdfs.length === 0) {
    showToast('Select PDF, JPG, PNG, or WebP files.', { type: 'error' });
    return;
  }

  if (unsupported > 0) {
    showToast(`Skipped ${unsupported} unsupported ${unsupported === 1 ? 'file' : 'files'}.`, {
      type: 'info',
    });
  }

  if (images.length > 0 && pdfs.length === 0) {
    navigateToTool('photos-to-pdf');
    await addPhotos(images);
    return;
  }

  if (pdfs.length >= 2 && images.length === 0) {
    navigateToTool('merge-pdfs');
    await addMergePdfs(pdfs);
    return;
  }

  if (pdfs.length === 1 && images.length === 0) {
    try {
      await validatePdfFile(pdfs[0]);
    } catch (err) {
      showToast(err?.message || 'Invalid PDF file', { type: 'error', duration: 4200 });
      return;
    }
    openSinglePdfRouterSheet(pdfs[0]);
    return;
  }

  // Mixed selection: route cleanly and notify user
  if (images.length > 0 && pdfs.length > 0) {
    navigateToTool('photos-to-pdf');
    await addPhotos(images);
    showToast(`Loaded ${images.length} photo(s). Pick PDFs separately to merge or organize.`, {
      type: 'info',
      duration: 4200,
    });
  }
}

/* Active Tool Dispatcher */
function renderActiveTool() {
  if (!state.activeTool || !dom.toolBody) return;
  switch (state.activeTool) {
    case 'photos-to-pdf':
      renderPhotosTool();
      break;
    case 'merge-pdfs':
      renderMergeTool();
      break;
    case 'organize-split':
      renderOrganizeTool();
      break;
    case 'compress-pdf':
      renderCompressTool();
      break;
    case 'pdf-to-images':
      renderPdfImagesTool();
      break;
    case 'watermark-numbers':
      renderWatermarkTool();
      break;
    case 'finger-sign':
      renderSignTool();
      break;
    default:
      break;
  }
}

/* ==========================================================================
   TOOL 1: PHOTOS TO PDF
   ========================================================================== */
function readImageDimensions(objectUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (!img.naturalWidth || !img.naturalHeight) {
        reject(new Error('Invalid image dimensions.'));
        return;
      }
      if (
        img.naturalWidth > MAX_IMAGE_DIMENSION ||
        img.naturalHeight > MAX_IMAGE_DIMENSION ||
        img.naturalWidth * img.naturalHeight > MAX_IMAGE_PIXELS
      ) {
        reject(new Error('Image resolution is too large.'));
        return;
      }
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => reject(new Error('Could not decode image.'));
    img.src = objectUrl;
  });
}

async function addPhotos(fileList) {
  const files = Array.from(fileList || []).filter(isImageFile);
  if (files.length === 0) {
    showToast('Choose JPG, PNG, or WebP images.', { type: 'error' });
    return;
  }

  showLoading('Loading images…', files.length > 1 ? `${files.length} files` : '');
  let added = 0;
  let failed = 0;
  let tooLarge = 0;

  for (const file of files) {
    if (file.size > MAX_FILE_SIZE_BYTES) {
      tooLarge += 1;
      continue;
    }
    let url = '';
    try {
      const detectedFormat = await detectImageFormat(file);
      if (!detectedFormat) {
        failed += 1;
        continue;
      }
      url = URL.createObjectURL(file);
      const dims = await readImageDimensions(url);
      state.photos.items.push({
        id: nextId('img'),
        name: file.name || 'image',
        size: file.size || 0,
        type: file.type || '',
        detectedFormat,
        width: dims.width,
        height: dims.height,
        rotation: 0,
        displayRotation: 0,
        objectUrl: url,
        file,
      });
      added += 1;
    } catch {
      if (url) URL.revokeObjectURL(url);
      failed += 1;
    }
  }

  hideLoading();

  if (state.activeTool === 'photos-to-pdf') {
    renderPhotosTool({ animateNew: added > 0 });
  }

  if (tooLarge > 0 && added === 0 && failed === 0) {
    showToast('Image is too large (max 100 MB per file).', { type: 'error' });
  } else if (failed > 0 && added === 0) {
    showToast('Invalid or unreadable image file(s).', { type: 'error' });
  } else if (failed > 0 || tooLarge > 0) {
    showToast(`Added ${added} photo(s). Skipped ${failed + tooLarge} invalid or oversized file(s).`, {
      type: 'info',
    });
  } else if (added > 0) {
    showToast(`Added ${added} ${added === 1 ? 'photo' : 'photos'}`, {
      type: 'success',
      duration: 2200,
    });
  }
}

function getPhotoScaleForRotation(item) {
  const angle = item.displayRotation ?? item.rotation ?? 0;
  if (angle === 0) return '';
  return `rotate(${angle}deg)`;
}

function renderPhotosTool() {
  if (!dom.toolBody) return;
  const items = state.photos.items;

  if (items.length === 0) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="photos-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('images', 'icon-lg')}</div>
            <p class="empty-title">Select images to convert</p>
            <p class="empty-subtitle">Add JPG, PNG, or WebP photos. Reorder, rotate, and export a clean PDF locally.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-photos-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Add Photos</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-photos-sample">
              Try with sample photos
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-photos-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputPhotos && dom.inputPhotos.click());
    const sampleBtn = el('btn-photos-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', loadSamplePhotos);
    bindWorkspaceDropzone(el('photos-dropzone'), (files) => addPhotos(files));
    return;
  }

  const totalSize = items.reduce((sum, item) => sum + item.size, 0);

  const activeFilterClass =
    state.photos.filter === 'clean'
      ? ' is-filter-clean'
      : state.photos.filter === 'bw'
      ? ' is-filter-bw'
      : '';

  const listHtml = items
    .map((item, idx) => {
      const displayW = item.rotation % 180 === 0 ? item.width : item.height;
      const displayH = item.rotation % 180 === 0 ? item.height : item.width;
      const visualAngle = item.displayRotation ?? item.rotation;
      const rotStyle = visualAngle ? `transform: rotate(${visualAngle}deg)` : '';

      return `
        <article class="photo-card" data-flip-id="${escapeHtml(item.id)}" data-photo-id="${escapeHtml(item.id)}">
          <div class="photo-card-top">
            <div class="photo-thumb-frame">
              <img
                class="photo-thumb-img${activeFilterClass}"
                src="${escapeHtml(item.objectUrl)}"
                alt="${escapeHtml(item.name)}"
                style="${rotStyle}"
              />
              <span class="photo-thumb-order">${idx + 1}</span>
            </div>
            <div class="photo-info">
              <div class="photo-name">${escapeHtml(item.name)}</div>
              <div class="photo-meta">${displayW} × ${displayH} · ${escapeHtml(formatBytes(item.size))}${
                item.rotation ? ` · ${item.rotation}°` : ''
              }</div>
            </div>
          </div>
          <div class="item-controls">
            <button
              type="button"
              class="ctrl-btn"
              data-photo-action="up"
              data-photo-id="${escapeHtml(item.id)}"
              aria-label="Move up"
              title="Move up"
              ${idx === 0 ? 'disabled' : ''}
            >${iconSvg('arrow-up', 'icon-sm')}</button>
            <button
              type="button"
              class="ctrl-btn"
              data-photo-action="down"
              data-photo-id="${escapeHtml(item.id)}"
              aria-label="Move down"
              title="Move down"
              ${idx === items.length - 1 ? 'disabled' : ''}
            >${iconSvg('arrow-down', 'icon-sm')}</button>
            <button
              type="button"
              class="ctrl-btn"
              data-photo-action="rotate"
              data-photo-id="${escapeHtml(item.id)}"
              aria-label="Rotate 90 degrees"
              title="Rotate 90°"
            >${iconSvg('rotate', 'icon-sm')}</button>
            <button
              type="button"
              class="ctrl-btn ctrl-btn-danger"
              data-photo-action="delete"
              data-photo-id="${escapeHtml(item.id)}"
              aria-label="Delete photo"
              title="Delete"
            >${iconSvg('trash', 'icon-sm')}</button>
          </div>
        </article>
      `;
    })
    .join('');

  const settingsHtml = `
    <div class="settings-group" aria-label="PDF export settings">
      <div class="settings-row">
        <span class="settings-label">Page Size</span>
        ${renderSegmented(
          'pageSize',
          [
            { value: 'a4', label: 'A4' },
            { value: 'letter', label: 'Letter' },
            { value: 'fit', label: 'Fit to Image' },
          ],
          state.photos.pageSize
        )}
      </div>
      <div class="settings-row">
        <span class="settings-label">Margins</span>
        ${renderSegmented(
          'margins',
          [
            { value: 'none', label: 'None' },
            { value: 'small', label: 'Small' },
            { value: 'clean', label: 'Clean' },
          ],
          state.photos.margins
        )}
      </div>
      <div class="settings-row">
        <span class="settings-label">Image Quality</span>
        ${renderSegmented(
          'quality',
          [
            { value: 'high', label: 'High' },
            { value: 'balanced', label: 'Balanced' },
            { value: 'compact', label: 'Compact' },
          ],
          state.photos.quality
        )}
      </div>
      <div class="settings-row">
        <span class="settings-label">Filter</span>
        ${renderSegmented(
          'filter',
          [
            { value: 'original', label: 'Original' },
            { value: 'clean', label: 'Clean Scan' },
            { value: 'bw', label: 'Crisp B&W' },
          ],
          state.photos.filter
        )}
      </div>
      <div class="settings-row">
        <label class="settings-label" for="photos-filename-input">Output Filename</label>
        <div class="field-input-wrap">
          <input
            type="text"
            id="photos-filename-input"
            class="field-input"
            value="${escapeHtml(state.photos.filename)}"
            placeholder="photos-to-pdf"
            autocomplete="off"
            spellcheck="false"
          />
          <span class="field-suffix">.pdf</span>
        </div>
      </div>
    </div>
  `;

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="workspace-header-row">
        <span class="workspace-meta">${items.length} ${items.length === 1 ? 'photo' : 'photos'} · ${escapeHtml(formatBytes(totalSize))}</span>
        <button type="button" class="strip-btn strip-btn-accent" id="btn-photos-add-more">
          ${iconSvg('plus', 'icon-sm')}
          <span>Add Photos</span>
        </button>
      </div>
      <div class="photos-layout">
        <div class="photo-list" id="photo-list">${listHtml}</div>
        <div class="photos-settings-col">${settingsHtml}</div>
      </div>
    </div>
  `;

  const countLabel = items.length === 1 ? '1 photo' : `${items.length} photos`;
  setToolCtaBar(`
    <button type="button" class="btn btn-primary" id="btn-photos-create">
      ${iconSvg('download', 'icon-sm')}
      <span>Create PDF (${countLabel})</span>
    </button>
  `);

  const addMoreBtn = el('btn-photos-add-more');
  if (addMoreBtn) addMoreBtn.addEventListener('click', () => dom.inputPhotos && dom.inputPhotos.click());

  const createBtn = el('btn-photos-create');
  if (createBtn) createBtn.addEventListener('click', exportPhotosToPdf);

  const fnInput = el('photos-filename-input');
  if (fnInput) {
    fnInput.addEventListener('input', (e) => {
      state.photos.filename = e.target.value;
    });
  }

  dom.toolBody.querySelectorAll('.segmented-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const segName = btn.getAttribute('data-seg-name');
      const segVal = btn.getAttribute('data-seg-value');
      if (!segName || !segVal) return;
      state.photos[segName] = segVal;
      updateSegmentedVisual(btn.closest('.segmented'), segVal);
      if (segName === 'filter') {
        dom.toolBody.querySelectorAll('.photo-thumb-img').forEach((img) => {
          img.classList.toggle('is-filter-clean', segVal === 'clean');
          img.classList.toggle('is-filter-bw', segVal === 'bw');
        });
      }
    });
  });

  const listEl = el('photo-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-photo-action]');
      if (!btn || btn.disabled) return;
      const action = btn.getAttribute('data-photo-action');
      const id = btn.getAttribute('data-photo-id');
      if (!action || !id) return;
      handlePhotoAction(action, id);
    });
  }
}

function handlePhotoAction(action, id) {
  const idx = state.photos.items.findIndex((item) => item.id === id);
  if (idx < 0) return;

  const listEl = el('photo-list');

  if (action === 'up' && idx > 0) {
    const prevRects = capturePositions(listEl, '.photo-card');
    const arr = state.photos.items;
    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
    renderPhotosTool();
    playFlip(el('photo-list'), '.photo-card', prevRects);
    return;
  }

  if (action === 'down' && idx < state.photos.items.length - 1) {
    const prevRects = capturePositions(listEl, '.photo-card');
    const arr = state.photos.items;
    [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
    renderPhotosTool();
    playFlip(el('photo-list'), '.photo-card', prevRects);
    return;
  }

  if (action === 'rotate') {
    const item = state.photos.items[idx];
    item.displayRotation = (item.displayRotation ?? item.rotation) + 90;
    item.rotation = item.displayRotation % 360;
    // Update smoothly in-place so CSS rotation transition animates clockwise without unwinding
    const card = dom.toolBody
      ? dom.toolBody.querySelector(`.photo-card[data-photo-id="${CSS.escape(id)}"]`)
      : null;
    if (card) {
      const img = card.querySelector('.photo-thumb-img');
      if (img) img.style.transform = getPhotoScaleForRotation(item);
      const meta = card.querySelector('.photo-meta');
      if (meta) {
        const displayW = item.rotation % 180 === 0 ? item.width : item.height;
        const displayH = item.rotation % 180 === 0 ? item.height : item.width;
        meta.textContent = `${displayW} × ${displayH} · ${formatBytes(item.size)}${
          item.rotation ? ` · ${item.rotation}°` : ''
        }`;
      }
    }
    return;
  }

  if (action === 'delete') {
    const prevRects = capturePositions(listEl, '.photo-card');
    const [removed] = state.photos.items.splice(idx, 1);
    renderPhotosTool();
    playFlip(el('photo-list'), '.photo-card', prevRects);

    // Keep object URL alive briefly for instant Undo
    let undone = false;
    const revokeTimer = setTimeout(() => {
      state.pendingRevokeTimers.delete(revokeTimer);
      if (!undone && removed.objectUrl) {
        try {
          URL.revokeObjectURL(removed.objectUrl);
        } catch {
          // Ignore revoke error
        }
      }
    }, 6000);
    if (removed.objectUrl) {
      state.pendingRevokeTimers.set(revokeTimer, removed.objectUrl);
    }

    showToast('Photo removed', {
      type: 'info',
      duration: 4200,
      actionLabel: 'Undo',
      onAction: () => {
        if (removed.objectUrl && !state.pendingRevokeTimers.has(revokeTimer)) {
          return;
        }
        undone = true;
        clearTimeout(revokeTimer);
        state.pendingRevokeTimers.delete(revokeTimer);
        state.photos.items.splice(Math.min(idx, state.photos.items.length), 0, removed);
        if (state.activeTool === 'photos-to-pdf') {
          renderPhotosTool();
        }
      },
    });
  }
}

function applyDocumentScanFilter(ctx, width, height, filterMode) {
  if (!filterMode || filterMode === 'original') return;
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;

  if (filterMode === 'clean') {
    // Subtle brightness/contrast boost + light desaturation so shadows & paper tints fade
    const contrast = 1.24;
    const brightness = 16;
    const sat = 0.45;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i];
      let g = d[i + 1];
      let b = d[i + 2];
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      r = gray + (r - gray) * sat;
      g = gray + (g - gray) * sat;
      b = gray + (b - gray) * sat;
      r = (r - 128) * contrast + 128 + brightness;
      g = (g - 128) * contrast + 128 + brightness;
      b = (b - 128) * contrast + 128 + brightness;
      d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
      d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }
    ctx.putImageData(imgData, 0, 0);
  } else if (filterMode === 'bw') {
    // Crisp grayscale + high-contrast threshold curve for clean receipt/document scans
    const blackPt = 108;
    const whitePt = 178;
    const range = whitePt - blackPt;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      let out;
      if (lum <= blackPt) out = 0;
      else if (lum >= whitePt) out = 255;
      else out = ((lum - blackPt) / range) * 255;
      d[i] = out;
      d[i + 1] = out;
      d[i + 2] = out;
    }
    ctx.putImageData(imgData, 0, 0);
  }
}

async function prepareImageForPdf(item, qualityMode, filterMode = 'original') {
  const qualityConfig = {
    high: { maxDim: 3200, jpegQuality: 0.92, preservePng: true },
    balanced: { maxDim: 2200, jpegQuality: 0.80, preservePng: false },
    compact: { maxDim: 1500, jpegQuality: 0.62, preservePng: false },
  }[qualityMode] || { maxDim: 2200, jpegQuality: 0.80, preservePng: false };

  const isPng = item.detectedFormat
    ? item.detectedFormat === 'png'
    : item.type === 'image/png' || /\.png$/i.test(item.name);
  const isJpeg = item.detectedFormat
    ? item.detectedFormat === 'jpeg'
    : item.type === 'image/jpeg' || /\.jpe?g$/i.test(item.name);
  const isWebP = item.detectedFormat
    ? item.detectedFormat === 'webp'
    : item.type === 'image/webp' || /\.webp$/i.test(item.name);

  // Fast path: untouched JPEG/PNG at High quality with no scan filter within size limits
  if (
    item.rotation === 0 &&
    !isWebP &&
    filterMode === 'original' &&
    qualityMode === 'high' &&
    Math.max(item.width, item.height) <= qualityConfig.maxDim &&
    (isJpeg || (isPng && qualityConfig.preservePng))
  ) {
    const rawBytes = new Uint8Array(await item.file.arrayBuffer());
    return {
      bytes: rawBytes,
      format: isPng ? 'png' : 'jpeg',
      width: item.width,
      height: item.height,
    };
  }

  // Decode via Image object and render rotated/scaled onto offscreen canvas
  const img = await new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not decode ${item.name}`));
    image.src = item.objectUrl;
  });

  const srcW = img.naturalWidth || item.width;
  const srcH = img.naturalHeight || item.height;
  const maxSide = Math.max(srcW, srcH);
  const scale = maxSide > qualityConfig.maxDim ? qualityConfig.maxDim / maxSide : 1;

  const drawW = Math.max(1, Math.round(srcW * scale));
  const drawH = Math.max(1, Math.round(srcH * scale));
  const rotated = item.rotation % 180 !== 0;

  const canvas = document.createElement('canvas');
  canvas.width = rotated ? drawH : drawW;
  canvas.height = rotated ? drawW : drawH;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable in this browser.');

  const usePng = isPng && qualityConfig.preservePng && filterMode === 'original';
  if (!usePng) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((item.rotation * Math.PI) / 180);
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  if (filterMode !== 'original') {
    applyDocumentScanFilter(ctx, canvas.width, canvas.height, filterMode);
  }

  const outMime = usePng ? 'image/png' : 'image/jpeg';
  const jpegQuality =
    filterMode === 'bw' && qualityMode === 'high' ? 0.85 : qualityConfig.jpegQuality;
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Image conversion failed.'))),
      outMime,
      usePng ? undefined : jpegQuality
    );
  });

  const outW = canvas.width;
  const outH = canvas.height;
  canvas.width = 0;
  canvas.height = 0;

  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    format: usePng ? 'png' : 'jpeg',
    width: outW,
    height: outH,
  };
}

async function exportPhotosToPdf() {
  if (state.photos.items.length === 0) return;

  showLoading('Creating PDF…', 'Preparing images');
  try {
    const { PDFDocument } = await getPDFLib();
    const pdfDoc = await PDFDocument.create();

    const marginPt = { none: 0, small: 24, clean: 48 }[state.photos.margins] ?? 24;
    const basePageSizes = {
      a4: [595.28, 841.89],
      letter: [612, 792],
    };

    for (let i = 0; i < state.photos.items.length; i += 1) {
      const item = state.photos.items[i];
      updateLoading(
        'Creating PDF…',
        `Image ${i + 1} of ${state.photos.items.length}`
      );
      await nextFrame();

      const prepared = await prepareImageForPdf(item, state.photos.quality, state.photos.filter);
      const embedded =
        prepared.format === 'png'
          ? await pdfDoc.embedPng(prepared.bytes)
          : await pdfDoc.embedJpg(prepared.bytes);

      const imgW = embedded.width;
      const imgH = embedded.height;

      if (state.photos.pageSize === 'fit') {
        const pageW = imgW + marginPt * 2;
        const pageH = imgH + marginPt * 2;
        const page = pdfDoc.addPage([pageW, pageH]);
        page.drawImage(embedded, {
          x: marginPt,
          y: marginPt,
          width: imgW,
          height: imgH,
        });
      } else {
        const [shortSide, longSide] = basePageSizes[state.photos.pageSize] || basePageSizes.a4;
        const isLandscape = imgW > imgH;
        const pageW = isLandscape ? longSide : shortSide;
        const pageH = isLandscape ? shortSide : longSide;
        const availW = Math.max(10, pageW - marginPt * 2);
        const availH = Math.max(10, pageH - marginPt * 2);
        const fitScale = Math.min(availW / imgW, availH / imgH);
        const drawW = imgW * fitScale;
        const drawH = imgH * fitScale;
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;

        const page = pdfDoc.addPage([pageW, pageH]);
        page.drawImage(embedded, { x, y, width: drawW, height: drawH });
      }
    }

    updateLoading('Saving PDF…', 'Finalizing document', 0.96);
    await nextFrame();

    const pdfBytes = await pdfDoc.save();
    const outName = sanitizeFilename(state.photos.filename, 'photos-to-pdf');
    const finalSize = triggerDownload(pdfBytes, outName);
    recordOutputPdf(pdfBytes, outName, 'photos-to-pdf');
    recordExportFile(pdfBytes, outName, 'application/pdf', 'photos-to-pdf');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(`PDF exported · ${formatBytes(finalSize)}`, { type: 'success', duration: 3600 });
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to create PDF.', { type: 'error', duration: 4200 });
  }
}

/* ==========================================================================
   TOOL 2: MERGE PDFs
   ========================================================================== */
async function addMergePdfs(fileList) {
  const files = Array.from(fileList || []).filter(isPdfFile);
  if (files.length === 0) {
    showToast('Choose valid PDF files.', { type: 'error' });
    return;
  }

  showLoading('Reading PDFs…', files.length > 1 ? `${files.length} files` : '');
  let added = 0;
  let encryptedCount = 0;
  let corruptCount = 0;
  let invalidCount = 0;
  let tooLargeCount = 0;

  try {
    const { PDFDocument } = await getPDFLib();

    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      updateLoading('Reading PDFs…', files.length > 1 ? `File ${i + 1} of ${files.length}` : file.name);
      await nextFrame();

      try {
        await validatePdfFile(file);
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        if (!hasPdfMagicBytes(bytes)) {
          throw new Error('Invalid PDF file');
        }
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
        const pageCount = doc.getPageCount();
        if (pageCount === 0) {
          throw new Error('This PDF contains no pages.');
        }

        state.merge.items.push({
          id: nextId('pdf'),
          name: file.name || 'document.pdf',
          size: file.size || bytes.byteLength,
          pageCount,
          bytes,
        });
        added += 1;
      } catch (err) {
        if (err && err.message === 'Invalid PDF file') {
          invalidCount += 1;
        } else if (err && String(err.message || '').includes('too large')) {
          tooLargeCount += 1;
        } else if (isPasswordError(err)) {
          encryptedCount += 1;
        } else {
          corruptCount += 1;
        }
      }
    }
  } catch (libErr) {
    hideLoading();
    showToast(libErr?.message || 'PDF engine failed to load.', { type: 'error' });
    return;
  }

  hideLoading();

  if (state.activeTool === 'merge-pdfs') {
    renderMergeTool();
  }

  const skipped = encryptedCount + corruptCount + invalidCount + tooLargeCount;
  if (tooLargeCount > 0 && added === 0 && skipped === tooLargeCount) {
    showToast('File is too large (max 100 MB per file).', { type: 'error', duration: 4200 });
  } else if (invalidCount > 0 && added === 0 && skipped === invalidCount) {
    showToast('Invalid PDF file', { type: 'error', duration: 4200 });
  } else if (encryptedCount > 0 && added === 0) {
    showToast('Password-protected PDFs cannot be merged.', { type: 'error', duration: 4200 });
  } else if (corruptCount > 0 && added === 0) {
    showToast('Could not read file. It may be corrupted or invalid.', { type: 'error', duration: 4200 });
  } else if (skipped > 0) {
    showToast(`Added ${added} PDF(s). Skipped ${skipped} invalid, oversized, or encrypted file(s).`, {
      type: 'info',
      duration: 4200,
    });
  } else if (added > 0) {
    showToast(`Added ${added} ${added === 1 ? 'PDF' : 'PDFs'}`, {
      type: 'success',
      duration: 2200,
    });
  }
}

function renderMergeTool() {
  if (!dom.toolBody) return;
  const items = state.merge.items;

  if (items.length === 0) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="merge-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('layers', 'icon-lg')}</div>
            <p class="empty-title">Select PDFs to merge</p>
            <p class="empty-subtitle">Add 2 or more PDF files. Reorder them freely and combine into one document locally.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-merge-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDFs</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-merge-sample">
              Try with sample PDFs
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-merge-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputMerge && dom.inputMerge.click());
    const sampleBtn = el('btn-merge-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', loadSampleMergePdfs);
    bindWorkspaceDropzone(el('merge-dropzone'), (files) => addMergePdfs(files));
    return;
  }

  const totalPages = items.reduce((sum, f) => sum + f.pageCount, 0);
  const totalBytes = items.reduce((sum, f) => sum + f.size, 0);

  const listHtml = items
    .map(
      (item, idx) => `
      <article class="pdf-card" data-flip-id="${escapeHtml(item.id)}" data-pdf-id="${escapeHtml(item.id)}">
        <div class="pdf-card-top">
          <div class="pdf-icon-box" aria-hidden="true">
            ${iconSvg('file', 'icon-sm')}
            <span class="pdf-icon-index">${idx + 1}</span>
          </div>
          <div class="photo-info">
            <div class="photo-name">${escapeHtml(item.name)}</div>
            <div class="photo-meta">${item.pageCount} ${item.pageCount === 1 ? 'page' : 'pages'} · ${escapeHtml(formatBytes(item.size))}</div>
          </div>
        </div>
        <div class="item-controls">
          <button
            type="button"
            class="ctrl-btn"
            data-merge-action="up"
            data-pdf-id="${escapeHtml(item.id)}"
            aria-label="Move up"
            title="Move up"
            ${idx === 0 ? 'disabled' : ''}
          >${iconSvg('arrow-up', 'icon-sm')}</button>
          <button
            type="button"
            class="ctrl-btn"
            data-merge-action="down"
            data-pdf-id="${escapeHtml(item.id)}"
            aria-label="Move down"
            title="Move down"
            ${idx === items.length - 1 ? 'disabled' : ''}
          >${iconSvg('arrow-down', 'icon-sm')}</button>
          <button
            type="button"
            class="ctrl-btn ctrl-btn-danger"
            data-merge-action="remove"
            data-pdf-id="${escapeHtml(item.id)}"
            aria-label="Remove PDF"
            title="Remove"
          >${iconSvg('trash', 'icon-sm')}</button>
        </div>
      </article>
    `
    )
    .join('');

  const settingsHtml = `
    <div class="settings-group">
      <div class="settings-row">
        <label class="settings-label" for="merge-filename-input">Output Filename</label>
        <div class="field-input-wrap">
          <input
            type="text"
            id="merge-filename-input"
            class="field-input"
            value="${escapeHtml(state.merge.filename)}"
            placeholder="merged-document"
            autocomplete="off"
            spellcheck="false"
          />
          <span class="field-suffix">.pdf</span>
        </div>
      </div>
      <div class="settings-row settings-row-inline">
        <span class="settings-label">Total Pages</span>
        <span class="workspace-meta">${totalPages} ${totalPages === 1 ? 'page' : 'pages'}</span>
      </div>
      <div class="settings-row settings-row-inline">
        <span class="settings-label">Input Size</span>
        <span class="workspace-meta">${escapeHtml(formatBytes(totalBytes))}</span>
      </div>
    </div>
  `;

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="workspace-header-row">
        <span class="workspace-meta">${items.length} ${items.length === 1 ? 'PDF' : 'PDFs'} · ${totalPages} ${totalPages === 1 ? 'page' : 'pages'}</span>
        <button type="button" class="strip-btn strip-btn-accent" id="btn-merge-add-more">
          ${iconSvg('plus', 'icon-sm')}
          <span>Add More PDFs</span>
        </button>
      </div>
      ${
        items.length < 2
          ? `<div class="info-banner">${iconSvg('info', 'icon-sm')}<span>Add at least 1 more PDF to merge them together.</span></div>`
          : ''
      }
      <div class="merge-layout">
        <div class="pdf-list" id="merge-pdf-list">${listHtml}</div>
        <div class="merge-settings-col">${settingsHtml}</div>
      </div>
    </div>
  `;

  setToolCtaBar(`
    <button type="button" class="btn btn-primary" id="btn-merge-export" ${
      items.length < 2 ? 'disabled' : ''
    }>
      ${iconSvg('layers', 'icon-sm')}
      <span>Merge ${items.length} ${items.length === 1 ? 'PDF' : 'PDFs'} (${totalPages} ${
        totalPages === 1 ? 'page' : 'pages'
      })</span>
    </button>
  `);

  const addMoreBtn = el('btn-merge-add-more');
  if (addMoreBtn) addMoreBtn.addEventListener('click', () => dom.inputMerge && dom.inputMerge.click());

  const exportBtn = el('btn-merge-export');
  if (exportBtn) exportBtn.addEventListener('click', exportMergedPdf);

  const fnInput = el('merge-filename-input');
  if (fnInput) {
    fnInput.addEventListener('input', (e) => {
      state.merge.filename = e.target.value;
    });
  }

  const listEl = el('merge-pdf-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-merge-action]');
      if (!btn || btn.disabled) return;
      const action = btn.getAttribute('data-merge-action');
      const id = btn.getAttribute('data-pdf-id');
      if (!action || !id) return;
      handleMergeAction(action, id);
    });
  }
}

function handleMergeAction(action, id) {
  const idx = state.merge.items.findIndex((item) => item.id === id);
  if (idx < 0) return;

  const listEl = el('merge-pdf-list');
  const prevRects = capturePositions(listEl, '.pdf-card');

  if (action === 'up' && idx > 0) {
    const arr = state.merge.items;
    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
    renderMergeTool();
    playFlip(el('merge-pdf-list'), '.pdf-card', prevRects);
    return;
  }

  if (action === 'down' && idx < state.merge.items.length - 1) {
    const arr = state.merge.items;
    [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
    renderMergeTool();
    playFlip(el('merge-pdf-list'), '.pdf-card', prevRects);
    return;
  }

  if (action === 'remove') {
    const [removed] = state.merge.items.splice(idx, 1);
    renderMergeTool();
    playFlip(el('merge-pdf-list'), '.pdf-card', prevRects);
    showToast('PDF removed', {
      type: 'info',
      duration: 4200,
      actionLabel: 'Undo',
      onAction: () => {
        state.merge.items.splice(Math.min(idx, state.merge.items.length), 0, removed);
        if (state.activeTool === 'merge-pdfs') {
          renderMergeTool();
        }
      },
    });
  }
}

async function exportMergedPdf() {
  if (state.merge.items.length < 2) return;

  showLoading('Merging PDFs…', `Combining ${state.merge.items.length} files`);
  try {
    const { PDFDocument } = await getPDFLib();
    const mergedDoc = await PDFDocument.create();

    for (let i = 0; i < state.merge.items.length; i += 1) {
      const item = state.merge.items[i];
      updateLoading('Merging PDFs…', `Adding ${i + 1} of ${state.merge.items.length}`);
      await nextFrame();

      const srcDoc = await PDFDocument.load(item.bytes, { ignoreEncryption: false });
      const copied = await mergedDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      copied.forEach((page) => mergedDoc.addPage(page));
    }

    updateLoading('Saving PDF…', 'Finalizing document', 0.96);
    await nextFrame();

    const outBytes = await mergedDoc.save();
    const outName = sanitizeFilename(state.merge.filename, 'merged-document');
    const finalSize = triggerDownload(outBytes, outName);
    recordOutputPdf(outBytes, outName, 'merge-pdfs');
    recordExportFile(outBytes, outName, 'application/pdf', 'merge-pdfs');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(`PDF exported · ${formatBytes(finalSize)}`, { type: 'success', duration: 3600 });
  } catch (err) {
    hideLoading();
    if (isPasswordError(err)) {
      showToast('One of the PDFs is password-protected.', { type: 'error', duration: 4200 });
    } else {
      showToast(err?.message || 'Failed to merge PDFs.', { type: 'error', duration: 4200 });
    }
  }
}

/* ==========================================================================
   TOOL 3: ORGANIZE & SPLIT
   ========================================================================== */
async function loadOrganizePdf(file) {
  if (!file || !isPdfFile(file)) {
    showToast('Choose a valid PDF file.', { type: 'error' });
    return;
  }

  const jobId = ++state.organize.renderJobId;
  showLoading('Opening PDF…', 'Reading pages');

  try {
    await validatePdfFile(file);
    clearExportFile('organize-split');
    const [{ PDFDocument }, pdfjsLib] = await Promise.all([getPDFLib(), getPdfJs()]);
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (!hasPdfMagicBytes(bytes)) {
      throw new Error('Invalid PDF file');
    }

    // Parse with pdf-lib first to get authoritative page count & rotation
    const libDoc = await PDFDocument.load(bytes, { ignoreEncryption: false });
    const totalPages = libDoc.getPageCount();
    if (totalPages === 0) {
      throw new Error('This PDF contains no pages.');
    }

    // Clone buffer before transferring to pdf.js Web Worker
    const workerBytes = bytes.slice(0);
    const loadingTask = pdfjsLib.getDocument({ data: workerBytes, isEvalSupported: false });
    const pdfJsDoc = await loadingTask.promise;

    if (jobId !== state.organize.renderJobId) {
      pdfJsDoc.destroy().catch(() => {});
      return;
    }

    // Dispose old canvases cleanly
    state.organize.canvasCache.forEach((canvas) => {
      canvas.width = 0;
      canvas.height = 0;
    });
    state.organize.canvasCache.clear();

    const pages = libDoc.getPages().map((page, idx) => ({
      id: nextId('pg'),
      origIndex: idx,
      origRotation: ((page.getRotation().angle % 360) + 360) % 360,
      addedRotation: 0,
      displayRotation: 0,
      selected: false,
    }));

    state.organize.file = {
      name: file.name || 'document.pdf',
      size: file.size || bytes.byteLength,
      bytes,
      totalPages,
    };
    state.organize.pages = pages;
    state.organize.initialPages = pages.map((p) => ({ ...p }));
    state.organize.filename = `${stripExt(file.name) || 'document'}-edited`;

    hideLoading();
    if (state.activeTool === 'organize-split') {
      renderOrganizeTool();
    }

    // Render crisp <canvas> thumbnails sequentially in background so UI stays instant
    renderOrganizeThumbnails(pdfJsDoc, totalPages, jobId);
  } catch (err) {
    hideLoading();
    if (isPasswordError(err)) {
      showToast('This PDF is password-protected and cannot be opened.', {
        type: 'error',
        duration: 4400,
      });
    } else {
      showToast(err?.message || 'Could not open PDF. It may be corrupted.', {
        type: 'error',
        duration: 4400,
      });
    }
  }
}

async function renderOrganizeThumbnails(pdfJsDoc, totalPages, jobId) {
  const targetWidth = Math.min(340, Math.round(240 * Math.min(window.devicePixelRatio || 1, 2)));

  try {
    for (let i = 0; i < totalPages; i += 1) {
      if (jobId !== state.organize.renderJobId) break;
      try {
        const page = await pdfJsDoc.getPage(i + 1);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / Math.max(1, baseViewport.width);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.className = 'page-canvas';
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;
        }

        if (jobId !== state.organize.renderJobId) {
          canvas.width = 0;
          canvas.height = 0;
          break;
        }

        state.organize.canvasCache.set(i, canvas);
        mountCachedCanvas(i, canvas);
        page.cleanup();
      } catch {
        // Keep placeholder if an individual page fails to render
      }
      await nextFrame();
    }
  } finally {
    pdfJsDoc.destroy().catch(() => {});
  }
}

function mountCachedCanvas(origIndex, canvas) {
  if (!dom.toolBody) return;
  const slots = dom.toolBody.querySelectorAll(`[data-canvas-slot="${origIndex}"]`);
  slots.forEach((slot) => {
    slot.innerHTML = '';
    slot.appendChild(canvas);
  });
}

function getSelectedOrganizePages() {
  return state.organize.pages.filter((p) => p.selected);
}

function renderOrganizeTool() {
  if (!dom.toolBody) return;
  const file = state.organize.file;

  if (!file) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="organize-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('grid', 'icon-lg')}</div>
            <p class="empty-title">Select a PDF to organize</p>
            <p class="empty-subtitle">Reorder, rotate, delete, or extract selected pages with live thumbnail previews.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-organize-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDF</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-organize-sample">
              Try with a sample PDF
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-organize-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputOrganize && dom.inputOrganize.click());
    const sampleBtn = el('btn-organize-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => loadSampleIntoTool('organize-split'));
    bindWorkspaceDropzone(el('organize-dropzone'), (files) => {
      const pdf = Array.from(files).find(isPdfFile);
      if (pdf) loadOrganizePdf(pdf);
      else showToast('Select a valid PDF file.', { type: 'error' });
    });
    return;
  }

  const pages = state.organize.pages;
  const selectedCount = getSelectedOrganizePages().length;
  const allSelected = pages.length > 0 && selectedCount === pages.length;

  const gridHtml =
    pages.length === 0
      ? `
        <div class="placeholder-card">
          <div class="placeholder-icon">${iconSvg('grid', 'icon-lg')}</div>
          <p class="placeholder-title">All pages removed</p>
          <p class="placeholder-desc">Tap Reset to bring back all ${file.totalPages} original pages.</p>
          <button type="button" class="btn btn-primary" id="btn-organize-empty-reset">
            ${iconSvg('refresh', 'icon-sm')}
            <span>Reset Pages</span>
          </button>
        </div>
      `
      : `
        <div class="page-grid" id="organize-page-grid">
          ${pages
            .map((p, idx) => {
              const movedOrRotated = p.origIndex !== idx || p.addedRotation !== 0;
              const visualAngle = p.displayRotation ?? p.addedRotation;
              const rotStyle = visualAngle
                ? `transform: rotate(${visualAngle}deg)${
                    p.addedRotation % 180 !== 0 ? ' scale(0.76)' : ''
                  }`
                : '';

              return `
                <article
                  class="page-card${p.selected ? ' is-selected' : ''}"
                  data-flip-id="${escapeHtml(p.id)}"
                  data-page-id="${escapeHtml(p.id)}"
                >
                  <div class="page-card-head">
                    <button
                      type="button"
                      class="page-card-head-left"
                      data-org-action="toggle"
                      data-page-id="${escapeHtml(p.id)}"
                      aria-pressed="${p.selected ? 'true' : 'false'}"
                      aria-label="Select page ${idx + 1}"
                    >
                      <span class="page-card-check" aria-hidden="true">${iconSvg('check', 'icon-sm')}</span>
                      <span class="page-card-num">${idx + 1}</span>
                      ${
                        movedOrRotated
                          ? `<span class="page-card-meta-tag">${
                              p.addedRotation ? `${p.addedRotation}°` : `Orig ${p.origIndex + 1}`
                            }</span>`
                          : ''
                      }
                    </button>
                    <button
                      type="button"
                      class="page-card-delete"
                      data-org-action="delete"
                      data-page-id="${escapeHtml(p.id)}"
                      aria-label="Delete page ${idx + 1}"
                      title="Delete page"
                    >
                      ${iconSvg('x', 'icon-sm')}
                    </button>
                  </div>

                  <button
                    type="button"
                    class="page-card-canvas-btn"
                    data-org-action="toggle"
                    data-page-id="${escapeHtml(p.id)}"
                    aria-pressed="${p.selected ? 'true' : 'false'}"
                    aria-label="Page ${idx + 1}${p.selected ? ', selected' : ''}"
                  >
                    <div
                      class="page-canvas-wrap"
                      data-canvas-slot="${p.origIndex}"
                      style="${rotStyle}"
                    >
                      <div class="page-canvas-placeholder">${p.origIndex + 1}</div>
                    </div>
                  </button>

                  <div class="page-card-actions">
                    <button
                      type="button"
                      class="ctrl-btn"
                      data-org-action="left"
                      data-page-id="${escapeHtml(p.id)}"
                      aria-label="Move page left"
                      title="Move left"
                      ${idx === 0 ? 'disabled' : ''}
                    >${iconSvg('arrow-left', 'icon-sm')}</button>
                    <button
                      type="button"
                      class="ctrl-btn"
                      data-org-action="right"
                      data-page-id="${escapeHtml(p.id)}"
                      aria-label="Move page right"
                      title="Move right"
                      ${idx === pages.length - 1 ? 'disabled' : ''}
                    >${iconSvg('arrow-right', 'icon-sm')}</button>
                    <button
                      type="button"
                      class="ctrl-btn"
                      data-org-action="rotate"
                      data-page-id="${escapeHtml(p.id)}"
                      aria-label="Rotate page 90 degrees"
                      title="Rotate 90°"
                    >${iconSvg('rotate', 'icon-sm')}</button>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      `;

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="source-file-card">
        <div class="source-file-info">
          <div class="source-file-name">${escapeHtml(file.name)}</div>
          <div class="source-file-meta">${pages.length} of ${file.totalPages} ${
            file.totalPages === 1 ? 'page' : 'pages'
          } · ${escapeHtml(formatBytes(file.size))}</div>
        </div>
        <button type="button" class="strip-btn" id="btn-organize-change">
          <span>Change PDF</span>
        </button>
      </div>

      <div class="action-strip" role="toolbar" aria-label="Page selection actions">
        <button type="button" class="strip-btn" id="btn-org-select-all" ${
          pages.length === 0 || allSelected ? 'disabled' : ''
        }>Select All</button>
        <button type="button" class="strip-btn" id="btn-org-clear" ${
          selectedCount === 0 ? 'disabled' : ''
        }>Clear</button>
        <button type="button" class="strip-btn" id="btn-org-reset">Reset</button>
      </div>

      ${gridHtml}
    </div>
  `;

  // Mount already-rendered canvases synchronously so zero flicker occurs
  pages.forEach((p) => {
    const cached = state.organize.canvasCache.get(p.origIndex);
    if (cached) mountCachedCanvas(p.origIndex, cached);
  });

  updateOrganizeCtaBar();

  const changeBtn = el('btn-organize-change');
  if (changeBtn) changeBtn.addEventListener('click', () => dom.inputOrganize && dom.inputOrganize.click());

  const selectAllBtn = el('btn-org-select-all');
  if (selectAllBtn) {
    selectAllBtn.addEventListener('click', () => {
      state.organize.pages.forEach((p) => {
        p.selected = true;
      });
      syncOrganizeSelectionUI();
    });
  }

  const clearBtn = el('btn-org-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.organize.pages.forEach((p) => {
        p.selected = false;
      });
      syncOrganizeSelectionUI();
    });
  }

  const resetPages = () => {
    state.organize.pages = state.organize.initialPages.map((p) => ({ ...p, selected: false }));
    renderOrganizeTool();
    showToast('Pages reset to original order', { type: 'info', duration: 2000 });
  };

  const resetBtn = el('btn-org-reset');
  if (resetBtn) resetBtn.addEventListener('click', resetPages);

  const emptyResetBtn = el('btn-organize-empty-reset');
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetPages);

  const gridEl = el('organize-page-grid');
  if (gridEl) {
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-org-action]');
      if (!btn || btn.disabled) return;
      const action = btn.getAttribute('data-org-action');
      const id = btn.getAttribute('data-page-id');
      if (!action || !id) return;
      handleOrganizeAction(action, id);
    });
  }
}

function updateOrganizeCtaBar() {
  const pages = state.organize.pages;
  const selectedCount = getSelectedOrganizePages().length;
  setToolCtaBar(`
    <button type="button" class="btn btn-secondary" id="btn-org-save" ${
      pages.length === 0 ? 'disabled' : ''
    }>Save Edited PDF</button>
    <button type="button" class="btn btn-primary" id="btn-org-extract" ${
      selectedCount === 0 ? 'disabled' : ''
    }>Extract Selected (${selectedCount})</button>
  `);

  const saveBtn = el('btn-org-save');
  if (saveBtn) saveBtn.addEventListener('click', () => exportOrganizePdf(false));

  const extractBtn = el('btn-org-extract');
  if (extractBtn) extractBtn.addEventListener('click', () => exportOrganizePdf(true));
}

function syncOrganizeSelectionUI() {
  if (!dom.toolBody) return;
  const pages = state.organize.pages;
  const selectedCount = getSelectedOrganizePages().length;
  const allSelected = pages.length > 0 && selectedCount === pages.length;

  pages.forEach((p, idx) => {
    const card = dom.toolBody.querySelector(`.page-card[data-page-id="${CSS.escape(p.id)}"]`);
    if (!card) return;
    card.classList.toggle('is-selected', p.selected);
    const toggleBtn = card.querySelector('.page-card-canvas-btn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', p.selected ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', `Page ${idx + 1}${p.selected ? ', selected' : ''}`);
    }
    const headBtn = card.querySelector('.page-card-head-left');
    if (headBtn) {
      headBtn.setAttribute('aria-pressed', p.selected ? 'true' : 'false');
    }
  });

  const selectAllBtn = el('btn-org-select-all');
  if (selectAllBtn) selectAllBtn.disabled = pages.length === 0 || allSelected;
  const clearBtn = el('btn-org-clear');
  if (clearBtn) clearBtn.disabled = selectedCount === 0;

  updateOrganizeCtaBar();
}

function handleOrganizeAction(action, id) {
  const idx = state.organize.pages.findIndex((p) => p.id === id);
  if (idx < 0) return;

  if (action === 'toggle') {
    state.organize.pages[idx].selected = !state.organize.pages[idx].selected;
    syncOrganizeSelectionUI();
    return;
  }

  if (action === 'rotate') {
    const page = state.organize.pages[idx];
    page.displayRotation = (page.displayRotation ?? page.addedRotation) + 90;
    page.addedRotation = page.displayRotation % 360;
    const card = dom.toolBody
      ? dom.toolBody.querySelector(`.page-card[data-page-id="${CSS.escape(id)}"]`)
      : null;
    if (card) {
      const wrap = card.querySelector('.page-canvas-wrap');
      if (wrap) {
        wrap.style.transform = page.displayRotation
          ? `rotate(${page.displayRotation}deg)${page.addedRotation % 180 !== 0 ? ' scale(0.76)' : ''}`
          : '';
      }
      const headLeft = card.querySelector('.page-card-head-left');
      if (headLeft) {
        const movedOrRotated = page.origIndex !== idx || page.addedRotation !== 0;
        headLeft.innerHTML = `
          <span class="page-card-check" aria-hidden="true">${iconSvg('check', 'icon-sm')}</span>
          <span class="page-card-num">${idx + 1}</span>
          ${
            movedOrRotated
              ? `<span class="page-card-meta-tag">${
                  page.addedRotation ? `${page.addedRotation}°` : `Orig ${page.origIndex + 1}`
                }</span>`
              : ''
          }
        `;
      }
    }
    return;
  }

  const gridEl = el('organize-page-grid');
  const prevRects = capturePositions(gridEl, '.page-card');

  if (action === 'left' && idx > 0) {
    const arr = state.organize.pages;
    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
    renderOrganizeTool();
    playFlip(el('organize-page-grid'), '.page-card', prevRects);
    return;
  }

  if (action === 'right' && idx < state.organize.pages.length - 1) {
    const arr = state.organize.pages;
    [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
    renderOrganizeTool();
    playFlip(el('organize-page-grid'), '.page-card', prevRects);
    return;
  }

  if (action === 'delete') {
    const [removed] = state.organize.pages.splice(idx, 1);
    renderOrganizeTool();
    playFlip(el('organize-page-grid'), '.page-card', prevRects);
    showToast(`Page ${idx + 1} deleted`, {
      type: 'info',
      duration: 4200,
      actionLabel: 'Undo',
      onAction: () => {
        state.organize.pages.splice(Math.min(idx, state.organize.pages.length), 0, removed);
        if (state.activeTool === 'organize-split') {
          renderOrganizeTool();
        }
      },
    });
  }
}

async function exportOrganizePdf(selectedOnly) {
  const file = state.organize.file;
  if (!file) return;

  const targetPages = selectedOnly ? getSelectedOrganizePages() : state.organize.pages;
  if (targetPages.length === 0) return;

  showLoading(selectedOnly ? 'Extracting pages…' : 'Saving PDF…', `${targetPages.length} pages`);
  try {
    const { PDFDocument, degrees } = await getPDFLib();
    const srcDoc = await PDFDocument.load(file.bytes, { ignoreEncryption: false });
    const outDoc = await PDFDocument.create();

    const indices = targetPages.map((p) => p.origIndex);
    const copied = await outDoc.copyPages(srcDoc, indices);

    copied.forEach((copiedPage, i) => {
      const meta = targetPages[i];
      if (meta.addedRotation !== 0) {
        const currentAngle = copiedPage.getRotation().angle || 0;
        const nextAngle = ((currentAngle + meta.addedRotation) % 360 + 360) % 360;
        copiedPage.setRotation(degrees(nextAngle));
      }
      outDoc.addPage(copiedPage);
    });

    await nextFrame();
    const outBytes = await outDoc.save();
    const baseName = stripExt(file.name) || 'document';
    const suffix = selectedOnly ? 'extracted' : 'edited';
    const outName = sanitizeFilename(`${baseName}-${suffix}`, `${baseName}-${suffix}`);
    const finalSize = triggerDownload(outBytes, outName);
    recordOutputPdf(outBytes, outName, 'organize-split');
    recordExportFile(outBytes, outName, 'application/pdf', 'organize-split');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(
      `${selectedOnly ? 'Extracted' : 'PDF exported'} · ${formatBytes(finalSize)}`,
      { type: 'success', duration: 3600 }
    );
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to export PDF.', { type: 'error', duration: 4200 });
  }
}

/* Shared PDF Validation Helper for Tools 4–7 */
async function parseSinglePdfFile(file) {
  if (!file || !isPdfFile(file)) {
    throw new Error('Invalid PDF file');
  }
  await validatePdfFile(file);
  const { PDFDocument } = await getPDFLib();
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (!hasPdfMagicBytes(bytes)) {
    throw new Error('Invalid PDF file');
  }
  const libDoc = await PDFDocument.load(bytes, { ignoreEncryption: false });
  const totalPages = libDoc.getPageCount();
  if (totalPages === 0) {
    throw new Error('This PDF contains no pages.');
  }
  const firstSize = libDoc.getPage(0).getSize();
  return {
    name: file.name || 'document.pdf',
    size: file.size || bytes.byteLength,
    bytes,
    totalPages,
    page1WidthPt: firstSize.width,
    page1HeightPt: firstSize.height,
  };
}

function handlePdfLoadError(err) {
  hideLoading();
  if (isPasswordError(err)) {
    showToast('This PDF is password-protected and cannot be opened.', {
      type: 'error',
      duration: 4400,
    });
  } else {
    showToast(err?.message || 'Could not open PDF. It may be corrupted.', {
      type: 'error',
      duration: 4400,
    });
  }
}

/* ==========================================================================
   TOOL 4: COMPRESS PDF
   ========================================================================== */
const COMPRESS_PRESETS = {
  compact: { label: 'Compact', quality: 0.55, scale: 1.0, hint: 'Smallest file size, ideal for sharing and email.' },
  balanced: { label: 'Balanced', quality: 0.72, scale: 1.35, hint: 'Recommended mix of sharp text and reduced size.' },
  high: { label: 'High Quality', quality: 0.85, scale: 1.75, hint: 'Crisp detail with light compression.' },
};

async function loadCompressPdf(file) {
  showLoading('Opening PDF…', 'Reading file');
  try {
    const parsed = await parseSinglePdfFile(file);
    state.compress.file = parsed;
    state.compress.result = null;
    clearExportFile('compress-pdf');
    if (state.lastOutputPdf && state.lastOutputPdf.sourceToolId === 'compress-pdf') {
      state.lastOutputPdf = null;
    }
    hideLoading();
    if (state.activeTool === 'compress-pdf') renderCompressTool();
  } catch (err) {
    handlePdfLoadError(err);
  }
}

async function runCompressPdf() {
  const file = state.compress.file;
  if (!file) return;

  const presetKey = state.compress.preset;
  const preset = COMPRESS_PRESETS[presetKey] || COMPRESS_PRESETS.balanced;

  showLoading('Compressing PDF…', `Page 1 of ${file.totalPages}`);
  let pdfJsDoc = null;
  try {
    const [{ PDFDocument }, pdfjsLib] = await Promise.all([getPDFLib(), getPdfJs()]);
    const workerBytes = file.bytes.slice(0);
    pdfJsDoc = await pdfjsLib.getDocument({ data: workerBytes, isEvalSupported: false }).promise;
    const outDoc = await PDFDocument.create();

    for (let i = 0; i < file.totalPages; i += 1) {
      updateLoading('Compressing PDF…', `Compressing page ${i + 1} of ${file.totalPages}…`);
      await nextFrame();

      const page = await pdfJsDoc.getPage(i + 1);
      const baseViewport = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: preset.scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas is unavailable in this browser.');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport }).promise;

      const jpegBlob = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Failed to encode compressed page.'))),
          'image/jpeg',
          preset.quality
        );
      });

      const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
      const embedded = await outDoc.embedJpg(jpegBytes);
      const outPage = outDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });

      canvas.width = 0;
      canvas.height = 0;
      page.cleanup();
    }

    updateLoading('Finalizing PDF…', 'Saving document', 0.96);
    await nextFrame();

    const outBytes = await outDoc.save({ useObjectStreams: true });
    const baseName = stripExt(file.name) || 'document';
    const isSmaller = outBytes.byteLength < file.size;
    state.compress.result = {
      bytes: outBytes,
      size: outBytes.byteLength,
      preset: presetKey,
      filename: sanitizeFilename(`${baseName}-compressed`, `${baseName}-compressed`),
    };

    if (isSmaller) {
      recordOutputPdf(outBytes, state.compress.result.filename, 'compress-pdf');
      recordExportFile(outBytes, state.compress.result.filename, 'application/pdf', 'compress-pdf');
      const savedBytes = file.size - outBytes.byteLength;
      recordExportStat({ bytesSaved: savedBytes });
    } else {
      clearExportFile('compress-pdf');
      const origOutName = sanitizeFilename(baseName, 'document');
      recordOutputPdf(file.bytes, origOutName, 'compress-pdf');
    }

    hideLoading();
    triggerHaptic(15);
    if (state.activeTool === 'compress-pdf') renderCompressTool();

    if (isSmaller) {
      const pct = Math.max(1, Math.round(((file.size - outBytes.byteLength) / file.size) * 100));
      showToast(`Compressed · ${pct}% smaller`, { type: 'success', duration: 3200 });
    } else {
      showToast('Already optimal — original file is smaller', { type: 'info', duration: 3600 });
    }
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to compress PDF.', { type: 'error', duration: 4200 });
  } finally {
    if (pdfJsDoc) pdfJsDoc.destroy().catch(() => {});
  }
}

function renderCompressTool() {
  if (!dom.toolBody) return;
  const file = state.compress.file;

  if (!file) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="compress-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('minimize', 'icon-lg')}</div>
            <p class="empty-title">Select a PDF to compress</p>
            <p class="empty-subtitle">Reduce file size with quality control and exact before-and-after size savings.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-compress-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDF</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-compress-sample">
              Try with a sample PDF
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-compress-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputCompress && dom.inputCompress.click());
    const sampleBtn = el('btn-compress-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => loadSampleIntoTool('compress-pdf'));
    bindWorkspaceDropzone(el('compress-dropzone'), (files) => {
      const pdf = Array.from(files).find(isPdfFile);
      if (pdf) loadCompressPdf(pdf);
      else showToast('Select a valid PDF file.', { type: 'error' });
    });
    return;
  }

  const preset = COMPRESS_PRESETS[state.compress.preset] || COMPRESS_PRESETS.balanced;
  const result = state.compress.result;
  const isUpToDate = result && result.preset === state.compress.preset;

  let resultHtml = '';
  const isResultSmaller = isUpToDate && result.size < file.size;

  if (isUpToDate) {
    const savedBytes = file.size - result.size;
    const isSmaller = savedBytes > 0;
    const pctSaved = isSmaller ? Math.round((savedBytes / file.size) * 100) : 0;

    resultHtml = `
      <div class="result-card" aria-live="polite">
        <div class="result-header">
          <span class="result-status ${isSmaller ? 'is-saved' : 'is-neutral'}">
            ${iconSvg(isSmaller ? 'check' : 'info', isSmaller ? 'icon-sm check-draw' : 'icon-sm')}
            <span>${isSmaller ? 'Compression complete' : 'Already optimal — original file is smaller'}</span>
          </span>
          ${isSmaller ? `<span class="result-badge">-${pctSaved}%</span>` : ''}
        </div>
        <div class="result-metrics">
          <div class="result-metric-col">
            <span class="result-metric-label">Before</span>
            <span class="result-metric-value">${escapeHtml(formatBytes(file.size))}</span>
          </div>
          ${iconSvg('arrow-right', 'icon-sm result-arrow')}
          <div class="result-metric-col">
            <span class="result-metric-label">After</span>
            <span class="result-metric-value">${escapeHtml(formatBytes(result.size))}</span>
          </div>
        </div>
        <p class="result-note">
          ${
            isSmaller
              ? `Saved ${escapeHtml(formatBytes(savedBytes))} using ${escapeHtml(preset.label)} mode.`
              : state.compress.preset === 'compact'
              ? 'This PDF is already tightly optimized. Keeping the original preserves smaller size and sharper text.'
              : 'Rebuilding in this mode did not shrink the file. Try Compact Mode or keep the smaller original PDF.'
          }
        </p>
      </div>
    `;
  }

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="source-file-card">
        <div class="source-file-info">
          <div class="source-file-name">${escapeHtml(file.name)}</div>
          <div class="source-file-meta">${file.totalPages} ${
            file.totalPages === 1 ? 'page' : 'pages'
          } · ${escapeHtml(formatBytes(file.size))}</div>
        </div>
        <button type="button" class="strip-btn" id="btn-compress-change">
          <span>Change PDF</span>
        </button>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span class="settings-label">Compression Preset</span>
          ${renderSegmented(
            'compressPreset',
            [
              { value: 'compact', label: 'Compact' },
              { value: 'balanced', label: 'Balanced' },
              { value: 'high', label: 'High Quality' },
            ],
            state.compress.preset
          )}
          <span class="settings-hint" id="compress-preset-hint">${escapeHtml(preset.hint)}</span>
        </div>
      </div>

      ${resultHtml}
    </div>
  `;

  if (isResultSmaller) {
    const shareFile =
      state.lastExportByTool['compress-pdf'] ||
      new File([result.bytes], result.filename, { type: 'application/pdf' });
    const showShare = canShareFile(shareFile);
    setToolCtaBar(`
      <button type="button" class="btn btn-primary" id="btn-compress-download">
        ${iconSvg('download', 'icon-sm')}
        <span>Download Compressed PDF</span>
      </button>
      ${
        showShare
          ? `<button type="button" class="btn btn-share" id="btn-tool-share" aria-label="Share ${escapeHtml(
              shareFile.name
            )}">${iconSvg('share', 'icon-sm')}<span>Share</span></button>`
          : ''
      }
    `);
    const dlBtn = el('btn-compress-download');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        const size = triggerDownload(result.bytes, result.filename);
        showToast(`PDF exported · ${formatBytes(size)}`, { type: 'success', duration: 3400 });
      });
    }
    const shareBtn = el('btn-tool-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => shareOutputFile(shareFile));
    }
  } else if (isUpToDate) {
    const canTryCompact = state.compress.preset !== 'compact';
    const origOutName = sanitizeFilename(stripExt(file.name) || 'document', 'document');
    const origShareFile = canTryCompact
      ? null
      : new File([file.bytes], origOutName, { type: 'application/pdf' });
    const showOrigShare = Boolean(origShareFile && canShareFile(origShareFile));
    setToolCtaBar(
      canTryCompact
        ? `
          <button type="button" class="btn btn-secondary" id="btn-compress-keep">Keep Original PDF</button>
          <button type="button" class="btn btn-primary" id="btn-compress-compact">Try Compact Mode</button>
        `
        : `
          <button type="button" class="btn btn-primary" id="btn-compress-keep">
            ${iconSvg('download', 'icon-sm')}
            <span>Keep Original PDF</span>
          </button>
          ${
            showOrigShare
              ? `<button type="button" class="btn btn-share" id="btn-tool-share" aria-label="Share ${escapeHtml(
                  origShareFile.name
                )}">${iconSvg('share', 'icon-sm')}<span>Share</span></button>`
              : ''
          }
        `
    );
    const keepBtn = el('btn-compress-keep');
    if (keepBtn) {
      keepBtn.addEventListener('click', () => {
        const size = triggerDownload(file.bytes, origOutName);
        showToast(`Original kept · ${formatBytes(size)}`, { type: 'success', duration: 3200 });
      });
    }
    const shareBtn = el('btn-tool-share');
    if (shareBtn && origShareFile) {
      shareBtn.addEventListener('click', () => shareOutputFile(origShareFile));
    }
    const compactBtn = el('btn-compress-compact');
    if (compactBtn) {
      compactBtn.addEventListener('click', () => {
        state.compress.preset = 'compact';
        state.compress.result = null;
        renderCompressTool();
        runCompressPdf();
      });
    }
  } else {
    setToolCtaBar(`
      <button type="button" class="btn btn-primary" id="btn-compress-run">
        ${iconSvg('minimize', 'icon-sm')}
        <span>Compress PDF</span>
      </button>
    `);
    const runBtn = el('btn-compress-run');
    if (runBtn) runBtn.addEventListener('click', runCompressPdf);
  }

  const changeBtn = el('btn-compress-change');
  if (changeBtn) changeBtn.addEventListener('click', () => dom.inputCompress && dom.inputCompress.click());

  dom.toolBody.querySelectorAll('[data-seg-name="compressPreset"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val || val === state.compress.preset) return;
      state.compress.preset = val;
      state.compress.result = null;
      if (state.lastOutputPdf && state.lastOutputPdf.sourceToolId === 'compress-pdf') {
        state.lastOutputPdf = null;
      }
      renderCompressTool();
    });
  });
}

/* ==========================================================================
   TOOL 5: PDF TO IMAGES
   ========================================================================== */
async function loadPdfImagesFile(file) {
  const jobId = ++state.pdfImages.renderJobId;
  showLoading('Opening PDF…', 'Reading pages');
  try {
    const parsed = await parseSinglePdfFile(file);
    clearExportFile('pdf-to-images');
    const workerBytes = parsed.bytes.slice(0);
    const pdfjsLib = await getPdfJs();
    const pdfJsDoc = await pdfjsLib.getDocument({ data: workerBytes, isEvalSupported: false }).promise;

    if (jobId !== state.pdfImages.renderJobId) {
      pdfJsDoc.destroy().catch(() => {});
      return;
    }

    disposeCanvasMap(state.pdfImages.canvasCache);
    state.pdfImages.file = parsed;
    state.pdfImages.pages = Array.from({ length: parsed.totalPages }, (_, i) => ({
      index: i,
      selected: true,
    }));

    hideLoading();
    if (state.activeTool === 'pdf-to-images') renderPdfImagesTool();

    renderPdfImageThumbnails(pdfJsDoc, parsed.totalPages, jobId);
  } catch (err) {
    handlePdfLoadError(err);
  }
}

async function renderPdfImageThumbnails(pdfJsDoc, totalPages, jobId) {
  const targetWidth = Math.min(340, Math.round(240 * Math.min(window.devicePixelRatio || 1, 2)));
  try {
    for (let i = 0; i < totalPages; i += 1) {
      if (jobId !== state.pdfImages.renderJobId) break;
      try {
        const page = await pdfJsDoc.getPage(i + 1);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / Math.max(1, baseViewport.width);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.className = 'page-canvas';
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;
        }

        if (jobId !== state.pdfImages.renderJobId) {
          canvas.width = 0;
          canvas.height = 0;
          break;
        }

        state.pdfImages.canvasCache.set(i, canvas);
        if (state.activeTool === 'pdf-to-images' && dom.toolBody) {
          const slot = dom.toolBody.querySelector(`[data-img-canvas-slot="${i}"]`);
          if (slot) {
            slot.innerHTML = '';
            slot.appendChild(canvas);
          }
        }
        page.cleanup();
      } catch {
        // Keep placeholder if page fails
      }
      await nextFrame();
    }
  } finally {
    pdfJsDoc.destroy().catch(() => {});
  }
}

async function renderPageToImageBlob(pdfJsDoc, pageIndex, format, scale) {
  const page = await pdfJsDoc.getPage(pageIndex + 1);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable in this browser.');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvasContext: ctx, viewport }).promise;
  const mime = format === 'png' ? 'image/png' : 'image/jpeg';
  const quality = format === 'png' ? undefined : 0.9;

  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Image export failed.'))),
      mime,
      quality
    );
  });

  canvas.width = 0;
  canvas.height = 0;
  page.cleanup();
  return blob;
}

async function exportSinglePdfImage(pageIndex) {
  const file = state.pdfImages.file;
  if (!file) return;

  const format = state.pdfImages.format;
  const ext = format === 'png' ? 'png' : 'jpg';
  const scale = state.pdfImages.resolution === 'sharp' ? 2.5 : 1.5;

  showLoading(`Exporting page ${pageIndex + 1}…`, format.toUpperCase());
  let pdfJsDoc = null;
  try {
    const pdfjsLib = await getPdfJs();
    pdfJsDoc = await pdfjsLib.getDocument({ data: file.bytes.slice(0), isEvalSupported: false }).promise;
    const blob = await renderPageToImageBlob(pdfJsDoc, pageIndex, format, scale);
    const baseName = stripExt(file.name) || 'document';
    const outName = `${baseName}-page-${String(pageIndex + 1).padStart(2, '0')}.${ext}`;
    const size = triggerBlobDownload(blob, outName);
    recordExportFile(blob, outName, format === 'png' ? 'image/png' : 'image/jpeg', 'pdf-to-images');
    recordExportStat();
    hideLoading();
    triggerHaptic(15);
    showToast(`${ext.toUpperCase()} exported · ${formatBytes(size)}`, {
      type: 'success',
      duration: 3200,
    });
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to export image.', { type: 'error', duration: 4000 });
  } finally {
    if (pdfJsDoc) pdfJsDoc.destroy().catch(() => {});
  }
}

async function exportSelectedPdfImages() {
  const file = state.pdfImages.file;
  if (!file) return;

  const selected = state.pdfImages.pages.filter((p) => p.selected);
  if (selected.length === 0) return;

  if (selected.length === 1) {
    await exportSinglePdfImage(selected[0].index);
    return;
  }

  const format = state.pdfImages.format;
  const ext = format === 'png' ? 'png' : 'jpg';
  const scale = state.pdfImages.resolution === 'sharp' ? 2.5 : 1.5;
  const baseName = stripExt(file.name) || 'document';

  showLoading('Exporting images…', `Preparing ${selected.length} pages`);
  let pdfJsDoc = null;
  try {
    const [pdfjsLib, JSZip] = await Promise.all([getPdfJs(), getJSZip()]);
    pdfJsDoc = await pdfjsLib.getDocument({ data: file.bytes.slice(0), isEvalSupported: false }).promise;
    const zip = new JSZip();

    for (let i = 0; i < selected.length; i += 1) {
      const pIdx = selected[i].index;
      updateLoading('Exporting images…', `Rendering page ${i + 1} of ${selected.length}…`);
      await nextFrame();
      const blob = await renderPageToImageBlob(pdfJsDoc, pIdx, format, scale);
      const entryName = `${baseName}-page-${String(pIdx + 1).padStart(2, '0')}.${ext}`;
      zip.file(entryName, blob);
    }

    updateLoading('Packaging ZIP…', 'Finalizing archive', 0.96);
    await nextFrame();
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const zipName = `${baseName}-images.zip`;
    const size = triggerBlobDownload(zipBlob, zipName);
    recordExportFile(zipBlob, zipName, 'application/zip', 'pdf-to-images');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(`ZIP exported · ${formatBytes(size)}`, { type: 'success', duration: 3600 });
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to export images.', { type: 'error', duration: 4200 });
  } finally {
    if (pdfJsDoc) pdfJsDoc.destroy().catch(() => {});
  }
}

function updatePdfImagesCtaBar() {
  const selected = state.pdfImages.pages.filter((p) => p.selected);
  const formatUpper = state.pdfImages.format === 'png' ? 'PNG' : 'JPG';
  let label = 'Select Pages to Export';
  if (selected.length === 1) {
    label = `Export Page ${selected[0].index + 1} as ${formatUpper}`;
  } else if (selected.length > 1) {
    label = `Export ${selected.length} Pages as ZIP`;
  }

  setToolCtaBar(`
    <button type="button" class="btn btn-primary" id="btn-pdf-img-export" ${
      selected.length === 0 ? 'disabled' : ''
    }>
      ${iconSvg('download', 'icon-sm')}
      <span>${escapeHtml(label)}</span>
    </button>
  `);

  const expBtn = el('btn-pdf-img-export');
  if (expBtn) expBtn.addEventListener('click', exportSelectedPdfImages);
}

function syncPdfImagesSelectionUI() {
  if (!dom.toolBody) return;
  const pages = state.pdfImages.pages;
  const selectedCount = pages.filter((p) => p.selected).length;
  const allSelected = pages.length > 0 && selectedCount === pages.length;

  pages.forEach((p) => {
    const card = dom.toolBody.querySelector(`.page-card[data-img-page="${p.index}"]`);
    if (!card) return;
    card.classList.toggle('is-selected', p.selected);
    const toggleBtn = card.querySelector('.page-card-canvas-btn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', p.selected ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', `Page ${p.index + 1}${p.selected ? ', selected' : ''}`);
    }
    const headBtn = card.querySelector('.page-card-head-left');
    if (headBtn) {
      headBtn.setAttribute('aria-pressed', p.selected ? 'true' : 'false');
    }
  });

  const selAllBtn = el('btn-img-select-all');
  if (selAllBtn) selAllBtn.disabled = pages.length === 0 || allSelected;
  const clearBtn = el('btn-img-clear');
  if (clearBtn) clearBtn.disabled = selectedCount === 0;
  const metaEl = el('img-selected-meta');
  if (metaEl) metaEl.textContent = `${selectedCount} of ${pages.length} selected`;

  updatePdfImagesCtaBar();
}

function renderPdfImagesTool() {
  if (!dom.toolBody) return;
  const file = state.pdfImages.file;

  if (!file) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="pdf-images-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('image-export', 'icon-lg')}</div>
            <p class="empty-title">Select a PDF to export</p>
            <p class="empty-subtitle">Turn individual pages into sharp JPG or PNG images, or save multiple pages as a ZIP.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-pdf-img-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDF</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-pdf-img-sample">
              Try with a sample PDF
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-pdf-img-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputPdfImages && dom.inputPdfImages.click());
    const sampleBtn = el('btn-pdf-img-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => loadSampleIntoTool('pdf-to-images'));
    bindWorkspaceDropzone(el('pdf-images-dropzone'), (files) => {
      const pdf = Array.from(files).find(isPdfFile);
      if (pdf) loadPdfImagesFile(pdf);
      else showToast('Select a valid PDF file.', { type: 'error' });
    });
    return;
  }

  const pages = state.pdfImages.pages;
  const selectedCount = pages.filter((p) => p.selected).length;
  const allSelected = pages.length > 0 && selectedCount === pages.length;

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="source-file-card">
        <div class="source-file-info">
          <div class="source-file-name">${escapeHtml(file.name)}</div>
          <div class="source-file-meta">${file.totalPages} ${
            file.totalPages === 1 ? 'page' : 'pages'
          } · ${escapeHtml(formatBytes(file.size))}</div>
        </div>
        <button type="button" class="strip-btn" id="btn-pdf-img-change">
          <span>Change PDF</span>
        </button>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span class="settings-label">Format</span>
          ${renderSegmented(
            'imgFormat',
            [
              { value: 'jpg', label: 'JPG' },
              { value: 'png', label: 'PNG' },
            ],
            state.pdfImages.format
          )}
        </div>
        <div class="settings-row">
          <span class="settings-label">Resolution</span>
          ${renderSegmented(
            'imgRes',
            [
              { value: 'standard', label: 'Standard 1.5x' },
              { value: 'sharp', label: 'Sharp 2.5x' },
            ],
            state.pdfImages.resolution
          )}
        </div>
      </div>

      <div class="action-strip" role="toolbar" aria-label="Image export selection">
        <button type="button" class="strip-btn" id="btn-img-select-all" ${
          allSelected ? 'disabled' : ''
        }>Select All</button>
        <button type="button" class="strip-btn" id="btn-img-clear" ${
          selectedCount === 0 ? 'disabled' : ''
        }>Clear</button>
        <span class="strip-spacer"></span>
        <span class="workspace-meta" id="img-selected-meta">${selectedCount} of ${pages.length} selected</span>
      </div>

      <div class="page-grid" id="pdf-images-grid">
        ${pages
          .map(
            (p) => `
          <article class="page-card${p.selected ? ' is-selected' : ''}" data-img-page="${p.index}">
            <div class="page-card-head">
              <button
                type="button"
                class="page-card-head-left"
                data-img-toggle="${p.index}"
                aria-pressed="${p.selected ? 'true' : 'false'}"
                aria-label="Select page ${p.index + 1}"
              >
                <span class="page-card-check" aria-hidden="true">${iconSvg('check', 'icon-sm')}</span>
                <span class="page-card-num">${p.index + 1}</span>
              </button>
              <button
                type="button"
                class="page-card-download"
                data-img-download="${p.index}"
                aria-label="Download page ${p.index + 1}"
                title="Download page ${p.index + 1}"
              >
                ${iconSvg('download', 'icon-sm')}
              </button>
            </div>
            <button
              type="button"
              class="page-card-canvas-btn"
              data-img-toggle="${p.index}"
              aria-pressed="${p.selected ? 'true' : 'false'}"
              aria-label="Page ${p.index + 1}${p.selected ? ', selected' : ''}"
            >
              <div class="page-canvas-wrap" data-img-canvas-slot="${p.index}">
                <div class="page-canvas-placeholder">${p.index + 1}</div>
              </div>
            </button>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  // Mount already-cached canvases instantaneously
  pages.forEach((p) => {
    const cached = state.pdfImages.canvasCache.get(p.index);
    if (cached) {
      const slot = dom.toolBody.querySelector(`[data-img-canvas-slot="${p.index}"]`);
      if (slot) {
        slot.innerHTML = '';
        slot.appendChild(cached);
      }
    }
  });

  updatePdfImagesCtaBar();

  const changeBtn = el('btn-pdf-img-change');
  if (changeBtn) changeBtn.addEventListener('click', () => dom.inputPdfImages && dom.inputPdfImages.click());

  const selAllBtn = el('btn-img-select-all');
  if (selAllBtn) {
    selAllBtn.addEventListener('click', () => {
      state.pdfImages.pages.forEach((p) => {
        p.selected = true;
      });
      syncPdfImagesSelectionUI();
    });
  }

  const clearBtn = el('btn-img-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.pdfImages.pages.forEach((p) => {
        p.selected = false;
      });
      syncPdfImagesSelectionUI();
    });
  }

  dom.toolBody.querySelectorAll('[data-seg-name="imgFormat"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val) return;
      state.pdfImages.format = val;
      updateSegmentedVisual(btn.closest('.segmented'), val);
      updatePdfImagesCtaBar();
    });
  });

  dom.toolBody.querySelectorAll('[data-seg-name="imgRes"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val) return;
      state.pdfImages.resolution = val;
      updateSegmentedVisual(btn.closest('.segmented'), val);
    });
  });

  const gridEl = el('pdf-images-grid');
  if (gridEl) {
    gridEl.addEventListener('click', (e) => {
      const dlBtn = e.target.closest('[data-img-download]');
      if (dlBtn) {
        const idx = Number(dlBtn.getAttribute('data-img-download'));
        if (Number.isInteger(idx)) exportSinglePdfImage(idx);
        return;
      }
      const toggleBtn = e.target.closest('[data-img-toggle]');
      if (toggleBtn) {
        const idx = Number(toggleBtn.getAttribute('data-img-toggle'));
        const item = state.pdfImages.pages.find((p) => p.index === idx);
        if (item) {
          item.selected = !item.selected;
          syncPdfImagesSelectionUI();
        }
      }
    });
  }
}

/* ==========================================================================
   TOOL 6: WATERMARK & PAGE NUMBERS
   ========================================================================== */
const WM_SWATCHES = [
  { label: 'Slate Gray', hex: '#475467' },
  { label: 'Ink Black', hex: '#101828' },
  { label: 'Cobalt Blue', hex: '#2563EB' },
  { label: 'Stamp Red', hex: '#DC2626' },
];

function hexToRgbUnit(hex) {
  const clean = String(hex || '#475467').replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

function formatPageNumberLabel(pageNum, totalPages, fmt) {
  if (fmt === 'page-x') return `Page ${pageNum}`;
  if (fmt === 'x') return `${pageNum}`;
  return `${pageNum} / ${totalPages}`;
}

function sanitizeWinAnsiText(input) {
  // pdf-lib StandardFonts (Helvetica) support Latin-1 / WinAnsi characters
  return String(input || '').replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
}

async function loadWatermarkPdf(file) {
  showLoading('Opening PDF…', 'Rendering preview');
  let pdfJsDoc = null;
  try {
    const parsed = await parseSinglePdfFile(file);
    clearExportFile('watermark-numbers');
    const pdfjsLib = await getPdfJs();
    pdfJsDoc = await pdfjsLib.getDocument({ data: parsed.bytes.slice(0), isEvalSupported: false }).promise;

    const page1 = await pdfJsDoc.getPage(1);
    const baseVp = page1.getViewport({ scale: 1 });
    const targetW = Math.min(680, Math.round(460 * Math.min(window.devicePixelRatio || 1, 2)));
    const scale = targetW / Math.max(1, baseVp.width);
    const viewport = page1.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page1.render({ canvasContext: ctx, viewport }).promise;
    }
    page1.cleanup();

    if (state.watermark.previewCanvas) {
      state.watermark.previewCanvas.width = 0;
      state.watermark.previewCanvas.height = 0;
    }
    state.watermark.previewCanvas = canvas;
    state.watermark.file = {
      ...parsed,
      page1WidthPt: baseVp.width,
      page1HeightPt: baseVp.height,
    };

    hideLoading();
    if (state.activeTool === 'watermark-numbers') renderWatermarkTool();
  } catch (err) {
    handlePdfLoadError(err);
  } finally {
    if (pdfJsDoc) pdfJsDoc.destroy().catch(() => {});
  }
}

function getEffectiveWmFontSize(position, rawSize) {
  if (position === 'header' || position === 'footer') {
    return Math.min(18, Math.max(14, Number(rawSize) || 16));
  }
  return Number(rawSize) || 48;
}

function updateWatermarkLivePreview() {
  const stage = el('wm-stage');
  const wmOverlay = el('wm-overlay-text');
  const numOverlay = el('wm-overlay-num');
  const file = state.watermark.file;
  if (!stage || !file) return;

  const rect = stage.getBoundingClientRect();
  const renderedW = rect.width || 240;
  const ptToPx = renderedW / Math.max(1, file.page1WidthPt);
  const effectiveSize = getEffectiveWmFontSize(state.watermark.wmPosition, state.watermark.wmFontSize);

  const sizeValEl = el('wm-size-val');
  if (sizeValEl) {
    const isMargin = state.watermark.wmPosition === 'header' || state.watermark.wmPosition === 'footer';
    sizeValEl.textContent = isMargin ? `${effectiveSize} pt (margin)` : `${effectiveSize} pt`;
  }

  if (wmOverlay) {
    const cleanText = state.watermark.wmText.trim();
    const showWm = state.watermark.wmEnabled && cleanText.length > 0;
    wmOverlay.hidden = !showWm;
    if (showWm) {
      wmOverlay.textContent = cleanText;
      const fontPx = Math.max(8, effectiveSize * ptToPx);
      wmOverlay.style.fontSize = `${fontPx}px`;
      wmOverlay.style.color = state.watermark.wmColor;
      wmOverlay.style.opacity = String(state.watermark.wmOpacity / 100);
      wmOverlay.style.top = '';
      wmOverlay.style.bottom = '';
      wmOverlay.style.left = '50%';

      if (state.watermark.wmPosition === 'header') {
        wmOverlay.style.top = `${Math.max(5, 16 * ptToPx)}px`;
        wmOverlay.style.transform = 'translate3d(-50%, 0, 0)';
      } else if (state.watermark.wmPosition === 'footer') {
        wmOverlay.style.bottom = `${Math.max(5, 16 * ptToPx)}px`;
        wmOverlay.style.transform = 'translate3d(-50%, 0, 0)';
      } else {
        wmOverlay.style.top = '50%';
        wmOverlay.style.transform = 'translate3d(-50%, -50%, 0) rotate(-35deg)';
      }
    }
  }

  if (numOverlay) {
    numOverlay.hidden = !state.watermark.numEnabled;
    if (state.watermark.numEnabled) {
      numOverlay.textContent = formatPageNumberLabel(1, file.totalPages, state.watermark.numFormat);
      const numPx = Math.max(7, 11 * ptToPx);
      const marginPx = Math.max(6, 20 * ptToPx);
      numOverlay.style.fontSize = `${numPx}px`;
      numOverlay.style.top = '';
      numOverlay.style.bottom = '';
      numOverlay.style.left = '';
      numOverlay.style.right = '';
      numOverlay.style.transform = '';

      if (state.watermark.numPosition === 'top-right') {
        numOverlay.style.top = `${marginPx}px`;
        numOverlay.style.right = `${marginPx}px`;
      } else if (state.watermark.numPosition === 'bottom-right') {
        numOverlay.style.bottom = `${marginPx}px`;
        numOverlay.style.right = `${marginPx}px`;
      } else {
        numOverlay.style.bottom = `${marginPx}px`;
        numOverlay.style.left = '50%';
        numOverlay.style.transform = 'translate3d(-50%, 0, 0)';
      }
    }
  }

  const applyBtn = el('btn-wm-apply');
  if (applyBtn) {
    const canApply =
      (state.watermark.wmEnabled && state.watermark.wmText.trim().length > 0) ||
      state.watermark.numEnabled;
    applyBtn.disabled = !canApply;
  }
}

async function applyWatermarkAndExport() {
  const file = state.watermark.file;
  if (!file) return;

  const wmText = sanitizeWinAnsiText(state.watermark.wmText.trim());
  const doWm = state.watermark.wmEnabled && wmText.length > 0;
  const doNum = state.watermark.numEnabled;

  if (!doWm && !doNum) {
    showToast('Enable a watermark or page numbers first.', { type: 'info' });
    return;
  }

  showLoading('Applying stamps…', `${file.totalPages} pages`);
  try {
    const { PDFDocument, StandardFonts, rgb, degrees } = await getPDFLib();
    const doc = await PDFDocument.load(file.bytes, { ignoreEncryption: false });
    const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
    const regularFont = await doc.embedFont(StandardFonts.Helvetica);

    const { r, g, b } = hexToRgbUnit(state.watermark.wmColor);
    const wmColor = rgb(r, g, b);
    const wmOpacity = Math.max(0.1, Math.min(0.65, state.watermark.wmOpacity / 100));
    const wmSize = getEffectiveWmFontSize(state.watermark.wmPosition, state.watermark.wmFontSize);
    const numColor = rgb(71 / 255, 84 / 255, 103 / 255);
    const total = doc.getPageCount();

    const pages = doc.getPages();
    for (let i = 0; i < pages.length; i += 1) {
      const page = pages[i];
      const { width, height } = page.getSize();

      if (doWm) {
        const textWidth = boldFont.widthOfTextAtSize(wmText, wmSize);
        const textHeight = boldFont.heightAtSize(wmSize);

        if (state.watermark.wmPosition === 'header') {
          page.drawText(wmText, {
            x: (width - textWidth) / 2,
            y: Math.max(10, height - 16 - textHeight * 0.8),
            size: wmSize,
            font: boldFont,
            color: wmColor,
            opacity: wmOpacity,
          });
        } else if (state.watermark.wmPosition === 'footer') {
          page.drawText(wmText, {
            x: (width - textWidth) / 2,
            y: 16,
            size: wmSize,
            font: boldFont,
            color: wmColor,
            opacity: wmOpacity,
          });
        } else {
          // Exact centered diagonal rotation matching CSS rotate(-35deg)
          const angleDeg = 35;
          const theta = (angleDeg * Math.PI) / 180;
          const tx = textWidth / 2;
          const ty = textHeight * 0.32;
          const x = width / 2 - (tx * Math.cos(theta) - ty * Math.sin(theta));
          const y = height / 2 - (tx * Math.sin(theta) + ty * Math.cos(theta));

          page.drawText(wmText, {
            x,
            y,
            size: wmSize,
            font: boldFont,
            color: wmColor,
            opacity: wmOpacity,
            rotate: degrees(angleDeg),
          });
        }
      }

      if (doNum) {
        const label = formatPageNumberLabel(i + 1, total, state.watermark.numFormat);
        const numSize = 11;
        const labelW = regularFont.widthOfTextAtSize(label, numSize);
        const margin = 20;

        let nx = (width - labelW) / 2;
        let ny = margin;
        if (state.watermark.numPosition === 'top-right') {
          nx = Math.max(8, width - labelW - margin);
          ny = Math.max(8, height - margin - numSize * 0.8);
        } else if (state.watermark.numPosition === 'bottom-right') {
          nx = Math.max(8, width - labelW - margin);
          ny = margin;
        }

        page.drawText(label, {
          x: nx,
          y: ny,
          size: numSize,
          font: regularFont,
          color: numColor,
          opacity: 0.9,
        });
      }
    }

    await nextFrame();
    const outBytes = await doc.save();
    const baseName = stripExt(file.name) || 'document';
    const outName = sanitizeFilename(`${baseName}-stamped`, `${baseName}-stamped`);
    const finalSize = triggerDownload(outBytes, outName);
    recordOutputPdf(outBytes, outName, 'watermark-numbers');
    recordExportFile(outBytes, outName, 'application/pdf', 'watermark-numbers');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(`PDF exported · ${formatBytes(finalSize)}`, { type: 'success', duration: 3600 });
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to apply stamps.', { type: 'error', duration: 4200 });
  }
}

function renderWatermarkTool() {
  if (!dom.toolBody) return;
  const file = state.watermark.file;

  if (!file) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="watermark-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('stamp', 'icon-lg')}</div>
            <p class="empty-title">Select a PDF to stamp</p>
            <p class="empty-subtitle">Add text watermarks and clean page numbers with a live Page 1 preview.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-wm-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDF</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-wm-sample">
              Try with a sample PDF
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-wm-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputWatermark && dom.inputWatermark.click());
    const sampleBtn = el('btn-wm-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => loadSampleIntoTool('watermark-numbers'));
    bindWorkspaceDropzone(el('watermark-dropzone'), (files) => {
      const pdf = Array.from(files).find(isPdfFile);
      if (pdf) loadWatermarkPdf(pdf);
      else showToast('Select a valid PDF file.', { type: 'error' });
    });
    return;
  }

  const wm = state.watermark;
  const canApply = (wm.wmEnabled && wm.wmText.trim().length > 0) || wm.numEnabled;

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="source-file-card">
        <div class="source-file-info">
          <div class="source-file-name">${escapeHtml(file.name)}</div>
          <div class="source-file-meta">${file.totalPages} ${
            file.totalPages === 1 ? 'page' : 'pages'
          } · ${escapeHtml(formatBytes(file.size))}</div>
        </div>
        <button type="button" class="strip-btn" id="btn-wm-change">
          <span>Change PDF</span>
        </button>
      </div>

      <div class="watermark-layout">
        <div class="watermark-preview-col">
          <div class="wm-preview-card">
            <div class="wm-preview-head">
              <span class="wm-preview-label">Live Preview</span>
              <span class="workspace-meta">Page 1 of ${file.totalPages}</span>
            </div>
            <div class="wm-stage-outer">
              <div class="wm-stage" id="wm-stage">
                <div id="wm-canvas-slot"></div>
                <span class="wm-overlay-text" id="wm-overlay-text" hidden></span>
                <span class="wm-overlay-num" id="wm-overlay-num" hidden></span>
              </div>
            </div>
          </div>
        </div>

        <div class="settings-group">
          <button
            type="button"
            class="toggle-row"
            id="btn-toggle-wm"
            role="switch"
            aria-checked="${wm.wmEnabled ? 'true' : 'false'}"
          >
            <span class="settings-label">Text Watermark</span>
            <span class="toggle-hit">
              <span class="toggle-switch${wm.wmEnabled ? ' is-on' : ''}" aria-hidden="true"></span>
            </span>
          </button>

          ${
            wm.wmEnabled
              ? `
                <div class="settings-collapsible">
                  <div class="settings-field">
                    <label class="settings-label" for="wm-text-input">Watermark Text</label>
                    <div class="field-input-wrap">
                      <input
                        type="text"
                        id="wm-text-input"
                        class="field-input"
                        value="${escapeHtml(wm.wmText)}"
                        placeholder="CONFIDENTIAL"
                        maxlength="60"
                        autocomplete="off"
                      />
                    </div>
                  </div>

                  <div class="settings-field">
                    <span class="settings-label">Position</span>
                    ${renderSegmented(
                      'wmPos',
                      [
                        { value: 'diagonal', label: 'Diagonal' },
                        { value: 'header', label: 'Header' },
                        { value: 'footer', label: 'Footer' },
                      ],
                      wm.wmPosition
                    )}
                  </div>

                  <div class="settings-field">
                    <div class="settings-field-head">
                      <label class="settings-label" for="wm-opacity-range">Opacity</label>
                      <span class="settings-field-val" id="wm-opacity-val">${wm.wmOpacity}%</span>
                    </div>
                    ${renderRangeSlider({
                      id: 'wm-opacity-range',
                      min: 10,
                      max: 65,
                      step: 1,
                      value: wm.wmOpacity,
                    })}
                  </div>

                  <div class="settings-field">
                    <div class="settings-field-head">
                      <label class="settings-label" for="wm-size-range">Font Size</label>
                      <span class="settings-field-val" id="wm-size-val">${
                        wm.wmPosition === 'header' || wm.wmPosition === 'footer'
                          ? `${getEffectiveWmFontSize(wm.wmPosition, wm.wmFontSize)} pt (margin)`
                          : `${wm.wmFontSize} pt`
                      }</span>
                    </div>
                    ${renderRangeSlider({
                      id: 'wm-size-range',
                      min: 18,
                      max: 96,
                      step: 2,
                      value: wm.wmFontSize,
                    })}
                  </div>

                  <div class="settings-field">
                    <span class="settings-label">Color</span>
                    <div class="swatch-row" role="radiogroup" aria-label="Watermark color">
                      ${WM_SWATCHES.map(
                        (sw) => `
                        <button
                          type="button"
                          class="swatch-btn${wm.wmColor === sw.hex ? ' is-active' : ''}"
                          data-wm-color="${sw.hex}"
                          role="radio"
                          aria-checked="${wm.wmColor === sw.hex ? 'true' : 'false'}"
                          aria-label="${escapeHtml(sw.label)}"
                          title="${escapeHtml(sw.label)}"
                        >
                          <span class="swatch-dot" style="background-color:${sw.hex}"></span>
                        </button>
                      `
                      ).join('')}
                    </div>
                  </div>
                </div>
              `
              : ''
          }

          <div class="settings-row" style="padding:0">
            <button
              type="button"
              class="toggle-row"
              id="btn-toggle-num"
              role="switch"
              aria-checked="${wm.numEnabled ? 'true' : 'false'}"
            >
              <span class="settings-label">Page Numbers</span>
              <span class="toggle-hit">
                <span class="toggle-switch${wm.numEnabled ? ' is-on' : ''}" aria-hidden="true"></span>
              </span>
            </button>
          </div>

          ${
            wm.numEnabled
              ? `
                <div class="settings-collapsible">
                  <div class="settings-field">
                    <span class="settings-label">Position</span>
                    ${renderSegmented(
                      'numPos',
                      [
                        { value: 'bottom-center', label: 'Bottom Center' },
                        { value: 'bottom-right', label: 'Bottom Right' },
                        { value: 'top-right', label: 'Top Right' },
                      ],
                      wm.numPosition
                    )}
                  </div>
                  <div class="settings-field">
                    <span class="settings-label">Format</span>
                    ${renderSegmented(
                      'numFmt',
                      [
                        { value: 'x-of-n', label: '1 / N' },
                        { value: 'page-x', label: 'Page 1' },
                        { value: 'x', label: '1' },
                      ],
                      wm.numFormat
                    )}
                  </div>
                </div>
              `
              : ''
          }
        </div>
      </div>
    </div>
  `;

  // Mount Page 1 preview canvas synchronously
  const slot = el('wm-canvas-slot');
  if (slot && state.watermark.previewCanvas) {
    slot.innerHTML = '';
    slot.appendChild(state.watermark.previewCanvas);
  }

  setToolCtaBar(`
    <button type="button" class="btn btn-primary" id="btn-wm-apply" ${canApply ? '' : 'disabled'}>
      ${iconSvg('stamp', 'icon-sm')}
      <span>Apply &amp; Export PDF</span>
    </button>
  `);

  requestAnimationFrame(() => updateWatermarkLivePreview());

  const changeBtn = el('btn-wm-change');
  if (changeBtn) changeBtn.addEventListener('click', () => dom.inputWatermark && dom.inputWatermark.click());

  const applyBtn = el('btn-wm-apply');
  if (applyBtn) applyBtn.addEventListener('click', applyWatermarkAndExport);

  const toggleWm = el('btn-toggle-wm');
  if (toggleWm) {
    toggleWm.addEventListener('click', () => {
      state.watermark.wmEnabled = !state.watermark.wmEnabled;
      renderWatermarkTool();
    });
  }

  const toggleNum = el('btn-toggle-num');
  if (toggleNum) {
    toggleNum.addEventListener('click', () => {
      state.watermark.numEnabled = !state.watermark.numEnabled;
      renderWatermarkTool();
    });
  }

  const textInput = el('wm-text-input');
  if (textInput) {
    textInput.addEventListener('input', (e) => {
      state.watermark.wmText = e.target.value;
      updateWatermarkLivePreview();
    });
  }

  const opacityInput = el('wm-opacity-range');
  if (opacityInput) {
    syncRangeFill(opacityInput);
    opacityInput.addEventListener('input', (e) => {
      state.watermark.wmOpacity = Number(e.target.value);
      syncRangeFill(e.target);
      const valEl = el('wm-opacity-val');
      if (valEl) valEl.textContent = `${state.watermark.wmOpacity}%`;
      updateWatermarkLivePreview();
    });
  }

  const sizeInput = el('wm-size-range');
  if (sizeInput) {
    syncRangeFill(sizeInput);
    sizeInput.addEventListener('input', (e) => {
      state.watermark.wmFontSize = Number(e.target.value);
      syncRangeFill(e.target);
      const valEl = el('wm-size-val');
      if (valEl) valEl.textContent = `${state.watermark.wmFontSize} pt`;
      updateWatermarkLivePreview();
    });
  }

  dom.toolBody.querySelectorAll('[data-wm-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.getAttribute('data-wm-color');
      if (!hex) return;
      state.watermark.wmColor = hex;
      dom.toolBody.querySelectorAll('[data-wm-color]').forEach((b) => {
        const active = b.getAttribute('data-wm-color') === hex;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', active ? 'true' : 'false');
      });
      updateWatermarkLivePreview();
    });
  });

  dom.toolBody.querySelectorAll('[data-seg-name="wmPos"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val) return;
      state.watermark.wmPosition = val;
      updateSegmentedVisual(btn.closest('.segmented'), val);
      updateWatermarkLivePreview();
    });
  });

  dom.toolBody.querySelectorAll('[data-seg-name="numPos"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val) return;
      state.watermark.numPosition = val;
      updateSegmentedVisual(btn.closest('.segmented'), val);
      updateWatermarkLivePreview();
    });
  });

  dom.toolBody.querySelectorAll('[data-seg-name="numFmt"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-seg-value');
      if (!val) return;
      state.watermark.numFormat = val;
      updateSegmentedVisual(btn.closest('.segmented'), val);
      updateWatermarkLivePreview();
    });
  });
}

/* ==========================================================================
   TOOL 7: FINGER SIGN
   ========================================================================== */
const SIGN_INKS = [
  { label: 'Black', hex: '#101828' },
  { label: 'Navy', hex: '#1E3A8A' },
  { label: 'Cobalt', hex: '#2563EB' },
];

async function loadSignPdf(file) {
  const jobId = ++state.sign.renderJobId;
  showLoading('Opening PDF…', 'Preparing page');
  try {
    const parsed = await parseSinglePdfFile(file);
    clearExportFile('finger-sign');
    disposeCanvasMap(state.sign.pageCanvasCache);
    state.sign.file = parsed;
    state.sign.currentPage = 0;

    await renderSignPageToCache(0, jobId);
    hideLoading();
    if (state.activeTool === 'finger-sign') renderSignTool();
  } catch (err) {
    handlePdfLoadError(err);
  }
}

async function renderSignPageToCache(pageIdx, jobId) {
  const file = state.sign.file;
  if (!file) return null;
  if (state.sign.pageCanvasCache.has(pageIdx)) {
    return state.sign.pageCanvasCache.get(pageIdx);
  }

  let pdfJsDoc = null;
  try {
    const pdfjsLib = await getPdfJs();
    pdfJsDoc = await pdfjsLib.getDocument({ data: file.bytes.slice(0), isEvalSupported: false }).promise;
    const page = await pdfJsDoc.getPage(pageIdx + 1);
    const baseVp = page.getViewport({ scale: 1 });
    const targetW = Math.min(760, Math.round(520 * Math.min(window.devicePixelRatio || 1, 2)));
    const scale = targetW / Math.max(1, baseVp.width);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
    }
    page.cleanup();

    if (jobId !== state.sign.renderJobId) {
      canvas.width = 0;
      canvas.height = 0;
      return null;
    }

    const entry = { canvas, widthPt: baseVp.width, heightPt: baseVp.height };
    state.sign.pageCanvasCache.set(pageIdx, entry);
    return entry;
  } finally {
    if (pdfJsDoc) pdfJsDoc.destroy().catch(() => {});
  }
}

function redrawSignPadCanvas(canvas) {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const w = Math.max(1, Math.round(canvas.clientWidth || 320));
  const h = Math.max(1, Math.round(canvas.clientHeight || 156));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = state.sign.inkColor;
  ctx.fillStyle = state.sign.inkColor;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of state.sign.strokes) {
    if (!stroke || stroke.length === 0) continue;
    if (stroke.length === 1) {
      ctx.beginPath();
      ctx.arc(stroke[0].x * w, stroke[0].y * h, 1.5, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(stroke[0].x * w, stroke[0].y * h);
    for (let i = 1; i < stroke.length - 1; i += 1) {
      const mx = ((stroke[i].x + stroke[i + 1].x) / 2) * w;
      const my = ((stroke[i].y + stroke[i + 1].y) / 2) * h;
      ctx.quadraticCurveTo(stroke[i].x * w, stroke[i].y * h, mx, my);
    }
    const last = stroke[stroke.length - 1];
    ctx.lineTo(last.x * w, last.y * h);
    ctx.stroke();
  }
}

async function commitStrokesToSignaturePng() {
  if (state.sign.strokes.length === 0) {
    state.sign.sigDataUrl = null;
    state.sign.sigBytes = null;
    syncSignOverlayUI();
    return;
  }

  // Render at high resolution onto transparent offscreen canvas and crop tightly
  const outW = 900;
  const outH = 380;
  const off = document.createElement('canvas');
  off.width = outW;
  off.height = outH;
  const ctx = off.getContext('2d');
  if (!ctx) return;

  ctx.strokeStyle = state.sign.inkColor;
  ctx.fillStyle = state.sign.inkColor;
  ctx.lineWidth = 7.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of state.sign.strokes) {
    if (!stroke || stroke.length === 0) continue;
    if (stroke.length === 1) {
      ctx.beginPath();
      ctx.arc(stroke[0].x * outW, stroke[0].y * outH, 4, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(stroke[0].x * outW, stroke[0].y * outH);
    for (let i = 1; i < stroke.length - 1; i += 1) {
      const mx = ((stroke[i].x + stroke[i + 1].x) / 2) * outW;
      const my = ((stroke[i].y + stroke[i + 1].y) / 2) * outH;
      ctx.quadraticCurveTo(stroke[i].x * outW, stroke[i].y * outH, mx, my);
    }
    const last = stroke[stroke.length - 1];
    ctx.lineTo(last.x * outW, last.y * outH);
    ctx.stroke();
  }

  // Tight bounding box scan
  const imgData = ctx.getImageData(0, 0, outW, outH).data;
  let minX = outW;
  let minY = outH;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < outH; y += 1) {
    const rowOff = y * outW * 4;
    for (let x = 0; x < outW; x += 1) {
      if (imgData[rowOff + x * 4 + 3] > 16) {
        found = true;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (!found) {
    off.width = 0;
    off.height = 0;
    return;
  }

  const pad = 16;
  const cx = Math.max(0, minX - pad);
  const cy = Math.max(0, minY - pad);
  const cw = Math.min(outW - cx, maxX - minX + pad * 2);
  const ch = Math.min(outH - cy, maxY - minY + pad * 2);

  const crop = document.createElement('canvas');
  crop.width = Math.max(1, cw);
  crop.height = Math.max(1, ch);
  const cCtx = crop.getContext('2d');
  if (cCtx) {
    cCtx.drawImage(off, cx, cy, cw, ch, 0, 0, cw, ch);
  }

  const dataUrl = crop.toDataURL('image/png');
  const blob = await new Promise((resolve) => crop.toBlob(resolve, 'image/png'));
  const bytes = blob ? new Uint8Array(await blob.arrayBuffer()) : null;

  off.width = 0;
  off.height = 0;
  crop.width = 0;
  crop.height = 0;

  state.sign.sigDataUrl = dataUrl;
  state.sign.sigBytes = bytes;
  state.sign.sigAspect = Math.max(0.4, cw / Math.max(1, ch));
  clampSignPosition();
  syncSignOverlayUI();
}

async function handleSignImageUpload(file) {
  if (!file || !isImageFile(file)) {
    showToast('Choose a PNG, JPG, or WebP signature image.', { type: 'error' });
    return;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    showToast('Image is too large (max 100 MB per file).', { type: 'error' });
    return;
  }
  const detectedFormat = await detectImageFormat(file);
  if (!detectedFormat) {
    showToast('Invalid signature image file.', { type: 'error' });
    return;
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => {
        if (
          !i.naturalWidth ||
          !i.naturalHeight ||
          i.naturalWidth > MAX_IMAGE_DIMENSION ||
          i.naturalHeight > MAX_IMAGE_DIMENSION ||
          i.naturalWidth * i.naturalHeight > MAX_IMAGE_PIXELS
        ) {
          reject(new Error('Signature image dimensions are invalid or too large.'));
          return;
        }
        resolve(i);
      };
      i.onerror = () => reject(new Error('Could not read signature image.'));
      i.src = url;
    });

    const maxW = 900;
    const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const cw = Math.max(1, Math.round(img.naturalWidth * scale));
    const ch = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable.');
    ctx.drawImage(img, 0, 0, cw, ch);

    const dataUrl = canvas.toDataURL('image/png');
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    const bytes = blob ? new Uint8Array(await blob.arrayBuffer()) : null;
    canvas.width = 0;
    canvas.height = 0;

    state.sign.strokes = [];
    const padCanvas = el('sign-pad-canvas');
    if (padCanvas) redrawSignPadCanvas(padCanvas);

    state.sign.sigDataUrl = dataUrl;
    state.sign.sigBytes = bytes;
    state.sign.sigAspect = Math.max(0.25, cw / Math.max(1, ch));
    clampSignPosition();
    syncSignOverlayUI();
    showToast('Signature image loaded', { type: 'success', duration: 2200 });
  } catch (err) {
    showToast(err?.message || 'Failed to load signature image.', { type: 'error' });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function getSignOverlayHeightPct(stageRect) {
  const stageAspect =
    stageRect && stageRect.height > 0 ? stageRect.width / stageRect.height : 0.77;
  // heightPct = widthPct * (stageWidth / stageHeight) / sigAspect
  return (state.sign.widthPct * stageAspect) / Math.max(0.25, state.sign.sigAspect);
}

function clampSignPosition() {
  const stage = el('sign-stage');
  const stageRect = stage ? stage.getBoundingClientRect() : null;
  const hPct = Math.min(0.95, getSignOverlayHeightPct(stageRect));
  const maxX = Math.max(0, 1 - state.sign.widthPct);
  const maxY = Math.max(0, 1 - hPct);
  state.sign.xPct = Math.max(0, Math.min(maxX, state.sign.xPct));
  state.sign.yPct = Math.max(0, Math.min(maxY, state.sign.yPct));
}

function syncSignOverlayUI() {
  const hint = el('sign-pad-hint');
  const clearBtn = el('btn-sign-clear');
  const scaleRow = el('sign-scale-row');
  const saveBtn = el('btn-sign-save');
  const stage = el('sign-stage');

  const validDataUrl =
    typeof state.sign.sigDataUrl === 'string' &&
    state.sign.sigDataUrl.startsWith('data:image/') &&
    state.sign.sigDataUrl.length > 24;
  const hasSig = Boolean(validDataUrl && state.sign.sigBytes);
  const hasStrokesOrSig = hasSig || state.sign.strokes.length > 0;

  if (hint) hint.classList.toggle('is-hidden', state.sign.strokes.length > 0 || hasSig);
  if (clearBtn) clearBtn.disabled = !hasStrokesOrSig;
  if (saveBtn) saveBtn.disabled = !hasSig;
  if (scaleRow) scaleRow.hidden = !hasSig;

  let overlay = el('sign-overlay');
  if (!hasSig) {
    if (overlay) overlay.remove();
    return;
  }

  if (!stage) return;
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'sign-overlay';
    overlay.className = 'sign-overlay';
    const img = document.createElement('img');
    img.id = 'sign-overlay-img';
    img.alt = 'Placed signature preview';
    img.draggable = false;
    overlay.appendChild(img);
    stage.appendChild(overlay);
    bindSignOverlayDrag(overlay, stage);
  }

  const overlayImg = overlay.querySelector('img');
  if (overlayImg && overlayImg.getAttribute('src') !== state.sign.sigDataUrl) {
    overlayImg.src = state.sign.sigDataUrl;
  }

  const stageRect = stage.getBoundingClientRect();
  const hPct = Math.min(0.95, getSignOverlayHeightPct(stageRect));
  const maxX = Math.max(0, 1 - state.sign.widthPct);
  const maxY = Math.max(0, 1 - hPct);
  state.sign.xPct = Math.max(0, Math.min(maxX, state.sign.xPct));
  state.sign.yPct = Math.max(0, Math.min(maxY, state.sign.yPct));

  overlay.style.left = `${(state.sign.xPct * 100).toFixed(2)}%`;
  overlay.style.top = `${(state.sign.yPct * 100).toFixed(2)}%`;
  overlay.style.width = `${(state.sign.widthPct * 100).toFixed(2)}%`;
  overlay.style.height = `${(hPct * 100).toFixed(2)}%`;
}

function bindSignPadEvents(canvas) {
  if (!canvas) return;
  let drawing = false;
  let activeStroke = null;

  const getNormPoint = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    return { x, y };
  };

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    drawing = true;
    activeStroke = [getNormPoint(e)];
    state.sign.strokes.push(activeStroke);
    const hint = el('sign-pad-hint');
    if (hint) hint.classList.add('is-hidden');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Optional
    }
    redrawSignPadCanvas(canvas);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !activeStroke) return;
    e.preventDefault();
    const pt = getNormPoint(e);
    const last = activeStroke[activeStroke.length - 1];
    if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 0.004) return;
    activeStroke.push(pt);
    redrawSignPadCanvas(canvas);
  });

  const endDraw = () => {
    if (!drawing) return;
    drawing = false;
    activeStroke = null;
    commitStrokesToSignaturePng();
  };

  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
}

function bindSignOverlayDrag(overlay, stage) {
  if (!overlay || !stage) return;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let originXPct = 0;
  let originYPct = 0;

  overlay.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    originXPct = state.sign.xPct;
    originYPct = state.sign.yPct;
    overlay.classList.add('is-dragging');
    try {
      overlay.setPointerCapture(e.pointerId);
    } catch {
      // Optional
    }
  });

  overlay.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.preventDefault();
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dxPct = (e.clientX - startX) / rect.width;
    const dyPct = (e.clientY - startY) / rect.height;
    const hPct = Math.min(0.95, getSignOverlayHeightPct(rect));
    state.sign.xPct = Math.max(0, Math.min(1 - state.sign.widthPct, originXPct + dxPct));
    state.sign.yPct = Math.max(0, Math.min(1 - hPct, originYPct + dyPct));
    overlay.style.left = `${(state.sign.xPct * 100).toFixed(2)}%`;
    overlay.style.top = `${(state.sign.yPct * 100).toFixed(2)}%`;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    overlay.classList.remove('is-dragging');
  };

  overlay.addEventListener('pointerup', endDrag);
  overlay.addEventListener('pointercancel', endDrag);
}

async function saveSignedPdf() {
  const file = state.sign.file;
  const sigBytes = state.sign.sigBytes;
  if (!file || !sigBytes) return;

  showLoading('Saving signed PDF…', `Page ${state.sign.currentPage + 1}`);
  try {
    const { PDFDocument } = await getPDFLib();
    const doc = await PDFDocument.load(file.bytes, { ignoreEncryption: false });
    const sigImage = await doc.embedPng(sigBytes);
    const page = doc.getPage(state.sign.currentPage);
    const { width: pageW, height: pageH } = page.getSize();

    // Map percentage coordinates accurately to PDF coordinates (Y-axis starts bottom-left)
    const pdfW = state.sign.widthPct * pageW;
    const pdfH = pdfW / Math.max(0.25, sigImage.width / Math.max(1, sigImage.height));
    const pdfX = Math.max(0, Math.min(pageW - pdfW, state.sign.xPct * pageW));
    const pdfY = Math.max(0, Math.min(pageH - pdfH, pageH - state.sign.yPct * pageH - pdfH));

    page.drawImage(sigImage, {
      x: pdfX,
      y: pdfY,
      width: pdfW,
      height: pdfH,
    });

    await nextFrame();
    const outBytes = await doc.save();
    const baseName = stripExt(file.name) || 'document';
    const outName = sanitizeFilename(`${baseName}-signed`, `${baseName}-signed`);
    const finalSize = triggerDownload(outBytes, outName);
    recordOutputPdf(outBytes, outName, 'finger-sign');
    recordExportFile(outBytes, outName, 'application/pdf', 'finger-sign');
    recordExportStat();

    hideLoading();
    triggerHaptic(15);
    showToast(`Signed PDF exported · ${formatBytes(finalSize)}`, {
      type: 'success',
      duration: 3600,
    });
  } catch (err) {
    hideLoading();
    showToast(err?.message || 'Failed to save signed PDF.', { type: 'error', duration: 4200 });
  }
}

function renderSignTool() {
  if (!dom.toolBody) return;
  const file = state.sign.file;

  if (!file) {
    dom.toolBody.innerHTML = `
      <div class="workspace-stack">
        <div class="dropzone-card workspace-drop-empty" id="sign-dropzone">
          <div class="dropzone-inner">
            <div class="dropzone-icon-wrap" aria-hidden="true">${iconSvg('pen', 'icon-lg')}</div>
            <p class="empty-title">Select a PDF to sign</p>
            <p class="empty-subtitle">Draw your signature with a finger or upload a PNG, then drag it directly onto any page.</p>
            <button type="button" class="btn btn-primary btn-choose" id="btn-sign-pick">
              ${iconSvg('plus', 'icon-sm')}
              <span>Choose PDF</span>
            </button>
            <button type="button" class="sample-link-btn" id="btn-sign-sample">
              Try with a sample PDF
            </button>
          </div>
        </div>
      </div>
    `;
    hideToolCtaBar();
    const pickBtn = el('btn-sign-pick');
    if (pickBtn) pickBtn.addEventListener('click', () => dom.inputSign && dom.inputSign.click());
    const sampleBtn = el('btn-sign-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => loadSampleIntoTool('finger-sign'));
    bindWorkspaceDropzone(el('sign-dropzone'), (files) => {
      const pdf = Array.from(files).find(isPdfFile);
      if (pdf) loadSignPdf(pdf);
      else showToast('Select a valid PDF file.', { type: 'error' });
    });
    return;
  }

  const pageNum = state.sign.currentPage + 1;
  const totalPages = file.totalPages;
  const widthPercentDisplay = Math.round(state.sign.widthPct * 100);

  dom.toolBody.innerHTML = `
    <div class="workspace-stack">
      <div class="source-file-card">
        <div class="source-file-info">
          <div class="source-file-name">${escapeHtml(file.name)}</div>
          <div class="source-file-meta">${totalPages} ${
            totalPages === 1 ? 'page' : 'pages'
          } · ${escapeHtml(formatBytes(file.size))}</div>
        </div>
        <button type="button" class="strip-btn" id="btn-sign-change">
          <span>Change PDF</span>
        </button>
      </div>

      <div class="sign-layout">
        <div class="sign-pad-col">
          <section class="surface-card" aria-label="Signature pad">
            <div class="section-card-header">
              <h2 class="section-card-title">Draw Signature</h2>
            </div>
            <div class="sign-pad-wrap">
              <canvas id="sign-pad-canvas" class="sign-pad-canvas"></canvas>
              <div class="sign-pad-baseline" aria-hidden="true"></div>
              <span id="sign-pad-hint" class="sign-pad-hint">Sign above the line</span>
            </div>
            <div class="sign-pad-toolbar">
              <div class="swatch-row" role="radiogroup" aria-label="Ink color">
                ${SIGN_INKS.map(
                  (ink) => `
                  <button
                    type="button"
                    class="swatch-btn${state.sign.inkColor === ink.hex ? ' is-active' : ''}"
                    data-sign-ink="${ink.hex}"
                    role="radio"
                    aria-checked="${state.sign.inkColor === ink.hex ? 'true' : 'false'}"
                    aria-label="${escapeHtml(ink.label)} ink"
                    title="${escapeHtml(ink.label)}"
                  >
                    <span class="swatch-dot" style="background-color:${ink.hex}"></span>
                  </button>
                `
                ).join('')}
              </div>
              <div class="sign-pad-actions">
                <button type="button" class="strip-btn" id="btn-sign-upload">
                  ${iconSvg('upload', 'icon-sm')}
                  <span>Upload PNG</span>
                </button>
                <button type="button" class="strip-btn" id="btn-sign-clear" disabled>Clear</button>
              </div>
            </div>
          </section>
        </div>

        <section class="surface-card" aria-label="Place signature on page">
          <div class="section-card-header">
            <h2 class="section-card-title">Place on Page</h2>
            <div class="sign-page-nav">
              <button
                type="button"
                class="icon-btn"
                id="btn-sign-prev"
                aria-label="Previous page"
                ${pageNum <= 1 ? 'disabled' : ''}
              >${iconSvg('chevron-left', 'icon-sm')}</button>
              <span class="sign-page-indicator">Page ${pageNum} of ${totalPages}</span>
              <button
                type="button"
                class="icon-btn"
                id="btn-sign-next"
                aria-label="Next page"
                ${pageNum >= totalPages ? 'disabled' : ''}
              >${iconSvg('chevron-right', 'icon-sm')}</button>
            </div>
          </div>

          <div class="sign-stage-outer">
            <div class="sign-stage" id="sign-stage">
              <div id="sign-page-slot">
                <div class="sign-stage-placeholder">Rendering page…</div>
              </div>
            </div>
          </div>

          <div class="sign-scale-row" id="sign-scale-row" hidden>
            <div class="settings-field-head">
              <label class="settings-label" for="sign-scale-range">Signature Size</label>
              <span class="settings-field-val" id="sign-scale-val">${widthPercentDisplay}%</span>
            </div>
            ${renderRangeSlider({
              id: 'sign-scale-range',
              min: 15,
              max: 65,
              step: 1,
              value: widthPercentDisplay,
            })}
          </div>
        </section>
      </div>
    </div>
  `;

  // Mount cached PDF page canvas cleanly
  const slot = el('sign-page-slot');
  const cachedPage = state.sign.pageCanvasCache.get(state.sign.currentPage);
  if (slot && cachedPage && cachedPage.canvas) {
    slot.innerHTML = '';
    slot.appendChild(cachedPage.canvas);
  }

  // Initialize Retina drawing pad
  const padCanvas = el('sign-pad-canvas');
  redrawSignPadCanvas(padCanvas);
  bindSignPadEvents(padCanvas);

  // Overlay is mounted dynamically inside syncSignOverlayUI() only when a valid signature exists

  setToolCtaBar(`
    <button type="button" class="btn btn-primary" id="btn-sign-save" ${
      state.sign.sigBytes ? '' : 'disabled'
    }>
      ${iconSvg('download', 'icon-sm')}
      <span>Save Signed PDF</span>
    </button>
  `);

  requestAnimationFrame(() => syncSignOverlayUI());

  const changeBtn = el('btn-sign-change');
  if (changeBtn) changeBtn.addEventListener('click', () => dom.inputSign && dom.inputSign.click());

  const uploadBtn = el('btn-sign-upload');
  if (uploadBtn) uploadBtn.addEventListener('click', () => dom.inputSignImage && dom.inputSignImage.click());

  const clearBtn = el('btn-sign-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.sign.strokes = [];
      state.sign.sigDataUrl = null;
      state.sign.sigBytes = null;
      redrawSignPadCanvas(el('sign-pad-canvas'));
      syncSignOverlayUI();
    });
  }

  const saveBtn = el('btn-sign-save');
  if (saveBtn) saveBtn.addEventListener('click', saveSignedPdf);

  const scaleRange = el('sign-scale-range');
  if (scaleRange) {
    syncRangeFill(scaleRange);
    scaleRange.addEventListener('input', (e) => {
      state.sign.widthPct = Number(e.target.value) / 100;
      syncRangeFill(e.target);
      const valEl = el('sign-scale-val');
      if (valEl) valEl.textContent = `${e.target.value}%`;
      syncSignOverlayUI();
    });
  }

  const goPage = async (nextIdx) => {
    if (!state.sign.file || nextIdx < 0 || nextIdx >= state.sign.file.totalPages) return;
    state.sign.currentPage = nextIdx;
    const jobId = state.sign.renderJobId;
    if (!state.sign.pageCanvasCache.has(nextIdx)) {
      showLoading('Loading page…', `Page ${nextIdx + 1} of ${state.sign.file.totalPages}`);
      try {
        await renderSignPageToCache(nextIdx, jobId);
      } finally {
        hideLoading();
      }
    }
    if (state.activeTool === 'finger-sign') renderSignTool();
  };

  const prevBtn = el('btn-sign-prev');
  if (prevBtn) prevBtn.addEventListener('click', () => goPage(state.sign.currentPage - 1));
  const nextBtn = el('btn-sign-next');
  if (nextBtn) nextBtn.addEventListener('click', () => goPage(state.sign.currentPage + 1));

  dom.toolBody.querySelectorAll('[data-sign-ink]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.getAttribute('data-sign-ink');
      if (!hex) return;
      state.sign.inkColor = hex;
      dom.toolBody.querySelectorAll('[data-sign-ink]').forEach((b) => {
        const active = b.getAttribute('data-sign-ink') === hex;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', active ? 'true' : 'false');
      });
      if (state.sign.strokes.length > 0) {
        redrawSignPadCanvas(el('sign-pad-canvas'));
        commitStrokesToSignaturePng();
      }
    });
  });
}

/* Reusable Drag-and-Drop Binding */
function bindWorkspaceDropzone(dropEl, onFiles) {
  if (!dropEl) return;
  let depth = 0;

  dropEl.addEventListener('dragenter', (e) => {
    e.preventDefault();
    depth += 1;
    dropEl.classList.add('is-dragover');
  });

  dropEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  });

  dropEl.addEventListener('dragleave', () => {
    depth = Math.max(0, depth - 1);
    if (depth === 0) dropEl.classList.remove('is-dragover');
  });

  dropEl.addEventListener('drop', (e) => {
    e.preventDefault();
    depth = 0;
    dropEl.classList.remove('is-dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFiles(e.dataTransfer.files);
    }
  });
}

/* ==========================================================================
   Safe Bootstrap inside DOMContentLoaded
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  dom.viewStack = el('view-stack');
  dom.viewHome = el('view-home');
  dom.viewTool = el('view-tool');
  dom.toolTitle = el('tool-title');
  dom.toolScroll = el('tool-scroll');
  dom.toolBody = el('tool-body');
  dom.toolCtaBar = el('tool-cta-bar');
  dom.toolCtaInner = el('tool-cta-inner');
  dom.toolContinueBar = el('tool-continue-bar');

  dom.homeToolsList = el('home-tools-list');
  dom.homeDropzone = el('home-dropzone');
  dom.btnHomeChoose = el('btn-home-choose');
  dom.brandHomeLink = el('brand-home-link');
  dom.btnOpenSettings = el('btn-open-settings');
  dom.btnToolBack = el('btn-tool-back');
  dom.btnOpenSwitcher = el('btn-open-switcher');

  dom.inputHome = el('input-home-files');
  dom.inputPhotos = el('input-photos-files');
  dom.inputMerge = el('input-merge-files');
  dom.inputOrganize = el('input-organize-file');
  dom.inputCompress = el('input-compress-file');
  dom.inputPdfImages = el('input-pdf-images-file');
  dom.inputWatermark = el('input-watermark-file');
  dom.inputSign = el('input-sign-file');
  dom.inputSignImage = el('input-sign-image');

  dom.sheetOverlay = el('sheet-overlay');
  dom.sheetBackdrop = el('sheet-backdrop');
  dom.sheetPanel = el('sheet-panel');
  dom.sheetHandleArea = el('sheet-handle-area');
  dom.sheetTitle = el('sheet-title');
  dom.sheetContent = el('sheet-content');
  dom.btnSheetClose = el('btn-sheet-close');

  dom.loadingOverlay = el('loading-overlay');
  dom.loadingText = el('loading-text');
  dom.loadingSubtext = el('loading-subtext');
  dom.loadingElapsed = el('loading-elapsed');
  dom.loadingProgressFill = el('loading-progress-fill');
  dom.toastRegion = el('toast-region');

  dom.homeQuickAccess = el('home-quick-access');
  dom.homeQuickAccessList = el('home-quick-access-list');
  dom.homeUsageWrap = el('home-usage-wrap');
  dom.homeUsagePill = el('home-usage-pill');

  // Render Home tool list & personal retention widgets
  renderHomeToolsList();
  renderQuickAccessBar();
  renderLocalUsagePill();

  // Header & navigation bindings
  if (dom.brandHomeLink) {
    dom.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      navigateHome();
    });
  }
  if (dom.btnOpenSettings) {
    dom.btnOpenSettings.addEventListener('click', openSettingsSheet);
  }
  if (dom.btnToolBack) {
    dom.btnToolBack.addEventListener('click', navigateHome);
  }
  if (dom.btnOpenSwitcher) {
    dom.btnOpenSwitcher.addEventListener('click', openSwitcherSheet);
  }

  // Sheet dismiss bindings
  if (dom.btnSheetClose) dom.btnSheetClose.addEventListener('click', closeSheet);
  if (dom.sheetBackdrop) dom.sheetBackdrop.addEventListener('click', closeSheet);
  bindSheetGestures();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.sheetOpen) {
      closeSheet();
    }
  });

  // Home Quick-Start Dropzone
  if (dom.btnHomeChoose && dom.inputHome) {
    dom.btnHomeChoose.addEventListener('click', () => dom.inputHome.click());
  }
  bindWorkspaceDropzone(dom.homeDropzone, handleHomeFiles);

  // File Input Change Handlers (ALWAYS reset input.value = '' so re-selecting same file works)
  if (dom.inputHome) {
    dom.inputHome.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (files.length > 0) await handleHomeFiles(files);
    });
  }
  if (dom.inputPhotos) {
    dom.inputPhotos.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (files.length > 0) await addPhotos(files);
    });
  }
  if (dom.inputMerge) {
    dom.inputMerge.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (files.length > 0) await addMergePdfs(files);
    });
  }
  if (dom.inputOrganize) {
    dom.inputOrganize.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await loadOrganizePdf(file);
    });
  }
  if (dom.inputCompress) {
    dom.inputCompress.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await loadCompressPdf(file);
    });
  }
  if (dom.inputPdfImages) {
    dom.inputPdfImages.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await loadPdfImagesFile(file);
    });
  }
  if (dom.inputWatermark) {
    dom.inputWatermark.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await loadWatermarkPdf(file);
    });
  }
  if (dom.inputSign) {
    dom.inputSign.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await loadSignPdf(file);
    });
  }
  if (dom.inputSignImage) {
    dom.inputSignImage.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) await handleSignImageUpload(file);
    });
  }

  // Keep live preview & signature overlay scaled crisply on orientation/window resize
  window.addEventListener('resize', () => {
    if (state.activeTool === 'watermark-numbers' && state.watermark.file) {
      updateWatermarkLivePreview();
    } else if (state.activeTool === 'finger-sign' && state.sign.file) {
      const pad = el('sign-pad-canvas');
      if (pad) redrawSignPadCanvas(pad);
      if (state.sign.sigDataUrl) syncSignOverlayUI();
    }
  });

  // Browser Back / Forward support via History API & hash state
  const syncRouteFromUrl = () => {
    if (state.sheetOpen) {
      closeSheet();
    }
    const toolId = getToolIdFromHash();
    if (!toolId && document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    applyViewState(toolId);
  };

  window.addEventListener('popstate', syncRouteFromUrl);
  window.addEventListener('hashchange', syncRouteFromUrl);

  // Detect standalone mode & capture Android/Chrome install prompt
  state.isAppInstalled = Boolean(
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
  );
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
  });
  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    state.isAppInstalled = true;
  });

  // Sync initial route from hash on page load
  const initialTool = getToolIdFromHash();
  if (initialTool) {
    applyViewState(initialTool);
  }
});
