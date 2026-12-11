import React, { useState } from 'react';
import { PRODUCTS } from '../data/dizioData';
import { Play, Cart, Telegram, ArrowLeft, ArrowRight, ExternalLink } from '../components/SolarIcons';

const formatRub = (num) => `${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;

const MEDIA_TABS = [
  'Все материалы',
  'Разборы тканей и столярки',
  'Комплектация HoReCa',
  'Подкаст «Дизайн и общение»',
];

const MEDIA_ARTICLES = [
  {
    id: 'fabric-economics-3-tiers',
    category: 'Разборы тканей и столярки',
    formatBadge: 'ТЕХРАЗБОР · 6 МИН ЧТЕНИЯ',
    date: 'Декабрь 2026',
    title: 'Из чего складывается цена кресла для ресторана: честный разбор 3 категорий ткани',
    lead: 'Обивочная ткань формирует до 50% себестоимости мягкого стула или кресла. Разбираем на цифрах разницу между тканью за 400 ₽/м и контрактным велюром за 2 200 ₽/м, и где переплата оправдана трафиком зала.',
    image: './images/macro-plum-velvet.jpg',
    author: 'Технический отдел производства Dizio',
    takeaways: [
      '1 категория (350–500 ₽/м, 25–45 тыс. циклов) закрывает задачи дневных кофеен с умеренной посадкой без вечернего винного сервиса.',
      '2 категория (500–1 000 ₽/м, 50–65 тыс. циклов Easy Clean) позволяет убирать кофе и соусы влажной салфеткой между посадками.',
      '3 категория (1 000–3 000 ₽/м, 75–100 тыс. циклов, стандарт FR) обязательна для лобби отелей 24/7 и плотных вечерних баров.',
    ],
    sections: [
      {
        heading: '01 · Почему циклы Мартиндейла не равны лёгкости чистки',
        body: 'Высокий показатель истирания защищает ворс от протирания на кромке сиденья, но в ресторане мебель чаще списывают не из-за дыр, а из-за въевшихся пятен эспрессо, масла и красного вина. Именно поэтому во 2 и 3 категориях Dizio базовым фильтром выступает молекулярная пропитка волокна Easy Clean, которая не смывается после первых десяти уборок.',
      },
      {
        heading: '02 · Как сэкономить бюджет зала без потери ресурса',
        body: 'Грамотный приём комплектатора — комбинировать категории по зонам одного заведения. На островную посадку с максимальной оборачиваемостью ставят велюр или рогожку 2–3 категории, а на спокойные камерные зоны или спинки диванных секций подбирают компаньон в том же тоне с меньшей стоимостью погонного метра.',
      },
    ],
    specRows: [
      ['1 категория · Базовая HoReCa', '350–500 ₽/м', '25 000–45 000 циклов', 'Кофейни и пекарни'],
      ['2 категория · Рабочий стандарт', '500–1 000 ₽/м', '50 000–65 000 · Easy Clean', 'Бистро и рестораны'],
      ['3 категория · Высокая нагрузка', '1 000–3 000 ₽/м', '75 000–100 000 · FR', 'Отели 4–5* и бары'],
    ],
    relatedProductIds: ['lilia', 'rockwell'],
  },
  {
    id: 'beech-frame-humidity',
    category: 'Разборы тканей и столярки',
    formatBadge: 'СТОЛЯРНЫЙ ЦЕХ · 5 МИН ЧТЕНИЯ',
    date: 'Ноябрь 2026',
    title: 'Почему все деревянные каркасы Dizio делаются из массива бука камерной сушки 8%',
    lead: 'В зале ресторана зимой работает сухое отопление, а летом — влажные открытые окна и кондиционеры. Показываем, как плотность бука и шиповое соединение удерживают геометрию стула при 6 сменах гостей в день.',
    image: './images/detail-oak-leg.jpg',
    author: 'Максим и столярное производство Dizio',
    takeaways: [
      'Кавказский бук по твёрдости близок к дубу, но имеет однородное волокно без крупных пор — тонировка под орех, венге или эмаль ложится идеально ровно.',
      'Сушка до 8% остаточной влажности исключает усушку шипа и люфт ножек в первый отопительный сезон.',
      'Единый конструктив из бука позволяет держать на складе сухой задел готовых каркасов и отдавать партии за 10–14 рабочих дней.',
    ],
    sections: [
      {
        heading: '01 · Зачем мы убрали лишний зоопарк опор из серийной линейки',
        body: 'Когда фабрика распыляется на десятки случайных подстольев для одного стула, растёт срок поставки и риск брака на стыках. Переход на унифицированный силовой каркас из массива бука с 4 базовыми выкрасами дал стабильную геометрию на станках с ЧПУ и понятную цену, которая зависит только от выбранной ткани.',
      },
      {
        heading: '02 · Как проверить стул на приёмке в заведении',
        body: 'Переверните стул и осмотрите угловые косынки царгового пояса: в контрактной мебели они дополнительно зафиксированы и проклеены столярным клеем класса D4, а подпятники подобраны под тип напольного покрытия зала — керамогранит, инженерную доску или наливной бетон.',
      },
    ],
    specRows: [
      ['Порода древесины', 'Цельный массив бука', 'Влажность 8 ± 1%', 'Стабильность в сухом зале'],
      ['Варианты отделки', 'Натуральный / Орех / Венге / Эмаль', 'Матовый 2К полиуретан', 'Защита от сколов от обуви'],
      ['Складской задел', 'Сухие каркасы ходовых серий', 'Отгрузка 10–14 раб. дней', 'Быстрый запуск в покраску'],
    ],
    relatedProductIds: ['nora', 'mid'],
  },
  {
    id: 'horeca-procurement-checklist',
    category: 'Комплектация HoReCa',
    formatBadge: 'ГИД КОМПЛЕКТАТОРА · 7 МИН ЧТЕНИЯ',
    date: 'Декабрь 2026',
    title: 'Чек-лист комплектации зала на 80 мест: как свести столы, кресла и диваны в один договор',
    lead: 'Главный источник задержек перед открытием ресторана — рассинхрон между поставщиками столов и мягкой мебели. Инструкция, как проверить высоты посадки, проходы и кубатуру фуры до оплаты аванса.',
    image: './images/interior-evening-lounge.jpg',
    author: 'Проектный отдел Dizio',
    takeaways: [
      'Рабочая разница между высотой сиденья под нагрузкой (450–465 мм) и верхом столешницы (750 мм) должна составлять 285–300 мм.',
      'Подлокотники кресел обязаны свободно заходить под царгу или торец столешницы минимум на 120 мм для экономии прохода официанта.',
      'Маркировка коробов по зонам зала на фабрике сокращает время расстановки мебели на объекте с двух дней до одной смены.',
    ],
    sections: [
      {
        heading: '01 · Совместимость подстольев и шага посадки',
        body: 'При заказе круглых столов Ø700 и Ø800 мм для двух-трёх гостей центральная колонна всегда выигрывает у четырёх ножек: гости свободно сдвигают стулья, а робот-пылесос или клининг проходит зал вдвое быстрее. Для диванных купе с прямоугольным столом 1400×800 мм важно использовать сдвоенные смещённые опоры, чтобы крайний гость не упирался коленом в стойку.',
      },
      {
        heading: '02 · Почему счёт с НДС 20% и расчёт м³ делают до подписания',
        body: 'Логистика 70–80 предметов в регион занимает от 16 до 26 м³ в жёсткой упаковке. Когда кубатура известна на этапе КП, управляющий сразу видит полную экономику посадочного места с учётом доставки и вычета НДС 20%.',
      },
    ],
    specRows: [
      ['Высота посадки ↔ стол', '455–465 мм ↔ 750 мм', 'Зазор 285–295 мм', 'Комфортная посадка a la carte'],
      ['Шаг прохода с подносом', 'От 900 мм между спинками', 'Задвижка кресла под стол', 'Свободный сервис в час пик'],
      ['Документы поставки', 'Договор, счёт с НДС 20%, УПД', 'Обмен в ЭДО (Диадок/СБИС)', 'Юридическая чистота закупки'],
    ],
    relatedProductIds: ['sona-800', 'sona-black', 'alto'],
  },
  {
    id: 'light-boucle-in-restaurants',
    category: 'Комплектация HoReCa',
    formatBadge: 'КЕЙС ЭКСПЛУАТАЦИИ · 5 МИН ЧТЕНИЯ',
    date: 'Ноябрь 2026',
    title: 'Светлое букле в ресторане: как сохранить молочный зал чистым спустя сезон посадки',
    lead: 'Архитекторы любят светлое фактурное букле за объём на рендерах, а управляющие боятся химчистки каждую неделю. Разбираем практику петербургского проекта «Светлый зал» на 84 места.',
    image: './images/interior-white-boucle-hall.jpg',
    author: 'Дарья Ковалёва (бюро «Север») и технологи Dizio',
    takeaways: [
      'Выбирайте плотное мелкопетельное букле без длинных свободных петель, которые могут зацепиться за фурнитуру джинсов и сумок.',
      'Все детали из одного артикула (и серийные кресла, и радиусные диваны) должны кроиться из одной партии ткани во избежание теплового разнотона.',
      'Регламент пятновыведения водой с нейтральным мылом передаётся клинингу ресторана вместе с паспортом партии.',
    ],
    sections: [
      {
        heading: '01 · Мелкопетельное плетение против бытового букле',
        body: 'Бытовое интерьерное букле рыхлое: при ежедневной посадке петля вытягивается и затирается за три месяца. В контрактную палетку 2 и 3 категории Dizio попадают только артикулы с плотной подложкой и тестом от 55 000 циклов, где узелок зафиксирован термоусадочной нитью.',
      },
      {
        heading: '02 · Съемные и стационарные элементы чистки',
        body: 'На объектах с высоким оборотом мы рекомендуем тёмную тонировку ножек из бука (орех или венге) в сочетании со светлым верхом: зона контакта с обувью и шваброй остаётся практичной, а зал сохраняет светлую архитектуру на уровне глаз гостя.',
      },
    ],
    specRows: [
      ['Рекомендуемая фактура', 'Контрактное букле с подложкой', 'От 55 000 циклов', 'Защита от зацепок фурнитурой'],
      ['Обработка волокна', 'Пропитка Easy Clean', 'Сухая + влажная чистка', 'Удаление вина и эспрессо'],
      ['Низ каркаса', 'Массив бука Орех / Венге', '2К полиуретановый лак', 'Защита от следов обуви и мойки пола'],
    ],
    relatedProductIds: ['lilia-velour', 'felini'],
  },
  {
    id: 'podcast-ep1-chairs-year-one',
    category: 'Подкаст «Дизайн и общение»',
    formatBadge: 'ПОДКАСТ · ВЫПУСК 01 · 38 МИН',
    date: 'Видеовыпуск YouTube',
    title: 'Подкаст «Дизайн и общение» #01: почему заведения меняют стулья через год и как заложить ресурс 3+ года',
    lead: 'Разговор с главным архитектором бюро «Форма и Свет» Анной Соколовой о типичных ошибках при закупке реплик без коммерческой гарантии и о том, как проверять столярку до запуска серии.',
    image: './images/chair-terracotta-studio.jpg',
    author: 'Гость выпуска: Анна Соколова · бюро «Форма и Свет»',
    isPodcast: true,
    youtubeNote: 'Доступна видеоверсия на YouTube и текстовая расшифровка ключевых тезисов ниже',
    takeaways: [
      'Скрытая стоимость дешёвого стула проявляется на 7–8 месяц: закрытие части столов на ремонт стоит ресторану дороже разницы в закупочной цене.',
      'Сигнальный образец перед партией от 40 мест позволяет проверить реальный угол спинки за конкретным столом объекта.',
      'Коммерческая гарантия должна быть прописана в договоре именно для HoReCa, иначе претензию отклонят со ссылкой на небытовую нагрузку.',
    ],
    sections: [
      {
        heading: '01 · Тезис гостя: «На рендере любой стул стоит ровно, в зале его качают на задних ножках»',
        body: 'В ходе выпуска разобрали реальные случаи из практики ресторанных открытий: тонкостенная труба и сырая древесина не выдерживают привычки гостей откидываться назад. Цельный массив бука с правильно рассчитанным сечением задней ноги снимает 90% поломок в зале.',
      },
      {
        heading: '02 · Как архитектору защитить смету мебели перед инвестором',
        body: 'Владельцу проще утвердить бюджет, когда понятен срок службы мебели, действует гарантия 36 месяцев и в договоре указана точная дата отгрузки.',
      },
    ],
    specRows: [
      ['Формат выпуска', 'Видеоподкаст · 38 минут', 'Таймкоды по узлам мебели', 'Канал Dizio на YouTube'],
      ['Ключевая тема', 'Ресурс каркаса и ППУ 36 мес.', 'Сигнальный образец', 'Защита бюджета проекта'],
    ],
    relatedProductIds: ['lilia', 'bistro-700'],
  },
  {
    id: 'podcast-ep2-deadlines-opening',
    category: 'Подкаст «Дизайн и общение»',
    formatBadge: 'ПОДКАСТ · ВЫПУСК 02 · 34 МИН',
    date: 'Видеовыпуск YouTube',
    title: 'Подкаст «Дизайн и общение» #02: график открытия ресторана и прозрачный трекинг мебели из цеха',
    lead: 'Обсуждаем с комплектатором HoReCa Ильёй Громовым, за сколько недель до технического открытия нужно утвердить выкрасы бука и ткань, чтобы мебель зашла на площадку сразу после чистового клининга.',
    image: './images/interior-hotel-lobby.jpg',
    author: 'Гость выпуска: Илья Громов · студия «Контур»',
    isPodcast: true,
    youtubeNote: 'Видеоверсия на YouTube + конспект графика поставки по неделям',
    takeaways: [
      'Оптимальная точка заказа серийной мебели — за 5–6 недель до технического запуска, чтобы оставить запас на доставку в регион.',
      'Открытый трекер этапов производства (столярка → покраска → обивка и фото ОТК) снимает тревогу заказчика в финальный месяц стройки.',
      'Если стройка задерживается, готовую упакованную партию важно придержать на сухом складе фабрики, а не завозить в пыльный зал.',
    ],
    sections: [
      {
        heading: '01 · Критический путь: утверждение ткани и сэмпл-бокс',
        body: 'Чаще всего срок сдвигается не в цеху, а на этапе выбора оттенка между дизайнером и инвестором. Доставка бокса лицевых материалов за 1–2 дня позволяет приложить плашку бука и велюр прямо к выкрасу стены на стройке и подписать спецификацию в тот же вечер.',
      },
      {
        heading: '02 · Приёмка по фото ОТК до выезда машины',
        body: 'Когда комплектатор получает в Telegram фотографии собранных кресел и маркированных коробов ещё на фабрике, приёмка на объекте превращается в быструю сверку мест по зонам зала.',
      },
    ],
    specRows: [
      ['Формат выпуска', 'Видеоподкаст · 34 минуты', 'График поставки за 5 недель', 'Канал Dizio на YouTube'],
      ['Инструменты из выпуска', 'Сэмпл-бокс лицевых материалов', 'Онлайн-трекер заказа', 'Фотоконтроль ОТК'],
    ],
    relatedProductIds: ['rockwell', 'alto'],
  },
];

export default function MediaBlogPage({
  onNavigate,
  onAddToCart,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const [activeTab, setActiveTab] = useState('Все материалы');
  const [openArticleId, setOpenArticleId] = useState(null);

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const notify = (msg) => {
    if (onToast) onToast(msg);
  };

  const filteredList =
    activeTab === 'Все материалы'
      ? MEDIA_ARTICLES
      : MEDIA_ARTICLES.filter((a) => a.category === activeTab);

  const activeArticle = openArticleId
    ? MEDIA_ARTICLES.find((a) => a.id === openArticleId)
    : null;

  // =========================================================================
  // INLINE EDITORIAL ARTICLE TEMPLATE VIEW (WHEN ANY CARD IS CLICKED)
  // =========================================================================
  if (activeArticle) {
    const currentIdx = MEDIA_ARTICLES.findIndex((a) => a.id === activeArticle.id);
    const nextArticle = MEDIA_ARTICLES[(currentIdx + 1) % MEDIA_ARTICLES.length];
    const embeddedProducts = activeArticle.relatedProductIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    return (
      <div className="dizio-container pt-6 pb-14 animate-fade-up">
        {/* Top Breadcrumbs & Back to Hub */}
        <div className="px-6 flex flex-wrap items-center justify-between gap-4 text-[0.75rem]">
          <div className="text-[0.6875rem] text-[#9C90A2]">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-[#3F2B46] transition"
            >
              Главная
            </button>{' '}
            /{' '}
            <button
              type="button"
              onClick={() => setOpenArticleId(null)}
              className="hover:text-[#3F2B46] transition"
            >
              Медиа, статьи и подкаст
            </button>{' '}
            / <span className="text-[#3F2B46]">{activeArticle.category}</span>
          </div>

          <button
            type="button"
            onClick={() => setOpenArticleId(null)}
            className="rounded-full bg-[#F6F4F9] px-4 py-1.5 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={13} />
            <span>Ко всем материалам ({MEDIA_ARTICLES.length})</span>
          </button>
        </div>

        {/* Article Hero Banner */}
        <article className="mt-5 px-[0.625rem]">
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-[1fr_30rem] gap-8 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[0.6875rem]">
                <span className="rounded-full bg-white px-3 py-1 font-medium text-[#6B3CF5]">
                  {activeArticle.formatBadge}
                </span>
                <span className="text-[#9C90A2]">{activeArticle.category} · {activeArticle.date}</span>
              </div>

              <h1 className="mt-4 text-[2rem] lg:text-[2.25rem] font-medium leading-[1.18] tracking-[-0.02em] text-[#3F2B46]">
                {activeArticle.title}
              </h1>

              <p className="mt-4 text-[0.9375rem] leading-[1.52] text-[#69576F]">
                {activeArticle.lead}
              </p>

              <div className="mt-6 pt-4 hairline-t flex flex-wrap items-center justify-between gap-4 text-[0.75rem]">
                <span className="font-medium text-[#3F2B46]">{activeArticle.author}</span>
                {activeArticle.isPodcast && (
                  <button
                    type="button"
                    onClick={() => notify('Открытие видеовыпуска на официальном YouTube-канале Dizio')}
                    className="rounded-full bg-[#3F2B46] px-4 py-2 text-[0.75rem] font-medium text-white hover:bg-[#2d1d33] transition inline-flex items-center gap-1.5"
                  >
                    <Play size={13} />
                    <span>Смотреть выпуск на YouTube</span>
                  </button>
                )}
              </div>
            </div>

            <div className="relative h-[20rem] rounded-[1.25rem] overflow-hidden bg-white">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              {activeArticle.isPodcast && (
                <button
                  type="button"
                  onClick={() => notify('Воспроизведение выпуска подкаста «Дизайн и общение» на YouTube')}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white/95 text-[#3F2B46] flex items-center justify-center shadow-xl hover:scale-105 transition"
                  aria-label="Смотреть видеовыпуск"
                >
                  <Play size={20} />
                </button>
              )}
            </div>
          </div>

          {/* 2-Column Article Body + Sticky Sidebar with Embedded Product Cards */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_25rem] gap-[0.625rem] items-start">
            {/* Main Structured B2B Guide Body */}
            <div className="rounded-[1.5rem] bg-white p-8 lg:p-10 space-y-8">
              {/* Key Takeaways Box */}
              <div className="rounded-[1.25rem] bg-[#F6F4F9] p-6">
                <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#6B3CF5]">
                  КОРОТКО ДЛЯ ПРОЕКТА · ГЛАВНЫЕ ВЫВОДЫ
                </div>
                <ul className="mt-3 space-y-2.5 text-[0.8125rem] leading-[1.5] text-[#3F2B46]">
                  {activeArticle.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Editorial Sections */}
              {activeArticle.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h2 className="text-[1.3125rem] font-medium text-[#3F2B46]">{sec.heading}</h2>
                  <p className="text-[0.875rem] leading-[1.65] text-[#69576F]">{sec.body}</p>
                </div>
              ))}

              {/* Structured Reference Table */}
              <div className="pt-4 hairline-t">
                <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2] mb-3">
                  СПРАВОЧНАЯ СВОДКА ПО МАТЕРИАЛУ
                </div>
                <div className="space-y-2">
                  {activeArticle.specRows.map((row) => (
                    <div
                      key={row[0]}
                      className="rounded-[0.875rem] bg-[#F6F4F9] px-4 py-3 grid grid-cols-1 sm:grid-cols-4 gap-2 text-[0.75rem]"
                    >
                      <span className="font-medium text-[#3F2B46]">{row[0]}</span>
                      <span className="text-[#3F2B46] tabular-nums">{row[1]}</span>
                      <span className="text-[#69576F] tabular-nums">{row[2]}</span>
                      <span className="text-[#9C90A2] sm:text-right">{row[3]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Article Navigation */}
              <div className="pt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setOpenArticleId(null)}
                  className="text-[0.8125rem] font-medium text-[#69576F] hover:text-[#3F2B46] transition"
                >
                  ← Вернуться в список статей
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenArticleId(nextArticle.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[0.8125rem] font-medium text-[#6B3CF5] hover:underline"
                >
                  Следующий материал: {nextArticle.title.slice(0, 48)}... →
                </button>
              </div>
            </div>

            {/* Right Sidebar: Embedded Product Links & Manager Consultation */}
            <aside className="space-y-[0.625rem]">
              <div className="rounded-[1.5rem] bg-[#F6F4F9] p-6">
                <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#6B3CF5]">
                  МОДЕЛИ Dizio ИЗ ЭТОГО РАЗБОРА
                </div>
                <div className="mt-1 text-[0.8125rem] text-[#69576F]">
                  Откройте карточку с 3 категориями ткани или сразу добавьте позицию в корзину:
                </div>

                <div className="mt-4 space-y-2.5">
                  {embeddedProducts.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => onNavigate({ page: 'product', productId: prod.id })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate({ page: 'product', productId: prod.id });
                        }
                      }}
                      className="group rounded-[1.125rem] bg-white p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#FAF9FC] transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-14 h-14 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[0.875rem] font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] transition truncate">
                            {prod.name}
                          </div>
                          <div className="text-[0.6875rem] text-[#9C90A2] tabular-nums">
                            {prod.dims}
                          </div>
                          <div className="text-[0.75rem] font-medium text-[#3F2B46] mt-0.5 tabular-nums">
                            от {formatRub(prod.prices[1])}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onAddToCart) {
                            onAddToCart({
                              productId: prod.id,
                              fabricCat: 2,
                              swatchName: '2 категория HoReCa',
                              swatchHex: prod.swatches?.[0] || '#C89B6E',
                              qty: 1,
                            });
                          } else {
                            notify(`${prod.name} добавлен в корзину`);
                          }
                        }}
                        className="rounded-full bg-[#F6F4F9] px-3 py-1.5 text-[0.6875rem] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition shrink-0 inline-flex items-center gap-1"
                      >
                        <Cart size={12} />
                        <span>В корзину</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] bg-[#3F2B46] p-6 text-white">
                <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#D3CED6]/75">
                  ВОПРОС ПО ВАШЕМУ ОБЪЕКТУ
                </div>
                <div className="mt-2 text-[1.125rem] font-medium leading-[1.3]">
                  Подберём категорию ткани и проверим посадку под ваш план зала
                </div>
                <p className="mt-2 text-[0.75rem] leading-[1.45] text-[#D3CED6]/80">
                  Проектный менеджер Максим рассчитает смету в 3 категориях обивки в течение рабочего дня.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openManager({
                      context: `Консультация после чтения статьи «${activeArticle.title}»`,
                    })
                  }
                  className="mt-4 w-full rounded-full bg-[#6B3CF5] py-3 text-[0.75rem] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center justify-center gap-2"
                >
                  <Telegram size={15} />
                  <span>Написать менеджеру Максиму</span>
                </button>
              </div>
            </aside>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // MAIN EDITORIAL HUB VIEW (6 CARDS + FILTER TABS + CHANNELS)
  // =========================================================================
  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs & Header */}
      <div className="px-6">
        <div className="text-[0.6875rem] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Медиа, статьи и подкаст</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              БАЗА ЗНАНИЙ ПО КОНТРАКТНОЙ МЕБЕЛИ · СТАТЬИ И ПОДКАСТ «ДИЗАЙН И ОБЩЕНИЕ»
            </div>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-[2.375rem] font-medium tracking-[-0.02em] text-[#3F2B46]">
                Медиа, разборы и подкаст
              </h1>
              <span className="text-[1.125rem] text-[#9C90A2] tabular-nums">{MEDIA_ARTICLES.length}</span>
            </div>
          </div>

          <p className="max-w-[30.625rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
            Практические руководства для архитекторов, комплектаторов и управляющих ресторанами: экономика тканей, сушка массива бука, чек-листы приёмки и разговоры с авторами залов.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-[0.8125rem]">
            {MEDIA_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-1.5 transition ${
                  activeTab === tab
                    ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <span className="text-[0.75rem] text-[#9C90A2]">
            Нажмите на любую карточку, чтобы открыть полный шаблон статьи с моделями
          </span>
        </div>
      </div>

      {/* 6 Editorial Cards Grid */}
      <section className="mt-6 px-[0.625rem] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[0.625rem]">
        {filteredList.map((art) => {
          const linkedModels = art.relatedProductIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter(Boolean);

          return (
            <div
              key={art.id}
              onClick={() => {
                setOpenArticleId(art.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenArticleId(art.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="group rounded-[1.5rem] bg-[#F6F4F9] p-4 flex flex-col justify-between text-left cursor-pointer hover:bg-[#EFEBF5] transition"
            >
              <div>
                <div className="relative h-[13.75rem] w-full rounded-[1.125rem] overflow-hidden bg-white">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 backdrop-blur px-3 py-1 text-[0.625rem] font-medium text-[#3F2B46]">
                    {art.formatBadge}
                  </span>
                  {art.isPodcast && (
                    <span className="absolute right-3.5 bottom-3.5 w-9 h-9 rounded-full bg-white/95 text-[#3F2B46] flex items-center justify-center shadow-md group-hover:scale-110 transition">
                      <Play size={14} />
                    </span>
                  )}
                </div>

                <div className="mt-4 px-2">
                  <div className="text-[0.6875rem] font-medium text-[#6B3CF5]">{art.category}</div>
                  <h2 className="mt-1.5 text-[1.125rem] font-medium leading-[1.3] text-[#3F2B46] group-hover:text-[#6B3CF5] transition">
                    {art.title}
                  </h2>
                  <p className="mt-2 text-[0.8125rem] leading-[1.46] text-[#69576F] line-clamp-3">
                    {art.lead}
                  </p>
                </div>
              </div>

              <div className="mt-5 mx-2 pt-3.5 hairline-t flex items-center justify-between gap-3 text-[0.75rem]">
                <span className="text-[#9C90A2] truncate">
                  Модели: {linkedModels.map((m) => m.name).join(' · ')}
                </span>
              <span className="font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] shrink-0 transition inline-flex items-center gap-1">
                  <span>Читать</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Channels & Podcast Strip (No founder cutout photo per 08.12 call) */}
      <section className="mt-10 px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#3F2B46] p-8 text-white grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-8">
          <div>
            <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#D3CED6]/75">
              ОФИЦИАЛЬНЫЕ КАНАЛЫ И СОЦСЕТИ Dizio
            </div>
            <h3 className="mt-2 text-[1.5rem] font-medium leading-[1.25]">
              Подкаст «Дизайн и общение» и живые хроники столярного цеха
            </h3>
            <p className="mt-2 text-[0.8125rem] leading-[1.48] text-[#D3CED6]/85 max-w-[42.5rem]">
              Публикуем видеообзоры сданных ресторанов спустя год посадки, краш-тесты светлых тканей с вином и эспрессо, а также новые выпуски подкаста с практикующими архитекторами HoReCa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {[
              ['YouTube · Подкаст', 'Переход на YouTube-канал Dizio «Дизайн и общение»'],
              ['Telegram-канал цеха', 'Переход в Telegram-канал Dizio (@dizio_horeca)'],
              ['VK Сообщество', 'Переход в официальное сообщество Dizio ВКонтакте'],
            ].map(([lbl, toastMsg]) => (
              <button
                key={lbl}
                type="button"
                onClick={() => notify(toastMsg)}
                className="rounded-full bg-white/12 px-5 py-3 text-[0.75rem] font-medium text-white hover:bg-white/22 transition inline-flex items-center gap-1.5"
              >
                <span>{lbl}</span>
                <ExternalLink size={13} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
