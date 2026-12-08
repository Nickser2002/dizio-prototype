import React from 'react';
import { PROJECTS, PRODUCTS, formatPrice } from '../data/dizioData';
import Footer from '../components/Footer';

export default function ProjectDetailPage({ projectId = 'terrace', onNavigate, onOpenQuiz }) {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  return (
    <div className="dizio-container pt-6 pb-8 animate-fade-up">
      {/* Breadcrumbs */}
      <div className="px-6 text-[11px] text-[#9C90A2]">
        <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-[#3F2B46]">
          Главная
        </button>{' '}
        /{' '}
        <button type="button" onClick={() => onNavigate({ page: 'projects' })} className="hover:text-[#3F2B46]">
          Проекты
        </button>{' '}
        / <span className="text-[#3F2B46]">{project.title} · {project.city}</span>
      </div>

      {/* Hero Photo + Flexible Passport Card */}
      <div className="mt-5 px-[10px] grid grid-cols-[880px_1fr] gap-[10px]">
        <div className="h-[500px] rounded-[24px] overflow-hidden bg-[#F6F4F9]">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="h-[500px] rounded-[24px] bg-[#F6F4F9] p-8 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              {project.badge.toUpperCase()} · {project.city.toUpperCase()}
            </div>
            <h1 className="mt-2 text-[34px] font-medium text-[#3F2B46]">{project.title}</h1>
            <p className="mt-3 text-[13px] leading-[1.45] text-[#69576F]">{project.summary}</p>
          </div>

          <div className="text-[12px]">
            {[
              ['Площадь и посадка', project.area],
              ['Объём партии', project.volume],
              ['Срок отгрузки', project.leadTime],
              ['Обивки', project.fabrics],
              ['Автор интерьера', project.designer],
            ].map(([k, v]) => (
              <div key={k} className="hairline-t py-2.5 flex justify-between gap-4">
                <span className="text-[#9C90A2] shrink-0">{k}</span>
                <span className="font-medium text-[#3F2B46] text-right">{v}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenQuiz({
                task: 'Рассчитать КП по файлу',
                contextNote: `Похожий проект на «${project.title} · ${project.city}»`,
              })
            }
            className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
          >
            Рассчитать похожий проект за 2 часа →
          </button>
        </div>
      </div>

      {/* 3 Secondary Venue Photos */}
      <div className="mt-[10px] px-[10px] grid grid-cols-3 gap-[10px]">
        {project.gallery.map((src, i) => (
          <div key={i} className="h-[180px] rounded-[20px] overflow-hidden bg-[#F6F4F9]">
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Clickable "Dizio Furniture in This Venue" */}
      <div className="mt-14 hairline-t pt-10 px-[10px]">
        <div className="flex items-center justify-between px-4">
          <span className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
            МЕБЕЛЬ DIZIO В ЭТОМ ЗАЛЕ
          </span>
          <span className="text-[12px] text-[#9C90A2]">
            Нажмите на модель, чтобы открыть 3D, размеры и цены по 3 категориям ткани
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-[10px]">
          {project.products.map(({ id, qty }) => {
            const prod = PRODUCTS.find((p) => p.id === id);
            if (!prod) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate({ page: 'product', productId: prod.id })}
                className="group relative rounded-[24px] bg-[#F6F4F9] p-6 h-[300px] flex flex-col justify-between text-left hover:bg-[#EFEBF5] transition"
              >
                <span className="self-start rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-[#3F2B46]">
                  {qty}
                </span>
                <div className="flex-1 flex items-center justify-center">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-[180px] h-[180px] object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px] font-medium text-[#3F2B46]">{prod.name}</span>
                    <span className="text-[14px] font-medium text-[#3F2B46]">
                      {formatPrice(prod.prices[1])}
                    </span>
                  </div>
                  <div className="mt-1 text-[12px] font-medium text-[#6B3CF5] underline underline-offset-4">
                    Открыть карточку и 3D →
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Footer onNavigate={onNavigate} onOpenQuiz={onOpenQuiz} />
    </div>
  );
}
