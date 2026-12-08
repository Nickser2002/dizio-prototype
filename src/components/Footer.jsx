import React from 'react';

export default function Footer({ onNavigate, onOpenQuiz }) {
  return (
    <footer className="dizio-container mt-14 hairline-t px-6 py-12">
      <div className="grid grid-cols-4 gap-10">
        {/* Col 1 */}
        <div className="flex flex-col justify-between">
          <div>
            <button type="button" onClick={() => onNavigate({ page: 'home' })}>
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[22px] w-auto" />
            </button>
            <div className="mt-3 text-[13px] text-[#69576F]">Мебель, которая держит слово</div>
          </div>
          <div className="mt-10 text-[11px] text-[#9C90A2]">
            © 2026 Dizio · Контрактная мебель для HoReCa
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">КАТАЛОГ</div>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#3F2B46]">
            {['Кресла', 'Стулья', 'Диваны', 'Столы'].map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'catalog', category: cat })}
                  className="hover:text-[#6B3CF5] transition"
                >
                  {cat}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-custom' })}
                className="hover:text-[#6B3CF5] transition"
              >
                По эскизам
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
            ДИЗАЙНЕРАМ И ПРОЕКТАМ
          </div>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#3F2B46]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-3d' })}
                className="hover:text-[#6B3CF5] transition"
              >
                3D-модели и чертежи
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-fabrics' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Ткани и сэмпл-бокс
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'projects' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Выполненные проекты
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-podcast' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Подкаст «Дизайн и общение»
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4 */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">ПРОЕКТНЫЙ ОТДЕЛ</div>
            <div className="mt-4 space-y-2 text-[13px]">
              <div>
                <button
                  type="button"
                  onClick={() => onOpenQuiz({})}
                  className="font-medium text-[#6B3CF5] hover:underline"
                >
                  Telegram · ответ за 15 мин ↗
                </button>
              </div>
              <div className="text-[#3F2B46]">project@dizio.ru</div>
              <div className="text-[12px] text-[#9C90A2] pt-1">
                Работаем с НДС · доставка по РФ и СНГ
              </div>
            </div>
          </div>
          <div className="mt-8 text-[11px] text-[#9C90A2]">Политика конфиденциальности</div>
        </div>
      </div>
    </footer>
  );
}
