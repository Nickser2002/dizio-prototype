import React from 'react';

// Технический контурный чертёж «Полукресло Лилия» (КРЕ-001), стиль Figma 1671:771
// Только контуры без заливки, графитовая палитра. Габариты: 530 × 590 × 840 мм, сиденье 480 мм
// Масштаб: 1 мм ≈ 0.345 px (840 мм = 290 px)
export default function LiliaBlueprintSvg() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 select-none">
      <svg viewBox="0 0 760 440" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[42rem] h-auto" role="img"
        aria-label="Чертёж Полукресла Лилия: ширина 530 мм, глубина 590 мм, высота 840 мм, высота сиденья 480 мм">
        <defs>
          <marker id="bpA" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto"><path d="M6,1 L1,3.5 L6,6" fill="none" stroke="#8C8791" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></marker>
          <marker id="bpB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M1,1 L6,3.5 L1,6" fill="none" stroke="#8C8791" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></marker>
        </defs>

        {/* ===== ВИД СПЕРЕДИ ===== */}
        <g transform="translate(96, 40)">
          <text x="121" y="0" textAnchor="middle" fill="#9A96A0" fontSize="12">Вид спереди</text>
          {/* Корпус: прямые боковины, угол со скруглением, мягкая спинка */}
          <path d="M 32 212 L 34 78 C 34 50, 44 32, 70 27 C 96 22, 146 22, 172 27 C 198 32, 208 50, 208 78 L 210 212 C 210 218, 206 221, 200 221 L 42 221 C 36 221, 32 218, 32 212 Z" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" />
          {/* Внутренний контур подлокотников и спинки */}
          <path d="M 54 146 L 56 86 C 56 66, 70 52, 92 50 C 108 48, 134 48, 150 50 C 172 52, 186 66, 186 86 L 188 146" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4" />
          {/* Пышная подушка сиденья */}
          <rect x="46" y="140" width="150" height="58" rx="24" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.6" />
          {/* Цоколь */}
          <line x1="44" y1="210" x2="198" y2="210" stroke="#4A4550" strokeWidth="1" />
          {/* Тонкие металлические ножки */}
          <path d="M 68 221 L 62 308 M 74 221 L 68 308" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M 168 221 L 174 308 M 174 221 L 180 308" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4" />
          <line x1="10" y1="310" x2="232" y2="310" stroke="#CFCCD2" strokeWidth="1" />
          {/* 530 */}
          <line x1="32" y1="226" x2="32" y2="344" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" /> <line x1="210" y1="226" x2="210" y2="344" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="36" y1="338" x2="206" y2="338" stroke="#8C8791" strokeWidth="1.2" markerStart="url(#bpA)" markerEnd="url(#bpB)" />
          <rect x="87" y="327" width="68" height="22" rx="11" fill="#FFFFFF" stroke="#DEDBE1" strokeWidth="1" />
          <text x="121" y="342" textAnchor="middle" fill="#4A4550" fontSize="12" fontWeight="500">530 мм</text>
          {/* 840 */}
          <line x1="-24" y1="25" x2="120" y2="25" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" /> <line x1="-24" y1="310" x2="10" y2="310" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="-16" y1="29" x2="-16" y2="306" stroke="#8C8791" strokeWidth="1.2" markerStart="url(#bpA)" markerEnd="url(#bpB)" />
          <rect x="-50" y="157" width="68" height="22" rx="11" fill="#FFFFFF" stroke="#DEDBE1" strokeWidth="1" />
          <text x="-16" y="172" textAnchor="middle" fill="#4A4550" fontSize="12" fontWeight="500">840 мм</text>
          {/* 480 */}
          <line x1="196" y1="144" x2="262" y2="144" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="254" y1="148" x2="254" y2="306" stroke="#8C8791" strokeWidth="1.2" markerStart="url(#bpA)" markerEnd="url(#bpB)" />
          <rect x="220" y="217" width="68" height="22" rx="11" fill="#FFFFFF" stroke="#DEDBE1" strokeWidth="1" />
          <text x="254" y="232" textAnchor="middle" fill="#4A4550" fontSize="12" fontWeight="500">480 мм</text>
        </g>

        {/* ===== ВИД СБОКУ ===== */}
        <g transform="translate(470, 40)">
          <text x="134" y="0" textAnchor="middle" fill="#9A96A0" fontSize="12">Вид сбоку</text>
          {/* Профиль: наклонная спинка → подлокотник со скруглённым краем */}
          <path d="M 36 212 L 40 46 C 40 30, 50 23, 66 24 C 84 25, 98 40, 112 70 C 122 90, 138 98, 166 100 C 182 101, 188 112, 186 126 L 184 142" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" />
          {/* Подушка с выступающим скруглённым фронтом */}
          <path d="M 110 142 L 214 142 C 232 142, 238 156, 238 172 C 238 190, 230 202, 212 202 L 40 202" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.6" />
          {/* Основание */}
          <path d="M 36 212 C 36 218, 40 221, 46 221 L 220 221 C 226 221, 228 216, 226 208" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" />
          {/* Ножки: задняя и передняя */}
          <path d="M 58 221 L 50 308 M 64 221 L 56 308" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M 200 221 L 208 308 M 206 221 L 214 308" stroke="#4A4550" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4" />
          <line x1="16" y1="310" x2="256" y2="310" stroke="#CFCCD2" strokeWidth="1" />
          {/* 590 */}
          <line x1="36" y1="226" x2="36" y2="344" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" /> <line x1="238" y1="180" x2="238" y2="344" stroke="#CFCCD2" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="338" x2="234" y2="338" stroke="#8C8791" strokeWidth="1.2" markerStart="url(#bpA)" markerEnd="url(#bpB)" />
          <rect x="103" y="327" width="68" height="22" rx="11" fill="#FFFFFF" stroke="#DEDBE1" strokeWidth="1" />
          <text x="137" y="342" textAnchor="middle" fill="#4A4550" fontSize="12" fontWeight="500">590 мм</text>
        </g>

        <text x="380" y="428" textAnchor="middle" fill="#9A96A0" fontSize="12">Габаритная схема в мм. Полный чертёж с узлами — в техпаспорте PDF</text>
      </svg>
    </div>
  );
}
