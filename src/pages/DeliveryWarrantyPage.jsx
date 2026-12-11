import React, { useState } from 'react';
import { Clock, ShieldCheck, Truck, Calculator, FileCheck, ArrowRight } from '../components/SolarIcons';

const PACKAGING_LAYERS = [
  {
    num: '01',
    title: 'Дышащий чехол из спанбонда',
    desc: 'Защищает ворс велюра и букле от строительной пыли на объекте и отводит конденсат при перепаде температур в пути.',
  },
  {
    num: '02',
    title: 'Демпферы на опорах из массива бука',
    desc: 'Профили из вспененного полиэтилена закрывают ножки, подлокотники и торцы столешниц от точечных ударов.',
  },
  {
    num: '03',
    title: 'Двойной контур пузырьковой плёнки',
    desc: 'Фиксирует геометрию изделия внутри короба и гасит дорожную вибрацию на дальних рейсах до Сибири и Дальнего Востока.',
  },
  {
    num: '04',
    title: 'Пятислойный гофрокороб БЦ-марки',
    desc: 'Жёсткий транспортировочный картон повышенной плотности под точный габарит модели без пустот.',
  },
  {
    num: '05',
    title: 'Паллетный борт и этикетка зоны зала',
    desc: 'Жёсткая обрешётка для ТК и крупный ярлык: «Основной зал», «Бар», «Веранда», номер места и подпись мастера ОТК.',
  },
];

const WARRANTY_NODES = [
  {
    node: 'Каркас из сухого массива бука (влажность 8%)',
    term: '36 месяцев коммерческой гарантии',
    detail: 'Шиповые соединения на немецком столярном клее D4 и силовые царги под ежедневную посадку 5–7 смен гостей.',
  },
  {
    node: 'Формованный ППУ марки HR и ременные основания',
    term: '36 месяцев без просадки геометрии',
    detail: 'Высокоэластичный пенополиуретан плотностью 35–45 кг/м³ восстанавливает форму после многочасовой вечерней посадки.',
  },
  {
    node: 'Стальные и чугунные подстолья столов',
    term: '36 месяцев на сварные узлы и резьбы',
    detail: 'Утяжелённые основания с регулируемыми опорами для неровного пола исторических помещений и летних веранд.',
  },
  {
    node: 'Контрактные обивки и швы с армированной нитью',
    term: '18–36 месяцев по категории ткани',
    detail: 'Двойная отстрочка нагруженных швов и ткани от 35 000 до 100 000 циклов по тесту Мартиндейла.',
  },
];

export default function DeliveryWarrantyPage({
  onNavigate,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  // Interactive Cargo Volume (m3) Calculator state
  const [chairsQty, setChairsQty] = useState(32);
  const [armchairsQty, setArmchairsQty] = useState(16);
  const [sofasQty, setSofasQty] = useState(4);
  const [tablesQty, setTablesQty] = useState(12);

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  // Volume calculation in 5-layer crating
  const totalVolumeM3 =
    chairsQty * 0.24 + armchairsQty * 0.38 + sofasQty * 1.15 + tablesQty * 0.22;
  const totalWeightKg =
    chairsQty * 7.5 + armchairsQty * 13.5 + sofasQty * 42 + tablesQty * 21;
  const totalUnits = chairsQty + armchairsQty + sofasQty + tablesQty;
  const palletsCount = Math.max(1, Math.ceil(totalVolumeM3 / 1.8));

  const recommendedTruck =
    totalVolumeM3 <= 8
      ? 'Сборный груз в паллетном борту ТК'
      : totalVolumeM3 <= 17
      ? 'Отдельный фургон 16–18 м³'
      : totalVolumeM3 <= 36
      ? 'Пятитонник 36 м³ с гидробортом'
      : 'Выделенная еврофура 82 м³';

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs & Page Title */}
      <div className="px-6">
        <div className="text-[0.6875rem] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Сроки, оплата с НДС, доставка и гарантия</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6 pb-8 hairline-b">
          <div className="max-w-[46.25rem]">
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              КОНТРАКТНЫЕ УСЛОВИЯ ПОСТАВКИ · РФ И СНГ
            </div>
            <h1 className="mt-2 text-[2.375rem] font-medium leading-[1.15] tracking-[-0.02em] text-[#3F2B46]">
              Сроки в рабочих днях, безналичный расчёт с НДС 20%, логистика и гарантия 36 месяцев
            </h1>
          </div>

          <p className="max-w-[27.5rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
            Прозрачные правила для рестораторов, отельеров и служб закупок: без размытых формулировок, с фиксацией даты отгрузки в договоре и автоматическим расчётом объёма тары до оплаты счёта.
          </p>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 01 · LEAD TIMES IN WORKING DAYS & CONTRACT PENALTY RESPONSIBILITY   */}
      {/* =================================================================== */}
      <section className="mt-10 px-[0.625rem]">
        <div className="px-4 pb-6">
          <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
            01 · СРОКИ ПРОИЗВОДСТВА И ОТВЕТСТВЕННОСТЬ
          </div>
          <h2 className="mt-1.5 text-[1.75rem] font-medium text-[#3F2B46]">
            Из чего складывается реальный срок в рабочих днях
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[0.625rem]">
          {/* Stock Beech Frames */}
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[0.6875rem] font-medium text-[#6B3CF5] tabular-nums">
                <Clock size={13} />
                <span>10–14 рабочих дней</span>
              </span>
              <h3 className="mt-4 text-[1.25rem] font-medium text-[#3F2B46]">
                Ускоренная программа из задела буковых каркасов
              </h3>
              <p className="mt-2.5 text-[0.8125rem] leading-[1.5] text-[#69576F]">
                Держим на складе готовые каркасы популярных стульев и кресел из массива бука. После оплаты партия сразу идёт в покраску и обивку — отгрузка за 10–14 рабочих дней.
              </p>
            </div>
            <div className="mt-6 pt-4 hairline-t text-[0.75rem] text-[#3F2B46] font-medium">
              Подходит для срочного открытия кафе и доукомплектации зала
            </div>
          </div>

          {/* Full Serial Batch */}
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[0.6875rem] font-medium text-[#3F2B46] tabular-nums">
                18–24 рабочих дня
              </span>
              <h3 className="mt-4 text-[1.25rem] font-medium text-[#3F2B46]">
                Полная серийная партия зала и диваны по размерам
              </h3>
              <p className="mt-2.5 text-[0.8125rem] leading-[1.5] text-[#69576F]">
                Полный цикл на 50–150 посадочных мест: раскрой массива бука и берёзовой фанеры на ЧПУ, подгонка шага диванных секций кратно 100 мм, заказ контрактной ткани одного рулона без разнотона и поэтапная приёмка ОТК.
              </p>
            </div>
            <div className="mt-6 pt-4 hairline-t text-[0.75rem] text-[#3F2B46] font-medium">
              Единая отгрузка всех позиций зала одной машиной
            </div>
          </div>

          {/* Contractual Penalty Responsibility */}
          <div className="rounded-[1.5rem] bg-[#3F2B46] p-7 text-white flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[0.6875rem] font-medium text-white">
                <ShieldCheck size={13} />
                <span>Договорная ответственность</span>
              </span>
              <h3 className="mt-4 text-[1.25rem] font-medium leading-[1.28]">
                Фиксируем дату сдачи партии и неустойку в договоре поставки
              </h3>
              <p className="mt-2.5 text-[0.8125rem] leading-[1.5] text-[#D3CED6]/85">
                Срок считается строго в рабочих днях с момента поступления аванса и утверждения выкраса ткани. В договоре закреплена финансовая ответственность поставщика (пенальти за каждый день просрочки). Статус цеха открыт в онлайн-трекере заказа.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'tracker' })}
              className="mt-6 self-start rounded-full bg-white px-5 py-2.5 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-white/90 transition inline-flex items-center gap-1.5"
            >
              <span>Посмотреть как работает трекер цеха</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 · B2B INVOICING WITH 20% VAT & EDO (NO ONLINE ACQUIRING)         */}
      {/* =================================================================== */}
      <section className="mt-14 px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-10 items-start">
          <div>
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              02 · ОПЛАТА И ДОКУМЕНТООБОРОТ
            </div>
            <h2 className="mt-2 text-[1.625rem] font-medium leading-[1.22] text-[#3F2B46]">
              Почему мы работаем по счёту с НДС 20% и ЭДО без онлайн-эквайринга
            </h2>
            <p className="mt-3 text-[0.8125rem] leading-[1.5] text-[#69576F]">
              Работаем с юрлицами и ИП по безналичному расчёту. Менеджер проверяет оттенки ткани, сроки и реквизиты, затем выставляет официальный счёт с НДС 20%.
            </p>
            <div className="mt-6 pt-5 hairline-t text-[0.75rem] text-[#69576F]">
              Все цены в каталоге и корзине уже указаны с учётом НДС 20% — без комиссий эквайринга и скрытых наценок при выставлении счёта.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.625rem]">
            {[
              {
                step: 'ШАГ 01 · ВЕДОМОСТЬ И РЕКВИЗИТЫ',
                title: 'Проверка комплектации менеджером',
                text: 'Собираете позиции в корзину на сайте или присылаете файл. Менеджер Максим сверяет совместимость высот столов и кресел, наличие буковых каркасов и метраж ткани.',
              },
              {
                step: 'ШАГ 02 · ДОГОВОР И СЧЁТ С НДС 20%',
                title: 'Фиксация спецификации в ЭДО',
                text: 'Подписываем договор поставки и развёрнутую спецификацию с артикулами обивок в Диадок или СБИС. Авансовый платёж запускает заказ в производственный график.',
              },
              {
                step: 'ШАГ 03 · ПРИЁМКА И ФОТО ОТК',
                title: 'Фотоотчёт готовой партии из цеха',
                text: 'Перед упаковкой отправляем реальные фотографии вашей партии со стенда ОТК. Закрывающий платёж проводится по готовности изделий к отгрузке.',
              },
              {
                step: 'ШАГ 04 · ЗАКРЫВАЮЩИЕ ДОКУМЕНТЫ',
                title: 'УПД, сертификаты и паспорта изделий',
                text: 'Передаём оригинал УПД для вычета НДС 20%, декларации соответствия ЕАЭС, протоколы испытаний тканей (включая FR для отелей) и гарантийный талон.',
              },
            ].map((b) => (
              <div key={b.step} className="rounded-[1.25rem] bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#9C90A2]">
                    {b.step}
                  </div>
                  <div className="mt-2 text-[1rem] font-medium text-[#3F2B46]">{b.title}</div>
                  <p className="mt-2 text-[0.75rem] leading-[1.5] text-[#69576F]">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03 · AUTOMATED CARGO VOLUME (M3) CALCULATOR & 5-LAYER HALL CRATING  */}
      {/* =================================================================== */}
      <section className="mt-14 px-[0.625rem]">
        <div className="px-4 pb-6">
          <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
            03 · ЛОГИСТИКА И УПАКОВКА ПО ЗОНАМ ЗАЛА
          </div>
          <h2 className="mt-1.5 text-[1.75rem] font-medium text-[#3F2B46]">
            Автоматический расчёт объёма груза в м³ и пятислойная защита партии
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] gap-[0.625rem]">
          {/* Interactive Cargo Volume Calculator */}
          <div className="rounded-[1.5rem] bg-[#150A19] p-7 lg:p-8 text-white flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-medium tracking-[0.05em] text-[#A68BFF]">
                <Calculator size={13} />
                <span>КАЛЬКУЛЯТОР КУБАТУРЫ ТАРЫ · АВТОМАТИЧЕСКИЙ РАСЧЁТ</span>
              </div>
              <h3 className="mt-2 text-[1.375rem] font-medium leading-[1.25]">
                Оцените объём партии для логистики в ваш регион
              </h3>
              <p className="mt-2 text-[0.75rem] leading-[1.45] text-white/65">
                В корзине кубатура считается автоматически по габаритам каждой модели. Здесь можно прикинуть объём и формат машины по числу мест.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  ['Стулья (0.24 м³ / шт.)', chairsQty, setChairsQty, 0, 120],
                  ['Кресла (0.38 м³ / шт.)', armchairsQty, setArmchairsQty, 0, 100],
                  ['Диваны 2-местные (1.15 м³ / шт.)', sofasQty, setSofasQty, 0, 30],
                  ['Столы в разборе (0.22 м³ / шт.)', tablesQty, setTablesQty, 0, 60],
                ].map(([label, val, setter, min, max]) => (
                  <div key={label}>
                    <div className="flex items-center justify-between text-[0.75rem] mb-1.5 tabular-nums">
                      <span className="text-white/80">{label}</span>
                      <span className="font-medium text-white">{val} шт.</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={val}
                      onChange={(e) => setter(Number(e.target.value))}
                      className="w-full accent-[#6B3CF5] cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/12 space-y-3">
              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="rounded-[0.875rem] bg-white/[0.06] p-3">
                  <div className="text-[0.625rem] text-white/50">ОБЪЁМ ГРУЗА</div>
                  <div className="text-[1.25rem] font-semibold text-white mt-0.5">
                    {totalVolumeM3.toFixed(1)} м³
                  </div>
                </div>
                <div className="rounded-[0.875rem] bg-white/[0.06] p-3">
                  <div className="text-[0.625rem] text-white/50">ВЕС БРУТТО</div>
                  <div className="text-[1.25rem] font-semibold text-white mt-0.5">
                    {Math.round(totalWeightKg)} кг
                  </div>
                </div>
                <div className="rounded-[0.875rem] bg-white/[0.06] p-3">
                  <div className="text-[0.625rem] text-white/50">ПАЛЛЕТОМЕСТ</div>
                  <div className="text-[1.25rem] font-semibold text-white mt-0.5">
                    ~{palletsCount} шт.
                  </div>
                </div>
              </div>

              <div className="rounded-[0.875rem] bg-[#6B3CF5]/20 px-4 py-3 text-[0.75rem] text-white/90 flex items-center justify-between gap-3">
                <span>Формат отправки ({totalUnits} изд.):</span>
                <span className="font-medium text-white text-right">{recommendedTruck}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  openManager({
                    context: `Запрос ставки ТК на объём ${totalVolumeM3.toFixed(1)} м³ (${totalUnits} изделий)`,
                  })
                }
                className="w-full rounded-full bg-[#6B3CF5] py-3 text-[0.75rem] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center justify-center gap-2"
              >
                <Truck size={15} />
                <span>Запросить точный тариф ТК у менеджера</span>
              </button>
            </div>
          </div>

          {/* 5-Layer Crating Marked by Hall Zones */}
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 hairline-b">
                <span className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
                  5-СЛОЙНАЯ ЗАЩИТНАЯ УПАКОВКА И ЗОНАЛЬНАЯ МАРКИРОВКА
                </span>
                <span className="text-[0.6875rem] text-[#9C90A2]">Страхование груза на 100% суммы договора</span>
              </div>

              <div className="mt-4 space-y-3">
                {PACKAGING_LAYERS.map((layer, idx) => (
                  <div
                    key={layer.num}
                    className={`flex items-start gap-4 ${idx > 0 ? 'hairline-t pt-3' : ''}`}
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-[0.6875rem] font-semibold text-[#3F2B46] flex items-center justify-center shrink-0 tabular-nums">
                      {layer.num}
                    </span>
                    <div>
                      <div className="text-[0.875rem] font-medium text-[#3F2B46]">{layer.title}</div>
                      <p className="text-[0.75rem] leading-[1.45] text-[#69576F] mt-0.5">{layer.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Shipping Zone Label Visual */}
            <div className="mt-6 rounded-[1.125rem] bg-white p-4 flex flex-wrap items-center justify-between gap-4 text-[0.75rem]">
              <div>
                <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#9C90A2]">
                  ПРИМЕР МАРКИРОВКИ КОРОБА НА ОБЪЕКТЕ
                </div>
                <div className="mt-1 font-medium text-[#3F2B46]">
                  ЗОНА: ОСНОВНОЙ ЗАЛ · ОКНА · Место 14 из 64 · Кресло Лилия (Кат. 3)
                </div>
              </div>
              <span className="rounded-full bg-[#F6F4F9] px-3.5 py-1.5 text-[0.6875rem] font-medium text-[#3F2B46]">
                ОТК: проверено · Мастер И. Петров
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 04 · 36-MONTH CONTRACT HORECA FRAME WARRANTY                        */}
      {/* =================================================================== */}
      <section className="mt-14 px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-8 lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-7 hairline-b">
            <div className="max-w-[42.5rem]">
              <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
                04 · КОММЕРЧЕСКАЯ ГАРАНТИЯ HORECA · 36 МЕСЯЦЕВ
              </div>
              <h2 className="mt-1.5 text-[1.75rem] font-medium leading-[1.2] text-[#3F2B46]">
                Гарантия 36 месяцев действует именно в коммерческом зале ресторана и отеля
              </h2>
            </div>
            <p className="max-w-[27.5rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
              Розничные мебельные фабрики снимают гарантию при использовании мебели в бизнесе. В договоре Dizio прямо закреплён режим коммерческой эксплуатации HoReCa сроком на 3 года.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-[0.625rem]">
            {WARRANTY_NODES.map((w) => (
              <div key={w.node} className="rounded-[1.25rem] bg-white p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#F6F4F9] px-3 py-1 text-[0.6875rem] font-medium text-[#6B3CF5]">
                    {w.term}
                  </span>
                  <h3 className="mt-3 text-[1rem] font-medium text-[#3F2B46]">{w.node}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-[1.48] text-[#69576F]">{w.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 hairline-t flex flex-wrap items-center justify-between gap-4 text-[0.8125rem]">
            <div className="text-[#69576F]">
              Сервисное обращение решается по короткому фото или видео бирки ОТК в Telegram без бумажной волокиты.
            </div>
            <button
              type="button"
              onClick={() =>
                openManager({
                  context: 'Запрос типового договора поставки Dizio с НДС 20% и условиями гарантии 36 мес.',
                })
              }
              className="rounded-full bg-[#3F2B46] px-6 py-3 text-[0.75rem] font-medium text-white hover:bg-[#2d1d33] transition inline-flex items-center gap-2"
            >
              <FileCheck size={15} />
              <span>Запросить образец договора поставки</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
