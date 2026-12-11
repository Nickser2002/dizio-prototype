import React from 'react';
import { HERO_CATEGORIES, MANAGER_PROFILE, SOCIAL_LINKS } from '../data/dizioData';

export default function Footer({ onNavigate }) {
  return (
    <footer id="section-footer" className="dizio-container mt-[7.5rem] px-[0.625rem] pb-10">
      <div className="h-[1px] w-full bg-[#3F2B46]/[0.09] mb-11" />
      <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.1fr] gap-10">
        {/* Бренд */}
        <div className="flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex items-center"
            >
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[1.4375rem] w-auto" />
            </button>
            <div className="mt-3.5 text-[0.875rem] font-medium text-[#3F2B46]">
              Мебель, которая держит слово
            </div>
            <p className="mt-3 text-[0.875rem] leading-[1.5] text-[#69576F] max-w-[18.5rem]">
              Производство мягкой мебели и столов для ресторанов, кафе и отелей. Доставка по России и СНГ.
            </p>
          </div>
          <div className="mt-10 space-y-1.5 text-[0.8125rem] text-[#9C90A2]">
            <div>© 2026 Dizio</div>
            <div>
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="hover:text-[#3F2B46] underline underline-offset-4 decoration-[#3F2B46]/25 transition"
              >
                Политика обработки персональных данных
              </a>
            </div>
          </div>
        </div>

        {/* Каталог */}
        <div>
          <div className="text-[0.8125rem] font-medium tracking-[0.04em] text-[#9C90A2]">КАТАЛОГ</div>
          <ul className="mt-4 space-y-2.5 text-[0.875rem] text-[#3F2B46]">
            {HERO_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'catalog', category: cat.id })}
                  className="hover:text-[#6B3CF5] transition text-left"
                >
                  {cat.flatLabel || cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Разделы Спринта 1 */}
        <div>
          <div className="text-[0.8125rem] font-medium tracking-[0.04em] text-[#9C90A2]">РАЗДЕЛЫ</div>
          <ul className="mt-4 space-y-2.5 text-[0.875rem] text-[#3F2B46]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'projects' })}
                className="hover:text-[#6B3CF5] transition text-left"
              >
                Реализованные проекты
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-designers' })}
                className="hover:text-[#6B3CF5] transition text-left"
              >
                Дизайнерам интерьера
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-custom' })}
                className="hover:text-[#6B3CF5] transition text-left"
              >
                Мебель по вашему проекту
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-sets' })}
                className="hover:text-[#6B3CF5] transition text-left"
              >
                Готовые подборки
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'cart' })}
                className="hover:text-[#6B3CF5] transition text-left"
              >
                Корзина
              </button>
            </li>
          </ul>
        </div>

        {/* Контакты */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-[0.8125rem] font-medium tracking-[0.04em] text-[#9C90A2]">КОНТАКТЫ</div>
            <div className="mt-4 space-y-2.5 text-[0.875rem]">
              <div>
                <a
                  href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="text-[1rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] tabular-nums transition"
                >
                  {MANAGER_PROFILE.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${MANAGER_PROFILE.email}`}
                  className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] underline underline-offset-4 decoration-[#3F2B46]/25 transition"
                >
                  {MANAGER_PROFILE.email}
                </a>
              </div>
              <div className="text-[#9C90A2]">{MANAGER_PROFILE.workLine}</div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                  >
                    {soc.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 text-[0.8125rem] text-[#9C90A2]">
            Работаем по счёту с НДС 20% и ЭДО
          </div>
        </div>
      </div>
    </footer>
  );
}
