import React from 'react';
import { HERO_CATEGORIES, MANAGER_PROFILE, SOCIAL_LINKS } from '../data/dizioData';

export default function Footer({ onNavigate, onOpenManager }) {
  return (
    <footer className="dizio-container mt-14 hairline-t px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Бренд */}
        <div className="flex flex-col justify-between">
          <div>
            <button type="button" onClick={() => onNavigate({ page: 'home' })}>
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[22px] w-auto" />
            </button>
            <div className="mt-3 text-[13.5px] text-[#69576F]">Мебель, которая держит слово</div>
            <p className="mt-2 text-[12px] text-[#9C90A2] leading-[1.45]">
              Производство мягкой мебели и столов для ресторанов, кафе и отелей. Доставка по России и СНГ.
            </p>
          </div>
          <div className="mt-8 text-[11.5px] text-[#9C90A2]">© 2026 Dizio</div>
        </div>

        {/* 5 разделов каталога */}
        <div>
          <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">КАТАЛОГ</div>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#3F2B46]">
            {HERO_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'catalog', category: cat.id })}
                  className="hover:text-[#6B3CF5] transition text-left"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Разделы Спринта 1 */}
        <div>
          <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">РАЗДЕЛЫ</div>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#3F2B46]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'projects' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Реализованные проекты
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'designers' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Дизайнерам и комплектаторам
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-custom' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Мебель по вашему проекту
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', hash: 'section-fabrics' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Ткани и массив бука
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'cart' })}
                className="hover:text-[#6B3CF5] transition"
              >
                Корзина
              </button>
            </li>
          </ul>
        </div>

        {/* Контакты */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">КОНТАКТЫ</div>
            <div className="mt-4 space-y-2 text-[13.5px]">
              <div>
                <a
                  href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] tabular-nums"
                >
                  {MANAGER_PROFILE.phone}
                </a>
              </div>
              <div className="text-[#69576F]">{MANAGER_PROFILE.email}</div>
              <div className="text-[12px] text-[#9C90A2]">{MANAGER_PROFILE.hours}</div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12.5px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                  >
                    {soc.label} ↗
                  </a>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenManager({
                      title: 'Связаться с менеджером',
                    })
                  }
                  className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  Заказать звонок
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-[11.5px] text-[#9C90A2]">
            Работаем по счёту с НДС 20% и ЭДО
          </div>
        </div>
      </div>
    </footer>
  );
}
