import React, { useMemo } from 'react';
import { PROJECTS, PRODUCTS, formatRub } from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

export default function ProjectDetailPage({
  projectId = 'terrace',
  onNavigate,
  onAddToCart,
  onOpenManager,
}) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];

  const kitRows = useMemo(() => {
    return (project.kit || [])
      .map((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId);
        if (!prod) return null;
        const unitPrice = prod.prices[entry.fabricCat] || prod.prices[2];
        return {
          ...entry,
          prod,
          unitPrice,
          lineTotal: unitPrice * entry.qty,
        };
      })
      .filter(Boolean);
  }, [project]);

  const totalKitUnits = kitRows.reduce((acc, r) => acc + r.qty, 0);
  const totalKitSum = kitRows.reduce((acc, r) => acc + r.lineTotal, 0);

  const handleAddWholeKit = (goToCart = false) => {
    if (!onAddToCart) return;
    onAddToCart(project.kit);
    if (goToCart) onNavigate({ page: 'cart' });
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Хлебные крошки */}
      <div className="px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#9C90A2]">
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46]"
          >
            Главная
          </button>{' '}
          /{' '}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className="hover:text-[#3F2B46]"
          >
            Проекты
          </button>{' '}
          / <span className="text-[#3F2B46]">{project.title}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'project', projectId: nextProject.id })}
          className="text-[12.5px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
        >
          Следующий проект: {nextProject.shortTitle} →
        </button>
      </div>

      {/* Главное фото и паспорт проекта */}
      <div className="mt-5 px-[10px] grid grid-cols-1 lg:grid-cols-[800px_1fr] gap-[12px]">
        <div className="relative h-[420px] sm:h-[510px] rounded-[24px] overflow-hidden bg-[#F6F4F9]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2">
            <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-[11.5px] font-medium text-[#3F2B46]">
              {project.badge} · {project.city}
            </span>
            <span className="rounded-full bg-[#150A19]/75 px-3.5 py-1.5 text-[11.5px] font-medium text-white tabular-nums">
              {project.seats}
            </span>
          </div>
        </div>

        <div className="rounded-[24px] bg-[#F6F4F9] p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="text-[11.5px] font-medium text-[#6B3CF5]">
              Проект {project.num} · {project.city}
            </div>
            <h1 className="mt-2 text-[30px] sm:text-[34px] font-medium leading-[1.15] text-[#3F2B46]">
              {project.title}
            </h1>
            <p className="mt-2.5 text-[13.5px] leading-[1.48] text-[#69576F]">
              {project.summary}
            </p>
          </div>

          <div className="my-5 text-[12.5px]">
            {[
              ['Площадь и посадка', project.area],
              ['Объём поставки', project.volume],
              ['Срок изготовления', project.leadTime],
              ['Обивка', project.fabrics],
              ['Дизайнер интерьера', project.designer],
            ].map(([k, v]) => (
              <div key={k} className="hairline-t py-2.5 flex justify-between gap-4">
                <span className="text-[#9C90A2] shrink-0">{k}</span>
                <span className="font-medium text-[#3F2B46] text-right">{v}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleAddWholeKit(true)}
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 px-5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center justify-center gap-2 tabular-nums"
            >
              <Solar.Cart className="w-4 h-4" />
              <span>
                Добавить весь комплект зала ({totalKitUnits}&nbsp;шт. · {formatRub(totalKitSum)})
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: `Рассчитать похожий зал (${project.seats})`,
                  subtitle: 'Оставьте телефон — посчитаем комплект под вашу площадь.',
                })
              }
              className="w-full rounded-full bg-white py-3 px-5 text-[13px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
            >
              Рассчитать похожий зал под мою площадь
            </button>
          </div>
        </div>
      </div>

      {/* Задача и решение (коротко, по делу) */}
      <div className="mt-6 px-[10px] grid grid-cols-1 md:grid-cols-2 gap-[12px]">
        <div className="rounded-[24px] bg-white p-7">
          <div className="text-[11.5px] font-medium text-[#9C90A2]">Задача проекта</div>
          <p className="mt-2.5 text-[15px] leading-[1.52] text-[#3F2B46]">{project.taskText}</p>
        </div>
        <div className="rounded-[24px] bg-white p-7">
          <div className="text-[11.5px] font-medium text-[#6B3CF5]">Что сделали</div>
          <p className="mt-2.5 text-[15px] leading-[1.52] text-[#3F2B46]">{project.resultText}</p>
        </div>
      </div>

      {/* Дополнительные кадры зала */}
      {project.gallery?.length > 0 && (
        <div className="mt-6 px-[10px] grid grid-cols-1 md:grid-cols-3 gap-[12px]">
          {project.gallery.map((img, i) => (
            <div
              key={img + i}
              className="h-[240px] rounded-[22px] overflow-hidden bg-[#F6F4F9]"
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Мебель, которая стоит в этом зале */}
      <section className="mt-12 px-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <h2 className="text-[24px] sm:text-[28px] font-medium text-[#3F2B46]">
                Мебель в этом проекте
              </h2>
              <p className="mt-1 text-[13.5px] text-[#69576F]">
                Можно добавить в корзину как отдельные модели, так и весь зал целиком.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleAddWholeKit(false)}
              className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2 tabular-nums"
            >
              <Solar.Cart className="w-4 h-4" />
              <span>Добавить все {totalKitUnits}&nbsp;шт. в корзину</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px]">
            {kitRows.map((row) => (
              <div
                key={row.prod.id}
                className="rounded-[20px] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'product', productId: row.prod.id })}
                    className="h-[190px] w-full rounded-[16px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={row.prod.image}
                      alt={row.prod.name}
                      className={
                        row.prod.mode === 'FILL'
                          ? 'w-full h-full object-cover'
                          : 'w-[146px] h-[146px] object-contain'
                      }
                    />
                  </button>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'product', productId: row.prod.id })}
                      className="text-[16px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] text-left"
                    >
                      {row.prod.name}
                    </button>
                    <span className="text-[14px] font-medium text-[#6B3CF5] tabular-nums">
                      {row.qty}&nbsp;шт. в зале
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[#69576F]">
                    <span
                      className="w-3.5 h-3.5 rounded-full ring-1 ring-black/10 shrink-0"
                      style={{ backgroundColor: row.swatchHex }}
                    />
                    <span>{row.swatchName}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 hairline-t flex items-center justify-between gap-2">
                  <span className="text-[14px] font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(row.unitPrice)} / шт.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        productId: row.prod.id,
                        fabricCat: row.fabricCat,
                        swatchName: row.swatchName,
                        swatchHex: row.swatchHex,
                        qty: row.qty,
                      })
                    }
                    className="rounded-full bg-[#F6F4F9] px-3.5 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition"
                  >
                    + В корзину ({row.qty}&nbsp;шт.)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
