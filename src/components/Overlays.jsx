import React, { useState, useEffect } from 'react';
import QuizCard from './QuizCard';

export function Preloader({ onDone }) {
  const [pct, setPct] = useState(12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPct(64), 180);
    const t2 = setTimeout(() => setPct(100), 650);
    const t3 = setTimeout(() => setFading(true), 920);
    const t4 = setTimeout(() => onDone(), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#FAF9FC] flex flex-col items-center justify-center transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="w-[148px] h-auto" />
      <div className="mt-6 w-[148px] h-[1.5px] bg-[#3F2B46]/12 overflow-hidden">
        <div
          className="h-full bg-[#6B3CF5] transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-3 text-[11px] font-medium text-[#9C90A2]">{pct}%</div>
      <div className="absolute bottom-10 text-[12px] text-[#9C90A2]">Мебель, которая держит слово</div>
    </div>
  );
}

export function MenuOverlay({ onClose, onNavigate, onOpenQuiz }) {
  return (
    <div className="fixed inset-0 z-40 bg-[#FAF9FC] flex flex-col animate-fade-up">
      {/* Top Bar */}
      <div className="dizio-container h-[56px] px-6 flex items-center justify-between hairline-b">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            onClose();
          }}
        >
          <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[18px] w-auto" />
        </button>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuiz({});
            }}
            className="text-[12px] text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5]"
          >
            Рассчитать КП по файлу
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition text-xs flex items-center justify-center"
            aria-label="Закрыть меню"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="dizio-container flex-1 grid grid-cols-[1fr_560px]">
        {/* Left Navigation */}
        <div className="px-12 py-12 flex flex-col justify-between hairline-r">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">РАЗДЕЛЫ САЙТА</div>
            <nav className="mt-8 space-y-5">
              {[
                ['01', 'Каталог', '73', { page: 'catalog', category: 'Все' }],
                ['02', 'Проекты', '10', { page: 'projects' }],
                ['03', '3D-модели и примерка', '', { page: 'home', hash: 'section-3d' }],
                ['04', 'Производство по эскизам', '', { page: 'home', hash: 'section-custom' }],
                ['05', 'Ткани и сэмпл-бокс', '', { page: 'home', hash: 'section-fabrics' }],
                ['06', 'Подкаст «Дизайн и общение»', '', { page: 'home', hash: 'section-podcast' }],
              ].map(([num, label, cnt, dest], idx) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    onNavigate(dest);
                    onClose();
                  }}
                  className="group flex items-baseline gap-6 text-left hover:translate-x-1 transition-transform"
                >
                  <span className={`text-[12px] font-medium ${idx === 0 ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'}`}>
                    {num}
                  </span>
                  <span className="text-[34px] font-medium text-[#3F2B46]/80 group-hover:text-[#3F2B46] transition">
                    {label}
                  </span>
                  {cnt && <span className="text-[14px] text-[#9C90A2]">{cnt}</span>}
                </button>
              ))}
            </nav>
          </div>

          <div className="text-[12px] text-[#9C90A2]">Мебель, которая держит слово</div>
        </div>

        {/* Right Quick Categories + Dusk CTA */}
        <div className="px-12 py-12 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТЕГОРИИ МЕБЕЛИ
            </div>
            <div className="mt-6 space-y-3">
              {[
                ['Кресла', '24'],
                ['Стулья', '19'],
                ['Диваны', '18'],
                ['Столы', '12'],
              ].map(([cat, count]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'catalog', category: cat });
                    onClose();
                  }}
                  className="block text-[16px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                >
                  {cat} · {count}
                </button>
              ))}
            </div>

            <div className="mt-10 rounded-[24px] bg-[#3F2B46] p-8 text-white">
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]/75">
                ПРОЕКТНЫЙ ОТДЕЛ
              </div>
              <div className="mt-2.5 text-[22px] font-medium leading-[1.25]">
                Пришлите спецификацию —<br />
                вернёмся с расчётом за 2 часа
              </div>
              <div className="mt-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuiz({});
                  }}
                  className="rounded-full bg-[#6B3CF5] px-5 py-3 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition"
                >
                  Рассчитать проект →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuiz({});
                  }}
                  className="rounded-full bg-white/12 px-5 py-3 text-[12px] font-medium text-white hover:bg-white/20 transition"
                >
                  Написать в Telegram
                </button>
              </div>
              <div className="mt-6 text-[11px] text-[#D3CED6]/65">
                project@dizio.ru · Пн–Пт 9:00–19:00 МСК
              </div>
            </div>
          </div>

          <div className="text-[12px] text-[#9C90A2]">Работаем с НДС · доставка по РФ и СНГ</div>
        </div>
      </div>
    </div>
  );
}

export function SampleBoxModal({ initialFormat = 'Ресторан', onClose }) {
  const [fmt, setFmt] = useState(initialFormat || 'Ресторан');
  const [sent, setSent] = useState(false);

  return (
    <div
      className="fixed inset-0 z-40 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[560px] rounded-[24px] bg-[#FAF9FC] p-9 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition text-xs"
        >
          ✕
        </button>

        {sent ? (
          <div className="py-10 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#6B3CF5]/12 text-[#6B3CF5] flex items-center justify-center text-xl font-medium">
              ✓
            </div>
            <h3 className="mt-4 text-[22px] font-medium text-[#3F2B46]">Сэмпл-бокс забронирован</h3>
            <p className="mt-2 text-[13px] text-[#69576F]">
              Соберём палетки под формат «{fmt}» и передадим курьеру в течение 1–2 рабочих дней.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#3F2B46] px-6 py-2.5 text-[12px] font-medium text-white"
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              БЕСПЛАТНО В СТУДИЮ · 1–2 ДНЯ
            </div>
            <h3 className="mt-1.5 text-[24px] font-medium text-[#3F2B46]">Заказать сэмпл-бокс Dizio</h3>
            <p className="mt-1.5 text-[12px] text-[#69576F]">
              Привезём палетки 3 категорий тканей и выкрасы дерева/металла.
            </p>

            <div className="mt-4 flex items-center gap-2">
              {['Ресторан', 'Кафе', 'Отель', 'Офис'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFmt(f)}
                  className={`rounded-full px-4 py-1.5 text-[12px] transition ${
                    fmt === f ? 'bg-[#3F2B46] text-white font-medium' : 'bg-[#F6F4F9] text-[#3F2B46]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3.5">
              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">Ваше имя *</label>
                <input
                  required
                  type="text"
                  placeholder="Анна"
                  className="mt-1.5 w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Telegram или телефон *
                </label>
                <input
                  required
                  type="text"
                  placeholder="@anna_studio"
                  className="mt-1.5 w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Город и адрес доставки *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Москва, ул. Большая Никитская, 24"
                  className="mt-1.5 w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Отправить заявку на бесплатный бокс →
            </button>
            <div className="mt-3 text-center text-[11px] text-[#9C90A2]">
              Доставка курьером по РФ и СНГ за наш счёт
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function QuizModal({ payload, onClose }) {
  return (
    <div
      className="fixed inset-0 z-40 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px] animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-11 right-0 rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-medium text-[#3F2B46] hover:bg-white"
        >
          Закрыть ✕
        </button>
        <QuizCard
          initialTask={payload?.task || 'Рассчитать КП по файлу'}
          contextNote={payload?.contextNote || ''}
        />
      </div>
    </div>
  );
}

export function MediaModal({ media, onClose, onNavigate }) {
  if (!media) return null;
  const { type, item } = media;

  return (
    <div
      className="fixed inset-0 z-40 bg-[#150A19]/65 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] rounded-[24px] bg-[#FAF9FC] overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[340px] bg-[#150A19]">
          <img src={item.image} alt="" className="w-full h-full object-cover opacity-85" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/90 text-[#3F2B46] text-xs font-medium"
          >
            ✕
          </button>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/95 text-[#3F2B46] flex items-center justify-center text-xl shadow-xl">
              ▶
            </div>
          </div>
          <div className="absolute left-5 bottom-4 rounded-full bg-[#150A19]/75 px-3.5 py-1 text-[11px] text-white">
            {type === 'podcast' ? item.ep : `Видеоотзыв · ${item.dur}`}
          </div>
        </div>

        <div className="p-7">
          {type === 'podcast' ? (
            <>
              <div className="text-[11px] font-medium text-[#6B3CF5]">ПОДКАСТ «ДИЗАЙН И ОБЩЕНИЕ»</div>
              <h3 className="mt-1.5 text-[20px] font-medium text-[#3F2B46]">{item.title}</h3>
              <p className="mt-2 text-[13px] text-[#69576F] leading-[1.45]">{item.desc}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] text-[#9C90A2]">{item.guest}</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white"
                >
                  Открыть на YouTube ↗
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-[11px] font-medium text-[#6B3CF5]">{item.venue.toUpperCase()}</div>
              <h3 className="mt-1.5 text-[20px] font-medium text-[#3F2B46]">{item.quote}</h3>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] text-[#9C90A2]">{item.role}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ page: 'project', projectId: item.projectId });
                  }}
                  className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white"
                >
                  Открыть кейс этого зала →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
