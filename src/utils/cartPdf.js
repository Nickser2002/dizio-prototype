// Клиентская генерация настоящего PDF «dizio-korzina.pdf» из текущего содержимого корзины.
// Векторный текст Inter (кириллица), фото товаров встраиваются как JPEG, многостраничность без разрезания карточек.
import { jsPDF } from 'jspdf';
import interRegularUrl from '../assets/fonts/Inter-Regular.ttf?url';
import interMediumUrl from '../assets/fonts/Inter-Medium.ttf?url';

const INK = '#35233B';
const MUTED = '#7A6A80';
const CARD = '#FAF9FC';
const TILE = '#F1EEF5';
const LINE = '#ECE8EF';

const PAGE_W = 210;
const PAGE_H = 297;
const M = 14;
const CARD_H = 30;
const CARD_GAP = 3.5;

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const formatRuDate = (d = new Date()) => d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();

const rub = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';
const clean = (s) => String(s || '').replace(/\s*\u00B7\s*/g, ', ');

function bufToB64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

let fontsPromise = null;
function loadFonts() {
  if (!fontsPromise) {
    fontsPromise = Promise.all([interRegularUrl, interMediumUrl].map((u) => fetch(u).then((r) => r.arrayBuffer()).then(bufToB64)));
  }
  return fontsPromise;
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = new URL(src, window.location.href).href;
  });
}

async function imageToJpeg(src, px = 420) {
  const img = await loadImage(src);
  if (!img || !img.naturalWidth) return null;
  try {
    if (img.decode) await img.decode();
  } catch {}
  const c = document.createElement('canvas');
  c.width = px;
  c.height = px;
  const ctx = c.getContext('2d');
  ctx.fillStyle = TILE;
  ctx.fillRect(0, 0, px, px);
  const pad = px * 0.07;
  const s = Math.min((px - pad * 2) / img.naturalWidth, (px - pad * 2) / img.naturalHeight);
  const w = img.naturalWidth * s;
  const h = img.naturalHeight * s;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, (px - w) / 2, (px - h) / 2, w, h);
  try {
    return c.toDataURL('image/jpeg', 0.92);
  } catch {
    return null;
  }
}

async function logoToPng(src, px = 620) {
  const img = await loadImage(src);
  if (!img || !img.naturalWidth) return null;
  const c = document.createElement('canvas');
  c.width = px;
  c.height = Math.round((px * img.naturalHeight) / img.naturalWidth);
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, c.width, c.height);
  try {
    return { data: c.toDataURL('image/png'), ratio: c.height / c.width };
  } catch {
    return null;
  }
}

function roundedRect(doc, x, y, w, h, r, color) {
  doc.setFillColor(color);
  doc.roundedRect(x, y, w, h, r, r, 'F');
}

export async function buildCartPdf({ rows, withVat, logoSrc = './images/dizio-logo-dark.svg', date = new Date() }) {
  const [[regular, medium], logo, photos] = await Promise.all([
    loadFonts(),
    logoToPng(logoSrc),
    Promise.all(rows.map((r) => imageToJpeg(r.image || (r.product.angles && r.product.angles[0]) || r.product.fitImage || r.product.image))),
  ]);

  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
  doc.addFileToVFS('Inter-Regular.ttf', regular);
  doc.addFont('Inter-Regular.ttf', 'Inter', 'normal');
  doc.addFileToVFS('Inter-Medium.ttf', medium);
  doc.addFont('Inter-Medium.ttf', 'Inter', 'medium');

  const setFont = (weight, size, color) => {
    doc.setFont('Inter', weight);
    doc.setFontSize(size);
    doc.setTextColor(color);
  };

  const drawHeader = () => {
    const top = 13;
    if (logo) {
      const lw = 27;
      doc.addImage(logo.data, 'PNG', M, top, lw, lw * logo.ratio);
    } else {
      setFont('medium', 20, INK);
      doc.text('DIZIO', M, top + 6);
    }
    setFont('medium', 15, INK);
    doc.text('Сформированная корзина', PAGE_W - M, top + 3.6, { align: 'right' });
    setFont('normal', 9, MUTED);
    doc.text(formatRuDate(date), PAGE_W - M, top + 9, { align: 'right' });
    const ly = 30;
    doc.setDrawColor(LINE);
    doc.setLineWidth(0.25);
    doc.line(M, ly, PAGE_W - M, ly);
    return ly + 7;
  };

  const drawFooter = (pageNo) => {
    setFont('normal', 8.5, MUTED);
    doc.text('+7 (495) 142-88-40, project@dizio.ru', M, PAGE_H - 9);
    doc.text(String(pageNo), PAGE_W - M, PAGE_H - 9, { align: 'right' });
  };

  let page = 1;
  let y = drawHeader();
  const bottomLimit = PAGE_H - 18;

  rows.forEach((row, i) => {
    if (y + CARD_H > bottomLimit) {
      drawFooter(page);
      doc.addPage();
      page += 1;
      y = drawHeader();
    }
    const x = M;
    const w = PAGE_W - M * 2;
    roundedRect(doc, x, y, w, CARD_H, 3.2, CARD);

    const ph = CARD_H - 6;
    roundedRect(doc, x + 3, y + 3, ph, ph, 2.2, TILE);
    if (photos[i]) doc.addImage(photos[i], 'JPEG', x + 3, y + 3, ph, ph, undefined, 'FAST');

    const tx = x + 3 + ph + 5;
    const right = x + w - 5;
    const sumText = rub(row.lineTotal);
    setFont('medium', 13, INK);
    const sumW = doc.getTextWidth(sumText);

    setFont('medium', 12, INK);
    doc.text(clean(row.product.name), tx, y + 12.2, { maxWidth: right - sumW - 8 - tx });

    setFont('normal', 9, MUTED);
    const subLines = doc.splitTextToSize(clean(row.subtitle), right - sumW - 8 - tx).slice(0, 2);
    doc.text(subLines, tx, y + 18.2, { lineHeightFactor: 1.3 });

    setFont('medium', 13, INK);
    doc.text(sumText, right, y + 12.6, { align: 'right' });
    setFont('normal', 9, MUTED);
    doc.text(row.qty + ' шт. × ' + rub(row.unitPrice), right, y + 18.4, { align: 'right' });

    y += CARD_H + CARD_GAP;
  });

  const totalsH = withVat ? 40 : 32;
  if (y + totalsH > bottomLimit) {
    drawFooter(page);
    doc.addPage();
    page += 1;
    y = drawHeader();
  }
  y += 2;
  const positions = rows.length;
  const units = rows.reduce((s, r) => s + r.qty, 0);
  const base = rows.reduce((s, r) => s + r.lineTotal, 0);
  const vat = withVat ? Math.round(base * 0.2) : 0;
  roundedRect(doc, M, y, PAGE_W - M * 2, totalsH, 3.2, CARD);
  const lx = M + 6;
  const rx = PAGE_W - M - 6;
  let ty = y + 9;
  const line = (label, value, bold) => {
    setFont(bold ? 'medium' : 'normal', bold ? 12 : 9.5, bold ? INK : MUTED);
    doc.text(label, lx, ty);
    if (value) {
      setFont('medium', bold ? 13 : 10, INK);
      doc.text(value, rx, ty, { align: 'right' });
    }
    ty += bold ? 0 : 7;
  };
  const m10 = positions % 10;
  const m100 = positions % 100;
  const posWord = m10 === 1 && m100 !== 11 ? 'позиция' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'позиции' : 'позиций';
  line('В корзине: ' + positions + ' ' + posWord + ', ' + units + ' шт.', '');
  if (withVat) {
    line('Подытог без НДС', rub(base));
    line('НДС 20%', rub(vat));
  } else {
    line('Подытог', rub(base));
  }
  doc.setDrawColor(LINE);
  doc.setLineWidth(0.25);
  doc.line(lx, ty - 3.2, rx, ty - 3.2);
  ty += 3.2;
  line(withVat ? 'Итого с НДС 20%' : 'Итого (без НДС)', rub(base + vat), true);

  for (let p = 1; p <= page; p++) {
    doc.setPage(p);
    drawFooter(p);
  }
  return doc;
}

export async function downloadCartPdf(opts) {
  const doc = await buildCartPdf(opts);
  doc.save('dizio-korzina.pdf');
}
