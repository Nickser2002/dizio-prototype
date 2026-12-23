import React from 'react';

// Чистый векторный схематичный чертёж «Полукресло Лилия» (КРЕ-001)
// Точные габариты из dizio_v4.xlsx и Figma 1752:877: 530 × 590 × 840 мм, высота сиденья 480 мм
export default function LiliaBlueprintSvg() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 select-none">
      <svg
        viewBox="0 0 760 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[42rem] h-auto"
        role="img"
        aria-label="Схематичный чертёж Полукресла Лилия: ширина 530 мм, глубина 590 мм, высота 840 мм, высота сиденья 480 мм"
      >
        <defs>
          <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#EAE4F2" strokeWidth="0.7" />
          </pattern>
          <marker id="arrowStart" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
            <path d="M6,1 L1,3.5 L6,6" fill="none" stroke="#6B3CF5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
          <marker id="arrowEnd" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M1,1 L6,3.5 L1,6" fill="none" stroke="#6B3CF5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Тонкая миллиметровая сетка */}
        <rect x="16" y="16" width="728" height="428" rx="16" fill="url(#bpGrid)" opacity="0.65" />

        {/* ===== ВИД СПЕРЕДИ (ЛЕВАЯ ЧАСТЬ) ===== */}
        <g transform="translate(88, 66)">
          {/* Спинка и обхватывающие подлокотники */}
          <path
            d="M 38 26 C 38 10, 198 10, 198 26 L 204 166 C 204 182, 194 190, 180 190 L 56 190 C 42 190, 32 182, 32 166 Z"
            fill="#FFFFFF"
            stroke="#3F2B46"
            strokeWidth="2.2"
          />
          {/* Внутренняя линия подлокотников */}
          <path
            d="M 56 32 C 56 22, 180 22, 180 32 L 178 134 C 178 144, 170 150, 158 150 L 78 150 C 66 150, 58 144, 58 134 Z"
            fill="#FAF9FC"
            stroke="#3F2B46"
            strokeWidth="1.6"
          />
          {/* Подушка сиденья */}
          <rect
            x="48"
            y="148"
            width="140"
            height="44"
            rx="14"
            fill="#FFFFFF"
            stroke="#3F2B46"
            strokeWidth="2"
          />
          {/* Декоративный кант по краю сиденья */}
          <line x1="60" y1="166" x2="176" y2="166" stroke="#9C90A2" strokeWidth="1.1" strokeDasharray="4 4" />
          {/* Нижняя царга */}
          <rect x="44" y="190" width="148" height="16" rx="5" fill="#F6F4F9" stroke="#3F2B46" strokeWidth="1.8" />
          {/* Металлические опоры (RAL 9005) */}
          <line x1="66" y1="206" x2="54" y2="306" stroke="#3F2B46" strokeWidth="4" strokeLinecap="round" />
          <line x1="170" y1="206" x2="182" y2="306" stroke="#3F2B46" strokeWidth="4" strokeLinecap="round" />
          {/* Подпятники */}
          <line x1="48" y1="308" x2="60" y2="308" stroke="#3F2B46" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="176" y1="308" x2="188" y2="308" stroke="#3F2B46" strokeWidth="2.5" strokeLinecap="round" />
          {/* Линия пола */}
          <line x1="18" y1="310" x2="218" y2="310" stroke="#C5B9CE" strokeWidth="1.2" />

          {/* Размер: Ширина 530 мм (снизу) */}
          <line x1="32" y1="194" x2="32" y2="342" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="204" y1="194" x2="204" y2="342" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line
            x1="36"
            y1="336"
            x2="200"
            y2="336"
            stroke="#6B3CF5"
            strokeWidth="1.4"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <rect x="82" y="324" width="72" height="22" rx="11" fill="#FFFFFF" stroke="#E5DCFA" strokeWidth="1" />
          <text x="118" y="339" textAnchor="middle" fill="#3F2B46" fontSize="12" fontWeight="600">
            530 мм
          </text>

          {/* Размер: Общая высота 840 мм (слева) */}
          <line x1="-22" y1="16" x2="38" y2="16" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="-22" y1="310" x2="18" y2="310" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line
            x1="-14"
            y1="20"
            x2="-14"
            y2="306"
            stroke="#6B3CF5"
            strokeWidth="1.4"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <rect x="-50" y="150" width="72" height="22" rx="11" fill="#FFFFFF" stroke="#E5DCFA" strokeWidth="1" />
          <text x="-14" y="165" textAnchor="middle" fill="#3F2B46" fontSize="12" fontWeight="600">
            840 мм
          </text>

          {/* Подпись вида */}
          <text x="118" y="366" textAnchor="middle" fill="#9C90A2" fontSize="12" fontWeight="500">
            Вид спереди · Ширина 530 мм
          </text>
        </g>

        {/* ===== ВИД СБОКУ (ПРАВАЯ ЧАСТЬ) ===== */}
        <g transform="translate(430, 66)">
          {/* Профиль спинки и подлокотника */}
          <path
            d="M 40 20 C 56 14, 78 20, 84 40 L 98 118 C 118 116, 178 116, 198 124 C 212 130, 214 146, 212 174 C 210 194, 198 206, 176 206 L 54 206 C 36 206, 28 192, 28 168 L 30 42 C 30 28, 34 22, 40 20 Z"
            fill="#FFFFFF"
            stroke="#3F2B46"
            strokeWidth="2.2"
          />
          {/* Подушка сиденья в профиль */}
          <path
            d="M 86 148 L 192 148 C 204 148, 210 156, 210 168 L 210 184 C 210 194, 202 200, 190 200 L 74 200"
            fill="#FAF9FC"
            stroke="#3F2B46"
            strokeWidth="1.8"
          />
          {/* Пунктирная линия высоты сиденья */}
          <line x1="88" y1="148" x2="254" y2="148" stroke="#6B3CF5" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
          {/* Металлические опоры сбоку */}
          <line x1="58" y1="206" x2="44" y2="306" stroke="#3F2B46" strokeWidth="4" strokeLinecap="round" />
          <line x1="184" y1="206" x2="196" y2="306" stroke="#3F2B46" strokeWidth="4" strokeLinecap="round" />
          {/* Подпятники */}
          <line x1="38" y1="308" x2="50" y2="308" stroke="#3F2B46" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="190" y1="308" x2="202" y2="308" stroke="#3F2B46" strokeWidth="2.5" strokeLinecap="round" />
          {/* Линия пола */}
          <line x1="16" y1="310" x2="258" y2="310" stroke="#C5B9CE" strokeWidth="1.2" />

          {/* Размер: Глубина 590 мм (снизу) */}
          <line x1="28" y1="188" x2="28" y2="342" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="212" y1="180" x2="212" y2="342" stroke="#C5B9CE" strokeWidth="1" strokeDasharray="3 3" />
          <line
            x1="32"
            y1="336"
            x2="208"
            y2="336"
            stroke="#6B3CF5"
            strokeWidth="1.4"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <rect x="84" y="324" width="72" height="22" rx="11" fill="#FFFFFF" stroke="#E5DCFA" strokeWidth="1" />
          <text x="120" y="339" textAnchor="middle" fill="#3F2B46" fontSize="12" fontWeight="600">
            590 мм
          </text>

          {/* Размер: Высота сиденья 480 мм (справа) */}
          <line
            x1="246"
            y1="152"
            x2="246"
            y2="306"
            stroke="#6B3CF5"
            strokeWidth="1.4"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <rect x="210" y="218" width="72" height="22" rx="11" fill="#FFFFFF" stroke="#E5DCFA" strokeWidth="1" />
          <text x="246" y="233" textAnchor="middle" fill="#3F2B46" fontSize="12" fontWeight="600">
            480 мм
          </text>
          <text x="246" y="138" textAnchor="middle" fill="#9C90A2" fontSize="11">
            Сиденье
          </text>

          {/* Подпись вида */}
          <text x="120" y="366" textAnchor="middle" fill="#9C90A2" fontSize="12" fontWeight="500">
            Вид сбоку · Глубина 590 мм
          </text>
        </g>

        {/* Верхняя техническая плашка */}
        <text x="36" y="42" fill="#9C90A2" fontSize="11.5" fontWeight="500">
          КРЕ-001 · Полукресло Лилия · Габариты 530 × 590 × 840 мм · Посадка 480 мм
        </text>
      </svg>
    </div>
  );
}
