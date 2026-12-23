import React from 'react';
import LiliaBlueprintSvg from './LiliaBlueprintSvg';

// Универсальный контурный чертёж мягкой мебели на базе утверждённого чертежа Лилии (Figma 1671:771).
// Только контуры без заливки, графитово-серая палитра (#4A4550 / #8C8791 / #CFCCD2),
// белые подложки под цифрами без бордера. Габариты подставляются из данных модели.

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

// Горизонтальная размерная линия под видом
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

// Вертикальная размерная линия слева от вида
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

// Вертикальная размерная линия справа (высота сиденья)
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
const DIM_Y = 362;

/* ---------- Силуэты (координаты внутри своей группы, пол на y = 290) ---------- */

function SofaFront() {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* спинка */}
      <path d="M 22 196 L 22 44 C 22 26, 34 16, 54 16 L 306 16 C 326 16, 338 26, 338 44 L 338 196" strokeWidth="1.8" />
      {/* деление спинки на секции */}
      <path d="M 127 22 L 127 96 M 233 22 L 233 96" strokeWidth="1" stroke={GUIDE} />
      {/* подлокотники */}
      <path d="M 22 112 C 8 112, 6 122, 6 136 L 6 206 C 6 214, 12 218, 20 218 L 44 218 L 44 112 Z" strokeWidth="1.6" />
      <path d="M 338 112 C 352 112, 354 122, 354 136 L 354 206 C 354 214, 348 218, 340 218 L 316 218 L 316 112 Z" strokeWidth="1.6" />
      {/* подушки сиденья */}
      <path d="M 48 104 L 122 104 C 128 104, 130 108, 130 114 L 130 150 C 130 158, 126 162, 118 162 L 52 162 C 46 162, 44 158, 44 150 L 44 114 C 44 108, 44 104, 48 104 Z" strokeWidth="1.4" />
      <path d="M 143 104 L 217 104 C 223 104, 225 108, 225 114 L 225 150 C 225 158, 221 162, 213 162 L 147 162 C 141 162, 139 158, 139 150 L 139 114 C 139 108, 139 104, 143 104 Z" strokeWidth="1.4" />
      <path d="M 238 104 L 312 104 C 318 104, 320 108, 320 114 L 320 150 C 320 158, 316 162, 308 162 L 242 162 C 236 162, 234 158, 234 150 L 234 114 C 234 108, 234 104, 238 104 Z" strokeWidth="1.4" />
      {/* основание */}
      <path d="M 8 218 L 352 218 L 352 240 C 352 244, 349 246, 345 246 L 15 246 C 11 246, 8 244, 8 240 Z" strokeWidth="1.6" />
      {/* ножки */}
      <path d="M 26 246 L 22 290 M 34 246 L 30 290" strokeWidth="1.4" />
      <path d="M 330 246 L 334 290 M 338 246 L 342 290" strokeWidth="1.4" />
    </g>
  );
}

function SofaSide() {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* спинка с наклоном */}
      <path d="M 30 200 L 34 40 C 34 24, 44 16, 60 18 C 74 20, 80 32, 82 50 L 92 120" strokeWidth="1.8" />
      {/* подлокотник */}
      <path d="M 84 112 C 110 112, 170 114, 196 118 C 206 120, 208 130, 206 142 L 204 200" strokeWidth="1.6" />
      {/* подушка сиденья */}
      <path d="M 92 130 L 214 130 C 228 130, 232 140, 232 152 C 232 164, 226 170, 214 170 L 92 170" strokeWidth="1.4" />
      {/* основание */}
      <path d="M 30 200 L 30 240 C 30 244, 33 246, 37 246 L 222 246 C 228 246, 232 242, 232 236 L 232 168" strokeWidth="1.6" />
      {/* ножки */}
      <path d="M 48 246 L 42 290 M 56 246 L 50 290" strokeWidth="1.4" />
      <path d="M 206 246 L 212 290 M 214 246 L 220 290" strokeWidth="1.4" />
    </g>
  );
}

function ArmchairFront() {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* корпус-бочонок */}
      <path d="M 30 214 L 30 96 C 30 44, 66 18, 130 18 C 194 18, 230 44, 230 96 L 230 214 C 230 220, 226 223, 220 223 L 40 223 C 34 223, 30 220, 30 214 Z" strokeWidth="1.8" />
      {/* внутренняя линия спинки и подлокотников */}
      <path d="M 58 160 L 58 100 C 58 66, 84 48, 130 48 C 176 48, 202 66, 202 100 L 202 160" strokeWidth="1.4" />
      {/* подушка сиденья */}
      <rect x="56" y="146" width="148" height="52" rx="22" strokeWidth="1.6" />
      {/* ножки */}
      <path d="M 62 223 L 54 290 M 70 223 L 62 290" strokeWidth="1.4" />
      <path d="M 190 223 L 198 290 M 198 223 L 206 290" strokeWidth="1.4" />
    </g>
  );
}

function ArmchairSide() {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* профиль: спинка, подлокотник */}
      <path d="M 34 214 L 38 60 C 38 32, 54 18, 80 20 C 100 22, 112 40, 124 76 C 132 98, 150 106, 184 108 C 204 109, 210 120, 208 136 L 206 150" strokeWidth="1.8" />
      {/* подушка с выступающим фронтом */}
      <path d="M 118 150 L 222 150 C 240 150, 246 162, 246 176 C 246 192, 238 202, 222 202 L 40 202" strokeWidth="1.6" />
      {/* основание */}
      <path d="M 34 214 C 34 220, 38 223, 44 223 L 228 223 C 234 223, 236 218, 234 210" strokeWidth="1.8" />
      {/* ножки */}
      <path d="M 58 223 L 50 290 M 66 223 L 58 290" strokeWidth="1.4" />
      <path d="M 206 223 L 214 290 M 214 223 L 222 290" strokeWidth="1.4" />
    </g>
  );
}

function ChairFront({ arms = false }) {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* спинка */}
      <path d="M 58 30 C 58 16, 70 10, 90 9 L 130 9 C 150 10, 162 16, 162 30 L 160 128 L 60 128 Z" strokeWidth="1.8" />
      {/* сиденье */}
      <path d="M 44 132 C 44 126, 48 124, 54 124 L 166 124 C 172 124, 176 126, 176 132 L 176 160 C 176 166, 172 168, 166 168 L 54 168 C 48 168, 44 166, 44 160 Z" strokeWidth="1.6" />
      {arms && (
        <>
          <path d="M 60 70 C 40 72, 34 80, 34 92 L 36 124" strokeWidth="1.4" />
          <path d="M 160 70 C 180 72, 186 80, 186 92 L 184 124" strokeWidth="1.4" />
        </>
      )}
      {/* ножки */}
      <path d="M 54 168 L 46 290 M 62 168 L 54 290" strokeWidth="1.4" />
      <path d="M 158 168 L 166 290 M 166 168 L 174 290" strokeWidth="1.4" />
    </g>
  );
}

function ChairSide() {
  return (
    <g stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* спинка с лёгким наклоном */}
      <path d="M 52 124 L 44 26 C 43 14, 52 8, 66 8 C 78 8, 84 14, 84 26 L 80 124" strokeWidth="1.8" />
      {/* сиденье */}
      <path d="M 46 126 L 206 126 C 214 126, 218 130, 218 136 L 218 158 C 218 164, 214 168, 208 168 L 50 168 C 44 168, 42 164, 42 158 L 42 132 C 42 128, 43 126, 46 126 Z" strokeWidth="1.6" />
      {/* ножки */}
      <path d="M 60 168 L 52 290 M 68 168 L 60 290" strokeWidth="1.4" />
      <path d="M 196 168 L 204 290 M 204 168 L 212 290" strokeWidth="1.4" />
    </g>
  );
}

export default function FurnitureBlueprintSvg({ product, kind = 'chair', dims, seatHeight = null }) {
  // Для эталонной Лилии оставляем утверждённый чертёж без изменений
  if (product && product.id === 'lilia') return <LiliaBlueprintSvg />;

  const uid = 'fbp';
  const w = dims?.w ? `${dims.w} мм` : '';
  const d = dims?.d ? `${dims.d} мм` : '';
  const h = dims?.h ? `${dims.h} мм` : '';
  const seat = seatHeight ? `${seatHeight} мм` : '';

  const isSofa = kind === 'sofa';
  const isArm = kind === 'armchair';

  // Раскладка: вид спереди слева, вид сбоку справа
  const frontX = isSofa ? 70 : 96;
  const sideX = isSofa ? 500 : 470;
  const frontW = isSofa ? 360 : 260;
  const sideW = isSofa ? 240 : 250;

  // Верх силуэта и линия сиденья (в координатах группы, группа сдвинута на y=40)
  const topLocal = isSofa ? 16 : isArm ? 18 : 8;
  const seatLocal = isSofa ? 104 : isArm ? 146 : 126;
  const GY = 40;
  const topY = GY + topLocal;
  const seatY = GY + seatLocal;
  const floorY = GY + 290;

  const frontLeft = frontX + (isSofa ? 6 : isArm ? 30 : 44);
  const frontRight = frontX + (isSofa ? 354 : isArm ? 230 : 176);
  const sideLeft = sideX + (isSofa ? 30 : isArm ? 34 : 42);
  const sideRight = sideX + (isSofa ? 232 : isArm ? 246 : 218);

  const name = product?.name || 'Модель';

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 select-none">
      <svg
        viewBox="0 0 760 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[42rem] h-auto"
        role="img"
        aria-label={`Чертёж ${name}: ширина ${dims?.w} мм, глубина ${dims?.d} мм, высота ${dims?.h} мм${seatHeight ? `, высота сиденья ${seatHeight} мм` : ''}`}
      >
        <ArrowDefs uid={uid} />

        {/* ===== ВИД СПЕРЕДИ ===== */}
        <g transform={`translate(${frontX}, ${GY})`}>
          <text x={frontW / 2} y="0" textAnchor="middle" fill={CAPTION} fontSize="12">Вид спереди</text>
          {isSofa ? <SofaFront /> : isArm ? <ArmchairFront /> : <ChairFront arms={/подлокот|локт/i.test(product?.name || '')} />}
          <line x1={isSofa ? -4 : 10} y1="290" x2={frontW - (isSofa ? -4 : 10)} y2="290" stroke={GUIDE} strokeWidth="1" />
        </g>
        {w && <HDim uid={uid} x1={frontLeft} x2={frontRight} yObj={floorY - 20} y={DIM_Y} label={w} />}
        {h && <VDim uid={uid} x={frontX - 30} y1={topY} y2={floorY} xObjTop={frontLeft} xObjBottom={frontLeft - 10} label={h} />}
        {seat && (
          <SeatDim uid={uid} x={frontRight + 36} ySeat={seatY} yFloor={floorY} xFrom={frontRight - 8} label={seat} />
        )}

        {/* ===== ВИД СБОКУ ===== */}
        <g transform={`translate(${sideX}, ${GY})`}>
          <text x={sideW / 2} y="0" textAnchor="middle" fill={CAPTION} fontSize="12">Вид сбоку</text>
          {isSofa ? <SofaSide /> : isArm ? <ArmchairSide /> : <ChairSide />}
          <line x1="12" y1="290" x2={sideW + 6} y2="290" stroke={GUIDE} strokeWidth="1" />
        </g>
        {d && <HDim uid={uid} x1={sideLeft} x2={sideRight} yObj={floorY - 20} y={DIM_Y} label={d} />}

        <text x="380" y="428" textAnchor="middle" fill={CAPTION} fontSize="12">
          {product?.hasPassport
            ? 'Габаритная схема в мм. Полный чертёж с узлами в техпаспорте PDF'
            : 'Габаритная схема в мм'}
        </text>
      </svg>
    </div>
  );
}
