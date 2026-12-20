import type { PortfolioData } from '../types/portfolio';

const DRAFT_KEY = 'jjs_portfolio_draft_v1';

declare global {
  interface Window {
    __PORTFOLIO_OVERRIDE__?: PortfolioData;
  }
}

export function resolveInitialPortfolio(bundled: PortfolioData): PortfolioData {
  if (typeof window !== 'undefined') {
    if (window.__PORTFOLIO_OVERRIDE__) {
      return window.__PORTFOLIO_OVERRIDE__;
    }
    try {
      const saved = window.localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioData;
        if (parsed && Array.isArray(parsed.projects)) {
          return parsed;
        }
      }
    } catch {
      // Ignore corrupt localStorage draft
    }
  }
  return bundled;
}

export function savePortfolioDraft(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota warnings cleanly
  }
}

export function clearPortfolioDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore
  }
}

export function readImageFileAsDataUrl(file: File, maxDim = 1600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('이미지 파일을 읽지 못했습니다.'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const isPng = file.type === 'image/png';
        resolve(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.88));
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadPortfolioJson(data: PortfolioData): void {
  const stamped: PortfolioData = {
    ...data,
    meta: {
      ...data.meta,
      lastUpdated: new Date().toISOString().slice(0, 10),
    },
  };
  triggerDownload('portfolio.json', JSON.stringify(stamped, null, 2), 'application/json');
}

export function downloadStandaloneEditedHtml(data: PortfolioData): void {
  const docClone = document.documentElement.cloneNode(true) as HTMLElement;
  const oldOverride = docClone.querySelector('#jjs-override-script');
  if (oldOverride) oldOverride.remove();
  const editBars = docClone.querySelectorAll('.jjs-editor-dock, .jjs-edit-pill-btn, .jjs-img-upload-pill');
  editBars.forEach((el) => el.remove());

  const root = docClone.querySelector('#root');
  if (root) root.innerHTML = '';

  const script = document.createElement('script');
  script.id = 'jjs-override-script';
  script.textContent = `window.__PORTFOLIO_OVERRIDE__ = ${JSON.stringify(data).replace(/</g, '\\u003c')};`;
  const head = docClone.querySelector('head');
  if (head) head.appendChild(script);
  else docClone.prepend(script);

  const html = `<!doctype html>\n${docClone.outerHTML}`;
  triggerDownload('portfolio_updated.html', html, 'text/html;charset=utf-8');
}
