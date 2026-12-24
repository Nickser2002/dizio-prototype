// Клиентская генерация настоящего PDF «dizio-korzina.pdf» из текущего содержимого корзины.
// Векторный текст Inter (кириллица), фото товаров встраиваются как JPEG.
// Сетка 2 крупные вертикальные карточки в ряд, кликабельные ссылки на карточки товаров и dizio.ru,
// многостраничность без разрезания карточек, шапка и подвал на каждой странице.
import { jsPDF } from 'jspdf';
import interRegularUrl from '../assets/fonts/Inter-Regular.ttf?url';
import interMediumUrl from '../assets/fonts/Inter-Medium.ttf?url';

const INK = '#35233B';
const MUTED = '#7A6A80';
const CARD = '#FAF9FC';
const TILE = '#F6F4F9';
const LINE = '#ECE8EF';
const LINK = '#5D30F4';

const PAGE_W = 210;
const PAGE_H = 297;
const M = 14;
const COLS = 2;
const COL_GAP = 6;
const ROW_GAP = 5;
const CARD_W = (PAGE_W - M * 2 - COL_GAP * (COLS - 1)) / COLS; // 88
const PAD = 3;
const PHOTO_W = CARD_W - PAD * 2; // 82
const PHOTO_H = 56;
const CARD_H = 96;
const SITE_URL = 'https://dizio.ru';

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const formatRuDate = (d = new Date()) => d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();

const rub = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';
const clean = (s) =>
  String(s || '')
    .replace(/\s*\u00B7\s*/g, ', ')
    .replace(/\s*,(\s*,)+/g, ',')
    .replace(/[\s,;]+$/g, '')
    .replace(/^[\s,;]+/g, '')
    .trim();

// Габариты не разрываются переносом строки
const keepDimsTogether = (s) =>
  s
    .replace(/(\d)\s*[×xх]\s*(?=\d)/g, '$1\u00A0×\u00A0')
    .replace(/(\d)\s+(мм|см)(?![\u0400-\u04FF])/g, '$1\u00A0$2')
    .replace(/([Ø⌀])\s+(?=\d)/g, '$1\u00A0');

export function productPageUrl(productId) {
  const baseUrl = window.location.origin + window.location.pathname;
  return baseUrl + '#/product/' + encodeURIComponent(productId);
}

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

// Границы самого предмета на студийном фото (фон однотонный светлый), чтобы мебель была крупной
function contentBounds(img) {
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  const full = { x: 0, y: 0, w: W, h: H };
  try {
    const k = Math.min(1, 400 / Math.max(W, H));
    const w = Math.max(1, Math.round(W * k));
    const h = Math.max(1, Math.round(H * k));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    const corner = (x, y) => {
      const i = (y * w + x) * 4;
      return [d[i], d[i + 1], d[i + 2]];
    };
    const cs = [corner(1, 1), corner(w - 2, 1), corner(1, h - 2), corner(w - 2, h - 2)];
    const bg = [0, 1, 2].map((j) => cs.reduce((s, p) => s + p[j], 0) / cs.length);
    // если углы сильно различаются, фон не однотонный, ничего не обрезаем
    const spread = Math.max(...cs.map((p) => Math.max(...[0, 1, 2].map((j) => Math.abs(p[j] - bg[j])))));
    if (spread > 28) return full;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const diff = Math.max(Math.abs(d[i] - bg[0]), Math.abs(d[i + 1] - bg[1]), Math.abs(d[i + 2] - bg[2]));
        if (diff > 22 && d[i + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0) return full;
    const bx = minX / k, by = minY / k, bw = (maxX - minX + 1) / k, bh = (maxY - minY + 1) / k;
    const m = Math.max(bw, bh) * 0.06;
    const x0 = Math.max(0, bx - m), y0 = Math.max(0, by - m);
    const x1 = Math.min(W, bx + bw + m), y1 = Math.min(H, by + bh + m);
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, bg };
  } catch {
    return full;
  }
}

async function imageToJpeg(src, aspect = PHOTO_W / PHOTO_H, pxW = 1200) {
  const img = await loadImage(src);
  if (!img || !img.naturalWidth) return null;
  try {
    if (img.decode) await img.decode();
  } catch {}
  const b = contentBounds(img);
  const pxH = Math.round(pxW / aspect);
  const c = document.createElement('canvas');
  c.width = pxW;
  c.height = pxH;
  const ctx = c.getContext('2d');
  const bg = b.bg ? 'rgb(' + b.bg.map((v) => Math.round(v)).join(',') + ')' : TILE;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, pxW, pxH);
  const padX = pxW * 0.05;
  const padY = pxH * 0.07;
  const s = Math.min((pxW - padX * 2) / b.w, (pxH - padY * 2) / b.h);
  const w = b.w * s;
  const h = b.h * s;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, b.x, b.y, b.w, b.h, (pxW - w) / 2, (pxH - h) / 2, w, h);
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
    const fy = PAGE_H - 9;
    setFont('normal', 8.5, LINK);
    doc.text('dizio.ru', M, fy);
    const siteW = doc.getTextWidth('dizio.ru');
    doc.link(M, fy - 3.4, siteW, 4.6, { url: SITE_URL });
    setFont('normal', 8.5, MUTED);
    doc.text(', +7 (495) 142-88-40, project@dizio.ru', M + siteW, fy);
    doc.text(String(pageNo), PAGE_W - M, fy, { align: 'right' });
  };

  let page = 1;
  let y = drawHeader();
  const bottomLimit = PAGE_H - 18;

  const drawCard = (row, i, x, cy) => {
    roundedRect(doc, x, cy, CARD_W, CARD_H, 4, CARD);

    // Крупное студийное фото
    const px = x + PAD;
    const py = cy + PAD;
    roundedRect(doc, px, py, PHOTO_W, PHOTO_H, 2.6, TILE);
    if (photos[i]) doc.addImage(photos[i], 'JPEG', px, py, PHOTO_W, PHOTO_H, undefined, 'FAST');

    const tx = x + 5.5;
    const right = x + CARD_W - 5.5;
    const innerW = right - tx;

    // Название
    let ty = py + PHOTO_H + 7.6;
    setFont('medium', 14, INK);
    const name = clean(row.product.name);
    const nameLines = doc.splitTextToSize(name, innerW);
    doc.text(nameLines[0] + (nameLines.length > 1 ? '…' : ''), tx, ty);

    // Параметры: ткань/материал, оттенок, габариты (без висячей запятой)
    ty += 5.2;
    setFont('normal', 9, MUTED);
    const subLines = doc.splitTextToSize(keepDimsTogether(clean(row.subtitle)), innerW).slice(0, 2);
    doc.text(subLines, tx, ty, { lineHeightFactor: 1.3 });

    // Количество × цена за штуку и сумма по позиции
    const qy = py + PHOTO_H + 23.4;
    setFont('normal', 9.5, MUTED);
    doc.text(row.qty + ' шт. × ' + rub(row.unitPrice), tx, qy);
    setFont('medium', 15, INK);
    doc.text(rub(row.lineTotal), right, qy + 0.4, { align: 'right' });

    // Ссылка на карточку товара
    const pid = row.productId || (row.product && row.product.id);
    const url = productPageUrl(pid);
    const ly = cy + CARD_H - 5.2;
    setFont('medium', 9.5, LINK);
    const label = 'Открыть на сайте';
    doc.text(label, tx, ly);
    const lw = doc.getTextWidth(label);
    doc.link(tx, ly - 3.4, lw, 4.6, { url });

    // Вся карточка кликабельна и ведёт на карточку этого товара
    doc.link(x, cy, CARD_W, CARD_H, { url });
  };

  for (let i = 0; i < rows.length; i += COLS) {
    if (y + CARD_H > bottomLimit) {
      doc.addPage();
      page += 1;
      y = drawHeader();
    }
    for (let c = 0; c < COLS && i + c < rows.length; c++) {
      drawCard(rows[i + c], i + c, M + c * (CARD_W + COL_GAP), y);
    }
    y += CARD_H + ROW_GAP;
  }

  const totalsH = withVat ? 40 : 32;
  if (y + totalsH > bottomLimit) {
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
