import React from 'react';

// Контурный чертёж мебели без обивки (столы и стулья без обивки) в стиле эталона Лилии:
// только контуры без заливки, графитово-серая палитра, белые подложки под цифрами без бордера.
// Форм-фактор берётся из метаданных модели (форма столешницы, тип опоры, тип стула).

const INK = '#4A4550';
const DIM = '#8C8791';
const GUIDE = '#CFCCD2';
const CAPTION = '#9A96A0';

function DimLabel({ x, y, text, vertical = false }) {
  const w = Math.max(56, text.length * 7 + 18);
  return (
    <g transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}>
      <rect x={x - w / 2} y={y - 11} width={w} height={22} rx={11} fill="#FFFFFF" />
      <text x={x} y={y + 4} textAnchor="middle" fill={INK} fontSize="12" fontWeight="500">
        {text}
      </text>
    </g>
  );
}

function ArrowDefs({ uid }) {
  return (
    <defs>
      <marker id={`${uid}A`} markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
        <path d="M6,1 L1,3.5 L6,6" fill="none" stroke={DIM} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${uid}B`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M1,1 L6,3.5 L1,6" fill="none" stroke={DIM} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

function HDim({ uid, x1, x2, yObj, y, label }) {
  return (
    <g>
      <line x1={x1} y1={yObj} x2={x1} y2={y + 6} stroke={GUIDE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={x2} y1={yObj} x2={x2} y2={y + 6} stroke={GUIDE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={x1 + 4} y1={y} x2={x2 - 4} y2={y} stroke={DIM} strokeWidth="1.2" markerStart={`url(#${uid}A)`} markerEnd={`url(#${uid}B)`} />
      <DimLabel x={(x1 + x2) / 2} y={y} text={label} />
    </g>
  );
}

function VDim({ uid, x, y1, y2, xObjTop, xObjBottom, label }) {
  return (
    <g>
      <line x1={x - 8} y1={y1} x2={xObjTop} y2={y1} stroke={GUIDE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={x - 8} y1={y2} x2={xObjBottom} y2={y2} stroke={GUIDE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={x} y1={y1 + 4} x2={x} y2={y2 - 4} stroke={DIM} strokeWidth="1.2" markerStart={`url(#${uid}A)`} markerEnd={`url(#${uid}B)`} />
      <DimLabel x={x} y={(y1 + y2) / 2} text={label} vertical />
    </g>
  );
}

function SeatDim({ uid, x, ySeat, yFloor, xFrom, label }) {
  return (
    <g>
      <line x1={xFrom} y1={ySeat} x2={x + 8} y2={ySeat} stroke={GUIDE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={x} y1={ySeat + 4} x2={x} y2={yFloor - 4} stroke={DIM} strokeWidth="1.2" markerStart={`url(#${uid}A)`} markerEnd={`url(#${uid}B)`} />
      <DimLabel x={x} y={(ySeat + yFloor) / 2} text={label} vertical />
    </g>
  );
}

const FLOOR = 330;
const DIM_Y = 364;
const TOP_T = 9; // толщина столешницы на чертеже

/* ---------------- Опоры столов (координаты: центр x, столешница снизу yTop, пол yFloor) ---------------- */

function TableBase({ base, cx, yTop, yFloor, halfW, side = false }) {
  const h = yFloor - yTop;
  const g = { stroke: INK, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  switch (base) {
    case 'legs4': {
      const inset = side ? halfW * 0.18 : halfW * 0.08;
      const xs = [cx - halfW + inset, cx + halfW - inset];
      return (
        <g {...g}>
          {xs.map((x, i) => (
            <rect key={i} x={x - 4} y={yTop} width={8} height={h} rx={1.5} strokeWidth="1.6" />
          ))}
        </g>
      );
    }
    case 'uloop': {
      const inset = side ? halfW * 0.2 : halfW * 0.12;
      const xs = [cx - halfW + inset, cx + halfW - inset];
      if (side) {
        // вид сбоку: П-образная рамка
        return (
          <g {...g}>
            <path d={`M ${xs[0]} ${yTop} L ${xs[0]} ${yFloor} L ${xs[1]} ${yFloor} L ${xs[1]} ${yTop}`} strokeWidth="1.6" />
            <path d={`M ${xs[0] + 7} ${yTop} L ${xs[0] + 7} ${yFloor - 7} L ${xs[1] - 7} ${yFloor - 7} L ${xs[1] - 7} ${yTop}`} strokeWidth="1.2" />
          </g>
        );
      }
      return (
        <g {...g}>
          {xs.map((x, i) => (
            <g key={i}>
              <rect x={x - 16} y={yTop} width={32} height={h - 6} rx={2} strokeWidth="1.6" />
              <path d={`M ${x - 9} ${yTop} L ${x - 9} ${yFloor - 13} L ${x + 9} ${yFloor - 13} L ${x + 9} ${yTop}`} strokeWidth="1.1" stroke={GUIDE} />
              <line x1={x - 20} y1={yFloor} x2={x + 20} y2={yFloor} strokeWidth="1.6" />
            </g>
          ))}
        </g>
      );
    }
    case 'column-ribbed':
    case 'column-ribbed-oval': {
      const cw = side && base === 'column-ribbed-oval' ? 34 : 46;
      const ribs = [];
      for (let x = cx - cw / 2 + 6; x < cx + cw / 2 - 3; x += 6) {
        ribs.push(<line key={x} x1={x} y1={yTop + 4} x2={x} y2={yFloor - (base === 'column-ribbed-oval' ? 10 : 2)} strokeWidth="1" stroke={GUIDE} />);
      }
      const baseRx = base === 'column-ribbed-oval' ? (side ? 62 : 92) : cw / 2 + 6;
      return (
        <g {...g}>
          <rect x={cx - cw / 2} y={yTop} width={cw} height={h - (base === 'column-ribbed-oval' ? 9 : 0)} strokeWidth="1.6" />
          {ribs}
          {base === 'column-ribbed-oval' ? (
            <ellipse cx={cx} cy={yFloor - 5} rx={baseRx} ry={5.5} strokeWidth="1.6" />
          ) : (
            <ellipse cx={cx} cy={yFloor - 3} rx={baseRx} ry={3.5} strokeWidth="1.4" />
          )}
        </g>
      );
    }
    case 'pedestal-round':
    case 'pedestal-square': {
      const baseRx = base === 'pedestal-round' ? 62 : 58;
      return (
        <g {...g}>
          <rect x={cx - 11} y={yTop} width={22} height={h - 8} strokeWidth="1.6" />
          {base === 'pedestal-round' ? (
            <ellipse cx={cx} cy={yFloor - 4} rx={baseRx} ry={5} strokeWidth="1.6" />
          ) : (
            <path d={`M ${cx - baseRx} ${yFloor} L ${cx - baseRx + 8} ${yFloor - 8} L ${cx + baseRx - 8} ${yFloor - 8} L ${cx + baseRx} ${yFloor} Z`} strokeWidth="1.6" />
          )}
        </g>
      );
    }
    case 'lattice': {
      const cw = side ? 40 : 70;
      const lines = [];
      for (let x = cx - cw / 2 + 7; x < cx + cw / 2 - 3; x += 7) {
        lines.push(<line key={'v' + x} x1={x} y1={yTop + 6} x2={x} y2={yFloor - 12} strokeWidth="1" stroke={GUIDE} />);
      }
      return (
        <g {...g}>
          <rect x={cx - cw / 2} y={yTop} width={cw} height={h - 8} strokeWidth="1.6" />
          {lines}
          <line x1={cx - cw / 2} y1={yTop + (h - 8) / 2} x2={cx + cw / 2} y2={yTop + (h - 8) / 2} strokeWidth="1" stroke={GUIDE} />
          <path d={`M ${cx - cw / 2 - 22} ${yFloor} L ${cx - cw / 2 - 14} ${yFloor - 8} L ${cx + cw / 2 + 14} ${yFloor - 8} L ${cx + cw / 2 + 22} ${yFloor} Z`} strokeWidth="1.6" />
        </g>
      );
    }
    case 'x': {
      const span = halfW * 0.62;
      return (
        <g {...g}>
          <path d={`M ${cx - span} ${yTop} L ${cx + span * 0.55} ${yFloor - 8} M ${cx + span} ${yTop} L ${cx - span * 0.55} ${yFloor - 8}`} strokeWidth="1.6" />
          <path d={`M ${cx - span + 12} ${yTop} L ${cx + span * 0.55 + 12} ${yFloor - 8} M ${cx + span - 12} ${yTop} L ${cx - span * 0.55 - 12} ${yFloor - 8}`} strokeWidth="1.2" />
          <rect x={cx - span * 0.8} y={yFloor - 8} width={span * 1.6} height={8} rx={2} strokeWidth="1.6" />
        </g>
      );
    }
    case 'two-curved': {
      const xs = [cx - halfW * 0.5, cx + halfW * 0.5];
      return (
        <g {...g}>
          {xs.map((x, i) => (
            <g key={i}>
              <path d={`M ${x - 22} ${yTop} L ${x - 22} ${yFloor - 30} C ${x - 22} ${yFloor - 8}, ${x - 10} ${yFloor}, ${x + 8} ${yFloor} L ${x + 26} ${yFloor}`} strokeWidth="1.6" />
              <path d={`M ${x + 4} ${yTop} L ${x + 4} ${yFloor - 34} C ${x + 4} ${yFloor - 16}, ${x + 12} ${yFloor - 8}, ${x + 26} ${yFloor - 8}`} strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    }
    case 'two-oval': {
      const xs = [cx - halfW * 0.42, cx + halfW * 0.42];
      return (
        <g {...g}>
          {xs.map((x, i) => (
            <rect key={i} x={x - 6} y={yTop} width={12} height={h - 8} strokeWidth="1.6" />
          ))}
          <ellipse cx={cx} cy={yFloor - 4} rx={halfW * 0.42 + 34} ry={5} strokeWidth="1.6" />
        </g>
      );
    }
    case 'cross': {
      return (
        <g {...g}>
          <rect x={cx - 5} y={yTop} width={10} height={h - 8} strokeWidth="1.6" />
          {side ? (
            <path d={`M ${cx - halfW * 0.55} ${yFloor} L ${cx - halfW * 0.45} ${yFloor - 8} L ${cx + halfW * 0.45} ${yFloor - 8} L ${cx + halfW * 0.55} ${yFloor}`} strokeWidth="1.6" />
          ) : (
            <>
              <path d={`M ${cx - halfW * 0.62} ${yFloor} L ${cx - halfW * 0.5} ${yFloor - 8} L ${cx + halfW * 0.5} ${yFloor - 8} L ${cx + halfW * 0.62} ${yFloor}`} strokeWidth="1.6" />
              <path d={`M ${cx - 16} ${yFloor - 8} L ${cx - 10} ${yFloor - 16} L ${cx + 10} ${yFloor - 16} L ${cx + 16} ${yFloor - 8}`} strokeWidth="1.2" />
            </>
          )}
        </g>
      );
    }
    case 'ring': {
      // журнальный столик на круглом металлическом кольце-каркасе
      const rx = halfW * 0.86;
      return (
        <g {...g}>
          <path d={`M ${cx - rx} ${yTop} L ${cx - rx} ${yFloor - 22} C ${cx - rx} ${yFloor - 4}, ${cx - rx + 18} ${yFloor}, ${cx - rx + 40} ${yFloor} L ${cx + rx - 40} ${yFloor} C ${cx + rx - 18} ${yFloor}, ${cx + rx} ${yFloor - 4}, ${cx + rx} ${yFloor - 22} L ${cx + rx} ${yTop}`} strokeWidth="1.6" />
          <path d={`M ${cx - rx + 7} ${yTop} L ${cx - rx + 7} ${yFloor - 24} C ${cx - rx + 7} ${yFloor - 11}, ${cx - rx + 22} ${yFloor - 7}, ${cx - rx + 40} ${yFloor - 7} L ${cx + rx - 40} ${yFloor - 7} C ${cx + rx - 22} ${yFloor - 7}, ${cx + rx - 7} ${yFloor - 11}, ${cx + rx - 7} ${yFloor - 24} L ${cx + rx - 7} ${yTop}`} strokeWidth="1.1" stroke={GUIDE} />
          <line x1={cx - rx + 14} y1={yFloor} x2={cx - rx + 26} y2={yFloor + 4} strokeWidth="1.4" />
          <line x1={cx + rx - 14} y1={yFloor} x2={cx + rx - 26} y2={yFloor + 4} strokeWidth="1.4" />
        </g>
      );
    }
    default:
      return null;
  }
}

function TableTopFront({ shape, x, y, w }) {
  const g = { stroke: INK, fill: 'none', strokeLinejoin: 'round' };
  if (shape === 'round' || shape === 'coffee-round') {
    // круглая столешница спереди: тонкая плита со скруглёнными торцами и линия кромки
    return (
      <g {...g}>
        <rect x={x} y={y} width={w} height={TOP_T} rx={TOP_T / 2} strokeWidth="1.8" />
      </g>
    );
  }
  if (shape === 'oval') {
    return (
      <g {...g}>
        <rect x={x} y={y} width={w} height={TOP_T} rx={TOP_T / 2} strokeWidth="1.8" />
      </g>
    );
  }
  const r = shape === 'rounded-rect' ? 3 : 1.5;
  return (
    <g {...g}>
      <rect x={x} y={y} width={w} height={TOP_T} rx={r} strokeWidth="1.8" />
    </g>
  );
}

/* ---------------- Стулья без обивки ---------------- */

function HardChairFront({ style, arms, bar, cx, yTop, yFloor, halfW, seatY }) {
  const g = { stroke: INK, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  const L = cx - halfW;
  const R = cx + halfW;
  const legIn = halfW * 0.16;
  if (style === 'tolix') {
    return (
      <g {...g}>
        {/* спинка */}
        <path d={`M ${L + legIn} ${seatY - 6} L ${L + legIn + 4} ${yTop + 10} C ${L + legIn + 4} ${yTop}, ${R - legIn - 4} ${yTop}, ${R - legIn - 4} ${yTop + 10} L ${R - legIn} ${seatY - 6}`} strokeWidth="1.8" />
        <path d={`M ${L + legIn + 12} ${seatY - 10} L ${L + legIn + 14} ${yTop + 18} M ${R - legIn - 12} ${seatY - 10} L ${R - legIn - 14} ${yTop + 18}`} strokeWidth="1" stroke={GUIDE} />
        {arms && (
          <>
            <path d={`M ${L + legIn + 2} ${yTop + (seatY - yTop) * 0.45} C ${L - 4} ${yTop + (seatY - yTop) * 0.5}, ${L - 2} ${seatY - 34}, ${L + 6} ${seatY - 30} L ${L + legIn + 6} ${seatY - 26}`} strokeWidth="1.4" />
            <path d={`M ${R - legIn - 2} ${yTop + (seatY - yTop) * 0.45} C ${R + 4} ${yTop + (seatY - yTop) * 0.5}, ${R + 2} ${seatY - 34}, ${R - 6} ${seatY - 30} L ${R - legIn - 6} ${seatY - 26}`} strokeWidth="1.4" />
          </>
        )}
        {/* сиденье */}
        <path d={`M ${L + 4} ${seatY - 8} L ${R - 4} ${seatY - 8} L ${R - 8} ${seatY + 4} L ${L + 8} ${seatY + 4} Z`} strokeWidth="1.6" />
        {/* ножки с лёгким расширением книзу */}
        <path d={`M ${L + 10} ${seatY + 4} L ${L} ${yFloor} M ${R - 10} ${seatY + 4} L ${R} ${yFloor}`} strokeWidth="1.5" />
        <path d={`M ${L + legIn + 12} ${seatY + 4} L ${L + legIn + 8} ${yFloor} M ${R - legIn - 12} ${seatY + 4} L ${R - legIn - 8} ${yFloor}`} strokeWidth="1.2" />
        {bar && <path d={`M ${L + 6} ${seatY + (yFloor - seatY) * 0.62} L ${R - 6} ${seatY + (yFloor - seatY) * 0.62}`} strokeWidth="1.3" />}
      </g>
    );
  }
  if (style === 'chiavari') {
    return (
      <g {...g}>
        {/* высокая спинка с вертикальными стойками */}
        <path d={`M ${L + legIn + 6} ${seatY - 4} L ${L + legIn + 10} ${yTop + 8} C ${L + legIn + 12} ${yTop - 2}, ${R - legIn - 12} ${yTop - 2}, ${R - legIn - 10} ${yTop + 8} L ${R - legIn - 6} ${seatY - 4}`} strokeWidth="1.8" />
        {[0.3, 0.5, 0.7].map((k) => (
          <line key={k} x1={L + (R - L) * k} y1={yTop + 8} x2={L + (R - L) * k} y2={seatY - 6} strokeWidth="1.1" />
        ))}
        {/* сиденье */}
        <rect x={L + 6} y={seatY - 6} width={R - L - 12} height={9} rx={2} strokeWidth="1.6" />
        {/* ножки */}
        <path d={`M ${L + 10} ${seatY + 3} L ${L + 4} ${yFloor} M ${R - 10} ${seatY + 3} L ${R - 4} ${yFloor}`} strokeWidth="1.5" />
        <path d={`M ${L + legIn + 14} ${seatY + 3} L ${L + legIn + 12} ${yFloor} M ${R - legIn - 14} ${seatY + 3} L ${R - legIn - 12} ${yFloor}`} strokeWidth="1.1" stroke={GUIDE} />
        <line x1={L + 8} y1={seatY + (yFloor - seatY) * 0.55} x2={R - 8} y2={seatY + (yFloor - seatY) * 0.55} strokeWidth="1.1" />
      </g>
    );
  }
  // деревянный стул (Такер): реечная спинка
  return (
    <g {...g}>
      <path d={`M ${L + legIn + 4} ${seatY} L ${L + legIn + 4} ${yTop + 6} C ${L + legIn + 4} ${yTop - 2}, ${R - legIn - 4} ${yTop - 2}, ${R - legIn - 4} ${yTop + 6} L ${R - legIn - 4} ${seatY}`} strokeWidth="1.8" />
      {[0.36, 0.5, 0.64].map((k) => (
        <line key={k} x1={L + (R - L) * k} y1={yTop + 8} x2={L + (R - L) * k} y2={seatY - 4} strokeWidth="1.1" />
      ))}
      <rect x={L + 4} y={seatY - 8} width={R - L - 8} height={9} rx={2} strokeWidth="1.6" />
      <path d={`M ${L + 8} ${seatY + 1} L ${L + 2} ${yFloor} M ${R - 8} ${seatY + 1} L ${R - 2} ${yFloor}`} strokeWidth="1.5" />
      <path d={`M ${L + legIn + 12} ${seatY + 1} L ${L + legIn + 10} ${yFloor} M ${R - legIn - 12} ${seatY + 1} L ${R - legIn - 10} ${yFloor}`} strokeWidth="1.1" stroke={GUIDE} />
      <line x1={L + 6} y1={seatY + (yFloor - seatY) * 0.5} x2={R - 6} y2={seatY + (yFloor - seatY) * 0.5} strokeWidth="1.1" />
    </g>
  );
}

function HardChairSide({ style, arms, bar, cx, yTop, yFloor, halfD, seatY }) {
  const g = { stroke: INK, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  const L = cx - halfD; // задняя сторона
  const R = cx + halfD; // передняя сторона
  const backTop = style === 'tolix' ? L + halfD * 0.25 : L + halfD * 0.18;
  return (
    <g {...g}>
      {/* спинка с лёгким наклоном назад */}
      <path d={`M ${L + halfD * 0.42} ${seatY - 4} L ${backTop} ${yTop + 8} C ${backTop - 2} ${yTop - 2}, ${backTop + 16} ${yTop - 3}, ${backTop + 18} ${yTop + 8} L ${L + halfD * 0.56} ${seatY - 4}`} strokeWidth="1.8" />
      {arms && (
        <path d={`M ${backTop + 8} ${yTop + (seatY - yTop) * 0.42} C ${cx + halfD * 0.2} ${yTop + (seatY - yTop) * 0.5}, ${cx + halfD * 0.55} ${seatY - 40}, ${cx + halfD * 0.5} ${seatY - 30}`} strokeWidth="1.4" />
      )}
      {/* сиденье */}
      <rect x={L + halfD * 0.3} y={seatY - 7} width={R - L - halfD * 0.34} height={9} rx={2} strokeWidth="1.6" />
      {/* ножки */}
      <path d={`M ${L + halfD * 0.42} ${seatY + 2} L ${L + halfD * 0.2} ${yFloor} M ${R - halfD * 0.12} ${seatY + 2} L ${R - halfD * 0.02} ${yFloor}`} strokeWidth="1.5" />
      <line x1={L + halfD * 0.34} y1={seatY + (yFloor - seatY) * (bar ? 0.62 : 0.52)} x2={R - halfD * 0.1} y2={seatY + (yFloor - seatY) * (bar ? 0.62 : 0.52)} strokeWidth="1.1" />
    </g>
  );
}

export default function HardFurnitureBlueprintSvg({ product, meta }) {
  const uid = 'hbp';
  const d = meta.dims || {};
  const mm = (v) => (v ? `${v} мм` : '');
  const isTable = meta.kind === 'table';
  const caption = product?.hasPassport
    ? 'Габаритная схема в мм. Полный чертёж с узлами в техпаспорте PDF'
    : 'Габаритная схема в мм';

  // Пропорции: масштаб по высоте и ширине, чтобы силуэт повторял реальные пропорции модели
  const realW = d.dia || d.w || 1000;
  const realD = d.dia || d.d || realW;
  const realH = d.h || 740;

  if (isTable) {
    const coffee = meta.shape === 'coffee-round';
    const frontW = Math.max(150, Math.min(330, (realW / Math.max(realH, 1)) * (coffee ? 150 : 190)));
    const sideW = Math.max(110, Math.min(240, frontW * (realD / realW)));
    const tableH = coffee ? 120 : Math.max(120, Math.min(215, frontW * (realH / realW)));
    const yTopSlab = FLOOR - tableH;
    const yTop = yTopSlab + TOP_T;
    const frontX = 110 + (330 - frontW) / 2;
    const sideX = 520 + (240 - sideW) / 2;
    const fcx = frontX + frontW / 2;
    const scx = sideX + sideW / 2;
    const wLabel = d.dia ? `Ø ${d.dia} мм` : mm(d.w);
    const dLabel = d.dia ? `Ø ${d.dia} мм` : mm(d.d);
    return (
      <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 select-none bg-white">
        <svg viewBox="40 8 720 424" className="w-full h-full max-h-[440px]" fill="none" role="img"
          aria-label={`Чертёж ${product?.name || ''}: ${d.dia ? 'диаметр ' + d.dia : 'ширина ' + d.w} мм${d.dia ? '' : ', глубина ' + d.d + ' мм'}, высота ${d.h} мм`}>
          <ArrowDefs uid={uid} />
          <g transform={`translate(${frontX}, 0)`}>
            <text x={frontW / 2} y="34" textAnchor="middle" fill={CAPTION} fontSize="12">Вид спереди</text>
          </g>
          <TableBase base={meta.base} cx={fcx} yTop={yTop} yFloor={FLOOR} halfW={frontW / 2} />
          <TableTopFront shape={meta.shape} x={frontX} y={yTopSlab} w={frontW} />
          <line x1={frontX - 10} y1={FLOOR} x2={frontX + frontW + 10} y2={FLOOR} stroke={GUIDE} strokeWidth="1" />
          {wLabel && <HDim uid={uid} x1={frontX} x2={frontX + frontW} yObj={FLOOR - 10} y={DIM_Y} label={wLabel} />}
          {d.h && <VDim uid={uid} x={frontX - 36} y1={yTopSlab} y2={FLOOR} xObjTop={frontX} xObjBottom={frontX - 10} label={mm(d.h)} />}

          <g transform={`translate(${sideX}, 0)`}>
            <text x={sideW / 2} y="34" textAnchor="middle" fill={CAPTION} fontSize="12">{d.dia ? 'Вид сверху' : 'Вид сбоку'}</text>
          </g>
          {d.dia ? (
            // для круглого стола второй вид показывает круглую столешницу сверху и контур опоры
            <g stroke={INK} fill="none">
              <circle cx={scx} cy={(yTopSlab + FLOOR) / 2 + 10} r={Math.min(sideW, FLOOR - yTopSlab) / 2 + 10} strokeWidth="1.8" />
              {meta.base === 'ring' ? (
                <circle cx={scx} cy={(yTopSlab + FLOOR) / 2 + 10} r={(Math.min(sideW, FLOOR - yTopSlab) / 2 + 10) * 0.86} strokeWidth="1.1" stroke={GUIDE} />
              ) : (
                <circle cx={scx} cy={(yTopSlab + FLOOR) / 2 + 10} r={Math.min(26, sideW * 0.16)} strokeWidth="1.2" strokeDasharray="4 3" />
              )}
              {dLabel && <HDim uid={uid} x1={scx - (Math.min(sideW, FLOOR - yTopSlab) / 2 + 10)} x2={scx + (Math.min(sideW, FLOOR - yTopSlab) / 2 + 10)} yObj={FLOOR - 10} y={DIM_Y} label={dLabel} />}
            </g>
          ) : (
            <>
              <TableBase base={meta.base} cx={scx} yTop={yTop} yFloor={FLOOR} halfW={sideW / 2} side />
              <TableTopFront shape={meta.shape} x={sideX} y={yTopSlab} w={sideW} />
              <line x1={sideX - 10} y1={FLOOR} x2={sideX + sideW + 10} y2={FLOOR} stroke={GUIDE} strokeWidth="1" />
              {dLabel && <HDim uid={uid} x1={sideX} x2={sideX + sideW} yObj={FLOOR - 10} y={DIM_Y} label={dLabel} />}
            </>
          )}
          <text x="400" y="418" textAnchor="middle" fill={CAPTION} fontSize="12">{caption}</text>
        </svg>
      </div>
    );
  }

  // Стул без обивки
  const frontW = Math.max(120, Math.min(210, 250 * (realW / realH) * 1.15));
  const sideW = Math.max(120, Math.min(230, 250 * (realD / realH) * 1.15));
  const chairH = 250;
  const yTop = FLOOR - chairH;
  const seat = d.seat || null;
  const seatY = seat ? FLOOR - chairH * (seat / realH) : FLOOR - chairH * 0.5;
  const frontX = 120 + (280 - frontW) / 2;
  const sideX = 500 + (240 - sideW) / 2;
  const fcx = frontX + frontW / 2;
  const scx = sideX + sideW / 2;
  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 select-none bg-white">
      <svg viewBox="40 8 720 424" className="w-full h-full max-h-[440px]" fill="none" role="img"
        aria-label={`Чертёж ${product?.name || ''}: ширина ${d.w} мм, глубина ${d.d} мм, высота ${d.h} мм${seat ? ', высота сиденья ' + seat + ' мм' : ''}`}>
        <ArrowDefs uid={uid} />
        <text x={fcx} y="34" textAnchor="middle" fill={CAPTION} fontSize="12">Вид спереди</text>
        <HardChairFront style={meta.chairStyle} arms={meta.arms} bar={meta.bar} cx={fcx} yTop={yTop} yFloor={FLOOR} halfW={frontW / 2} seatY={seatY} />
        <line x1={frontX - 14} y1={FLOOR} x2={frontX + frontW + 14} y2={FLOOR} stroke={GUIDE} strokeWidth="1" />
        {d.w && <HDim uid={uid} x1={frontX} x2={frontX + frontW} yObj={FLOOR - 10} y={DIM_Y} label={mm(d.w)} />}
        {d.h && <VDim uid={uid} x={frontX - 36} y1={yTop} y2={FLOOR} xObjTop={frontX} xObjBottom={frontX - 14} label={mm(d.h)} />}
        {seat && <SeatDim uid={uid} x={frontX + frontW + 34} ySeat={seatY} yFloor={FLOOR} xFrom={frontX + frontW - 4} label={mm(seat)} />}

        <text x={scx} y="34" textAnchor="middle" fill={CAPTION} fontSize="12">Вид сбоку</text>
        <HardChairSide style={meta.chairStyle} arms={meta.arms} bar={meta.bar} cx={scx} yTop={yTop} yFloor={FLOOR} halfD={sideW / 2} seatY={seatY} />
        <line x1={sideX - 10} y1={FLOOR} x2={sideX + sideW + 10} y2={FLOOR} stroke={GUIDE} strokeWidth="1" />
        {d.d && <HDim uid={uid} x1={sideX} x2={sideX + sideW} yObj={FLOOR - 10} y={DIM_Y} label={mm(d.d)} />}
        <text x="400" y="418" textAnchor="middle" fill={CAPTION} fontSize="12">{caption}</text>
      </svg>
    </div>
  );
}
