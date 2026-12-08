import React, { useState, useMemo } from 'react';
import { PRODUCTS, formatPrice } from '../data/dizioData';
import Footer from '../components/Footer';

const CAT_TABS = [
  { id: 'Все', count: 73 },
  { id: 'Кресла', count: 24 },
  { id: 'Стулья', count: 19 },
  { id: 'Диваны', count: 18 },
  { id: 'Столы', count: 12 },
];

export default function CatalogPage({ initialCategory = 'Все', onNavigate, onOpenQuiz }) {
  const [category, setCategory] = useState(initialCategory || 'Все');
  const [only3d, setOnly3d] = useState(false);
  const [fabricCat, setFabricCat] = useState(1); // 1 | 2 | 3
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'price-asc' | 'price-desc'

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'Все') items = items.filter((p) => p.category === category);
    if (only3d) items = items.filter((p) => p.has3d);
    if (sortBy === 'price-asc') items.sort((a, b) => a.prices[fabricCat] - b.prices[fabricCat]);
    if (sortBy === 'price-desc') items.sort((a, b) => b.prices[fabricCat] - a.prices[fabricCat]);
    return items;
  }, [category, only3d, fabricCat, sortBy]);

  const row1 = filtered.slice(0, 4);
  const row2Right = filtered.slice(4, 6);
  const row3 = filtered.slice(6);

  const renderCard = (item) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onNavigate({ page: 'product', productId: item.id })}
      className="group text-left flex flex-col"
    >
      <div className="relative h-[318px] w-full rounded-[24px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center">
        {item.has3d && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-[#3F2B46]">
            3D
          </span>
        )}
        <img
          src={item.image}
          alt={item.name}
          className={
            item.mode === 'FILL'
              ? 'w-full h-full object-cover transition-transform duration-350 group-hover:scale-[1.04]'
              : 'w-[228px] h-[228px] object-contain transition-transform duration-350 group-hover:scale-[1.05]'
          }
        />
        {/* Hover pill action */}
        <div className="absolute left-3.5 right-3.5 bottom-3.5 rounded-full bg-[#3F2B46]/92 py-2.5 text-center text-[11px] font-medium text-white opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
          Открыть карточку и 3D →
        </div>
      </div>

      <div className="mt-3.5 px-1.5 flex items-baseline justify-between">
        <span className="text-[14px] font-medium text-[#3F2B46]">{item.name}</span>
        <span className="text-[14px] font-medium text-[#3F2B46]">
          {formatPrice(item.prices[fabricCat])}
        </span>
      </div>
      <div className="mt-1 px-1.5 flex items-center justify-between">
        <span className="text-[11px] text-[#9C90A2]">{item.dims}</span>
        <div className="flex items-center gap-1">
          {item.swatches.map((hex) => (
            <span
              key={hex}
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    </button>
  );

  return (
    <div className="dizio-container pt-6 pb-8 animate-fade-up">
      {/* Breadcrumbs & Title */}
      <div className="px-6">
        <div className="text-[11px] text-[#9C90A2]">
          <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-[#3F2B46]">
            Главная
          </button>{' '}
          / Каталог
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div className="flex items-baseline gap-3">
            <h1 className="text-[38px] font-medium text-[#3F2B46]">Каталог</h1>
            <span className="text-[18px] text-[#9C90A2]">73</span>
          </div>
          <p className="max-w-[476px] text-right text-[13px] leading-[1.45] text-[#69576F]">
            Серийные модели в 3 категориях контрактных тканей. Меняем габариты с шагом 100 мм и изготавливаем в вашей ткани.
          </p>
        </div>

        {/* Clean Top Filter Bar */}
        <div className="mt-8 pb-4 hairline-b flex items-center justify-between">
          <div className="flex items-center gap-6 text-[13px]">
            {CAT_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCategory(t.id)}
                className={`pb-1.5 transition ${
                  category === t.id
                    ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {t.id} {t.count}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Fabric category cycle button */}
            <button
              type="button"
              onClick={() => setFabricCat((prev) => (prev === 3 ? 1 : prev + 1))}
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition"
            >
              Ткань: {fabricCat} категория ▾
            </button>

            {/* 3D Toggle */}
            <button
              type="button"
              onClick={() => setOnly3d(!only3d)}
              className={`rounded-full px-4 py-2 text-[11px] font-medium transition ${
                only3d ? 'bg-[#3F2B46] text-white' : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EFEBF5]'
              }`}
            >
              ● Есть 3D-модель
            </button>

            {/* Sort */}
            <button
              type="button"
              onClick={() =>
                setSortBy((s) => (s === 'popular' ? 'price-asc' : s === 'price-asc' ? 'price-desc' : 'popular'))
              }
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition"
            >
              {sortBy === 'popular'
                ? 'По популярности ▾'
                : sortBy === 'price-asc'
                ? 'Сначала доступнее ↑'
                : 'Сначала дороже ↓'}
            </button>
          </div>
        </div>
      </div>

      {/* Swiss 4-Col Grid with Editorial 2-Col Banner in Row 2 */}
      <div className="mt-6 px-[10px] space-y-10">
        {row1.length > 0 && (
          <div className="grid grid-cols-4 gap-[10px]">{row1.map(renderCard)}</div>
        )}

        {category === 'Все' && (
          <div className="grid grid-cols-4 gap-[10px]">
            {/* 2-Col Editorial Banner */}
            <button
              type="button"
              onClick={() => onOpenQuiz({ task: 'Изготовить по эскизу' })}
              className="group relative col-span-2 h-[318px] rounded-[24px] overflow-hidden text-left"
            >
              <img
                src="./images/interior-evening-lounge.jpg"
                alt="Производство по вашим рендерам"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/80 via-[#150A19]/20 to-transparent" />
              <div className="absolute left-7 bottom-7">
                <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]">
                  ПО ВАШИМ РЕНДЕРАМ
                </div>
                <div className="mt-1 text-[22px] font-medium text-white">
                  Нужен другой силуэт или размер?
                </div>
                <div className="mt-2 text-[12px] font-medium text-white/90 group-hover:underline">
                  Изготовим под ваш проект от 20 рабочих дней →
                </div>
              </div>
            </button>
            {row2Right.map(renderCard)}
          </div>
        )}

        {row3.length > 0 && (
          <div className="grid grid-cols-4 gap-[10px]">{row3.map(renderCard)}</div>
        )}
      </div>

      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => onOpenQuiz({ task: 'Подобрать мебель в бюджет' })}
          className="rounded-full bg-[#F6F4F9] px-7 py-3.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition"
        >
          Показать ещё 12 из 73 моделей
        </button>
      </div>

      <Footer onNavigate={onNavigate} onOpenQuiz={onOpenQuiz} />
    </div>
  );
}
