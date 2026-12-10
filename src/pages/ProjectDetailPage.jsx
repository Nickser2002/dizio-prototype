import React, { useState, useEffect } from 'react';
import { PROJECTS, PRODUCTS } from '../data/dizioData';
import { Cart, Play, FlipHorizontal, Telegram } from '../components/SolarIcons';

const formatRub = (num) => `${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;

const CASE_DETAILS = {
  terrace: {
    city: 'Москва',
    sqm: '280 м²',
    seats: '120 посадочных мест',
    batch: '64 изделия (42 кресла, 10 диванов, 12 столов)',
    workDays: '24 рабочих дня · сдача по графику договора',
    fabricTier: '2 и 3 категория · 55 000–75 000 циклов Easy Clean',
    designerName: 'Анна Соколова',
    designerRole: 'Главный архитектор бюро «Форма и Свет»',
    designerCity: 'Москва · 14 проектов HoReCa',
    taskQuote:
      'Заказчику требовалась глубокая вечерняя посадка на 120 гостей при компактном шаге между столами. Важно было сохранить воздушный силуэт кресел Лилия и защитить светлую обивку от вина, соусов и ежедневной влажной чистки.',
    resultQuote:
      'Команда Dizio собрала сигнальный образец за 5 дней, скорректировала угол наклона спинки под высоту стола 750 мм и отгрузила всю партию в один день. За 11 месяцев плотной посадки геометрия ППУ и швы остались в исходном состоянии.',
    renderImg: './images/interior-white-boucle-hall.jpg',
    realImg: './images/interior-evening-lounge.jpg',
    renderCaption: '3D-визуализация бюро «Форма и Свет» · расстановка 120 мест и проверка проходов 900 мм',
    realCaption: 'Открытый зал ресторана «Терраса» · кресла Лилия и диваны Альто на каркасе из массива бука',
    videoSpeaker: 'Алексей Демидов · управляющий рестораном «Терраса»',
    videoTenure: '11 месяцев ежедневной посадки · ~340 гостей в сутки',
    videoQuote:
      '«За первый год работы ни одно из 42 кресел не потребовало перетяжки или подтяжки каркаса. Кофе и красное вино убираем со светлых секций обычной микрофиброй за минуту между посадками.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'lilia', qty: 42, fabricCat: 3, swatchName: 'Велюр Кашемир Easy Clean', swatchHex: '#C89B6E' },
      { productId: 'alto', qty: 10, fabricCat: 3, swatchName: 'Велюр Хвоя Easy Clean', swatchHex: '#2F5A4B' },
      { productId: 'sona-800', qty: 12, fabricCat: 2, swatchName: 'Тонировка бука Орех', swatchHex: '#8E7358' },
    ],
  },
  botanika: {
    city: 'Казань',
    sqm: '140 м²',
    seats: '48 посадочных мест',
    batch: '38 изделий (30 стульев, 8 столов)',
    workDays: '20 рабочих дней · отгрузка день в день',
    fabricTier: '2 категория · 50 000 циклов Мартиндейла',
    designerName: 'Марат Валеев',
    designerRole: 'Руководитель архитектурной студии «Линия»',
    designerCity: 'Казань · 9 проектов кафе и бистро',
    taskQuote:
      'В дневном бистро стол оборачивается до 6 раз за смену: официанты и гости постоянно двигают стулья одной рукой. Нам нужен был лёгкий, но жёсткий деревянный каркас без расшатывания шиповых соединений.',
    resultQuote:
      'Выбрали стулья Нора и Мид из сухого массива бука в натуральной матовой тонировке и столы Бистро Ø700 с износостойкой пластиковой кромкой. Мебель встала точно по отметкам светильников без единого рекламационного акта.',
    renderImg: './images/chair-ochre-daylight.jpg',
    realImg: './images/interior-cafe-bistro.jpg',
    renderCaption: 'Визуализация студии «Линия» · дневной свет, шаг столов Ø700 и проход официантов',
    realCaption: 'Реальная посадка бистро «Ботаника» в Казани спустя полгода после открытия',
    videoSpeaker: 'Тимур Сафин · совладелец бистро «Ботаника»',
    videoTenure: '8 месяцев эксплуатации · 5–6 смен посадки в день',
    videoQuote:
      '«Партия приехала из цеха в пятислойной упаковке с маркировкой по зонам зала — расставили всё за три часа и открыли технический запуск ровно в дату договора.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'nora', qty: 24, fabricCat: 2, swatchName: 'Рогожка Песок', swatchHex: '#DFD5C6' },
      { productId: 'mid', qty: 6, fabricCat: 2, swatchName: 'Массив бука · Орех', swatchHex: '#8E7358' },
      { productId: 'bistro-700', qty: 8, fabricCat: 1, swatchName: 'Графит HPL + бук', swatchHex: '#212832' },
    ],
  },
  atrium: {
    city: 'Сочи',
    sqm: '320 м²',
    seats: '64 посадочных места',
    batch: '44 изделия (36 кресел, 8 столов)',
    workDays: '22 рабочих дня · доставка до лобби отеля',
    fabricTier: '3 категория · 75 000 циклов · стандарт FR',
    designerName: 'Елена Кравцова',
    designerRole: 'Ведущий дизайнер бюро «Атриум Проект»',
    designerCity: 'Сочи · курортные отели 4–5*',
    taskQuote:
      'Лобби курортного отеля работает 24/7: гости ждут заселения с чемоданами, садятся во влажной одежде, ставят ручную кладь на сиденья. Требовалась строгая контрактная ткань с негорючим сертификатом и тяжёлая устойчивая база.',
    resultQuote:
      'Вместе с технологами Dizio подобрали фактурный велюр 3 категории и формованный ППУ высокой плотности HR. После высокого летнего сезона в Сочи посадочные подушки не дали усадки, а деревянные опоры из бука сохранили лаковый слой.',
    renderImg: './images/macro-boucle-sand.jpg',
    realImg: './images/interior-hotel-lobby.jpg',
    renderCaption: 'Эскизная 3D-сцена лаунж-островов лобби · группировка кресел Фелини и Лилия',
    realCaption: 'Реализованная зона ожидания отеля «Атриум 4*» в Сочи после высокого сезона',
    videoSpeaker: 'Ирина Белова · руководитель службы комплектации отеля',
    videoTenure: '14 месяцев круглосуточной работы лобби 24/7',
    videoQuote:
      '«Получили сэмпл-бокс лицевых материалов в Сочи за два дня, согласовали выкрасы бука с генподрядчиком и закрыли поставку полным комплектом УПД по ЭДО.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'lilia', qty: 20, fabricCat: 3, swatchName: 'Букле Сливочный FR', swatchHex: '#ECE7DF' },
      { productId: 'felini', qty: 16, fabricCat: 3, swatchName: 'Рогожка Шалфей FR', swatchHex: '#4D6F56' },
      { productId: 'sona-800', qty: 8, fabricCat: 2, swatchName: 'Натуральный бук', swatchHex: '#C89B6E' },
    ],
  },
  'white-hall': {
    city: 'Санкт-Петербург',
    sqm: '210 м²',
    seats: '84 посадочных места',
    batch: '54 изделия (48 кресел, 6 секций дивана)',
    workDays: '26 рабочих дней · включая радиусные секции',
    fabricTier: '2 и 3 категория · букле и велюр Easy Clean',
    designerName: 'Дарья Ковалёва',
    designerRole: 'Основатель архитектурного бюро «Север»',
    designerCity: 'Санкт-Петербург · ресторанные концепции',
    taskQuote:
      'Концепция строилась на полностью светлом монохромном зале с молочным букле. Ресторатор опасался, что белые кресла потеряют вид через месяц, а сложную радиусную стену 8 метров придётся собирать у разных подрядчиков.',
    resultQuote:
      'Dizio изготовили и серийные кресла Лилия, и 6 секций радиусного дивана по нашим лекалам в одной партии ткани, чтобы не было разнотона. Защитная пропитка волокна реально держит поток гостей в дождливом петербургском климате.',
    renderImg: './images/swatch-boucle-light.jpg',
    realImg: './images/interior-white-boucle-hall.jpg',
    renderCaption: 'Проектная визуализация бюро «Север» · светлое букле и радиусная посадка у окна',
    realCaption: 'Реальная посадка в «Светлом зале» (Санкт-Петербург) · 84 места в едином тоне обивки',
    videoSpeaker: 'Дарья Ковалёва · автор проекта, бюро «Север»',
    videoTenure: '9 месяцев работы зала · Санкт-Петербург',
    videoQuote:
      '«Когда серийные кресла и нестандартные диванные секции выходят с одной фабрики в одном рулоне ткани — дизайнер экономит недели на стыковке оттенков и высот посадки.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'lilia-velour', qty: 28, fabricCat: 3, swatchName: 'Букле Молочный Easy Clean', swatchHex: '#ECE7DF' },
      { productId: 'lilia', qty: 20, fabricCat: 2, swatchName: 'Букле Сливочный', swatchHex: '#DFD5C6' },
      { productId: 'alto', qty: 6, fabricCat: 3, swatchName: 'Букле Песок Easy Clean', swatchHex: '#C89B6E' },
    ],
  },
  'dusk-lounge': {
    city: 'Екатеринбург',
    sqm: '190 м²',
    seats: '60 посадочных мест',
    batch: '42 изделия (24 стула, 8 диванов, 10 столов)',
    workDays: '25 рабочих дней · ночной занос и расстановка',
    fabricTier: '3 категория · плотный бархат 80 000 циклов',
    designerName: 'Илья Громов',
    designerRole: 'Арт-директор студии «Контур»',
    designerCity: 'Екатеринбург · бары и вечерние лаунжи',
    taskQuote:
      'Для вечернего коктейльного зала мы искали глубокий сливовый оттенок ткани без дешёвого блеска и стулья с подлокотниками, в которых гость комфортно проводит 2–3 часа.',
    resultQuote:
      'Стул Роквелл на тонированном в венге буковом каркасе и диваны Альто дали ровно ту камерную посадку, которую мы закладывали в рендер. Отдельное спасибо за расчёт кубатуры и жёсткую обрешётку при доставке в Екатеринбург.',
    renderImg: './images/macro-plum-velvet.jpg',
    realImg: './images/hero-velvet-detail.jpg',
    renderCaption: 'Световая и фактурная проба 3D-сцены · сливовый бархат и тёмный бук венге',
    realCaption: 'Фрагмент вечерней посадки «Сумеречного лаунжа» в Екатеринбурге',
    videoSpeaker: 'Константин Руднев · управляющий партнёр бара',
    videoTenure: '10 месяцев вечерней и ночной посадки',
    videoQuote:
      '«Фура пришла в Екатеринбург в расчётное окно, вся партия встала в зал за одну ночь без сколов и царапин на массиве бука.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'rockwell', qty: 24, fabricCat: 3, swatchName: 'Велюр Слива', swatchHex: '#622A44' },
      { productId: 'alto', qty: 8, fabricCat: 3, swatchName: 'Dizio Сумеречный', swatchHex: '#3F2B46' },
      { productId: 'sona-black', qty: 10, fabricCat: 2, swatchName: 'Графит + бук Венге', swatchHex: '#212832' },
    ],
  },
  'grand-hall': {
    city: 'Москва',
    sqm: '260 м²',
    seats: '96 посадочных мест',
    batch: '52 изделия (28 кресел, 24 стола двух форматов)',
    workDays: '28 рабочих дней · поставка одним договором с НДС',
    fabricTier: '3 категория · 75 000 циклов Easy Clean',
    designerName: 'Павел Морозов',
    designerRole: 'Партнёр бюро «Ателье Пространств»',
    designerCity: 'Москва · гостиничные и ресторанные комплексы',
    taskQuote:
      'Ресторан при отеле утром работает на шведскую линию завтраков, а вечером перестраивается в посадку a la carte. Столы и кресла должны легко стыковаться в длинные группы и выдерживать ежедневную перестановку.',
    resultQuote:
      'Скомбинировали прямоугольные столы Сона Графит 1400×800 и круглые Сона Ø800 с креслами Лилия. Подстолья не мешают коленям при сдвижке столов, а баланс веса позволяет персоналу менять схему зала за 15 минут.',
    renderImg: './images/table-fluted-sona.jpg',
    realImg: './images/interior-evening-lounge.jpg',
    renderCaption: '3D-схема трансформации посадки завтрак / вечерний сервис · столы Сона и кресла Лилия',
    realCaption: 'Зал ресторана «Гранд Холл» (Москва) · 96 посадочных мест',
    videoSpeaker: 'Павел Морозов · архитектор проекта, «Ателье Пространств»',
    videoTenure: '7 месяцев работы в режиме завтрак + a la carte',
    videoQuote:
      '«Служба закупок отеля получила прозрачную спецификацию с НДС 20%, точные техпаспорта и трекинг каждого этапа из столярного и обивочного цеха.»',
    videoDurationSec: 15,
    kit: [
      { productId: 'sona-black', qty: 14, fabricCat: 2, swatchName: 'Графит + бук Орех', swatchHex: '#212832' },
      { productId: 'sona-800', qty: 10, fabricCat: 2, swatchName: 'Натуральный бук', swatchHex: '#C89B6E' },
      { productId: 'lilia', qty: 28, fabricCat: 3, swatchName: 'Велюр Кашемир Easy Clean', swatchHex: '#C89B6E' },
    ],
  },
};

export default function ProjectDetailPage({
  projectId = 'terrace',
  onNavigate,
  onAddToCart,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject = PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];
  const detail = CASE_DETAILS[project.id] || CASE_DETAILS.terrace;

  // Render -> Reality comparison state
  const [compareMode, setCompareMode] = useState('slider'); // 'slider' | 'side-by-side'
  const [splitPct, setSplitPct] = useState(52);

  // Embedded 15-sec video review player state
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoSec, setVideoSec] = useState(0);

  useEffect(() => {
    if (!isPlayingVideo) return undefined;
    const timer = setInterval(() => {
      setVideoSec((prev) => {
        if (prev >= detail.videoDurationSec) {
          setIsPlayingVideo(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlayingVideo, detail.videoDurationSec]);

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  // Resolve kit items against PRODUCTS
  const kitRows = detail.kit
    .map((entry) => {
      const prod = PRODUCTS.find((p) => p.id === entry.productId);
      if (!prod) return null;
      const unitPrice = prod.prices[entry.fabricCat] || prod.prices[2] || prod.prices[1];
      return {
        ...entry,
        prod,
        unitPrice,
        lineTotal: unitPrice * entry.qty,
      };
    })
    .filter(Boolean);

  const totalKitUnits = kitRows.reduce((acc, r) => acc + r.qty, 0);
  const totalKitSum = kitRows.reduce((acc, r) => acc + r.lineTotal, 0);

  const handleAddWholeVenueKit = (goToCart = false) => {
    const payload = kitRows.map((r) => ({
      productId: r.prod.id,
      fabricCat: r.fabricCat,
      swatchName: r.swatchName,
      swatchHex: r.swatchHex,
      qty: r.qty,
    }));
    if (onAddToCart) {
      onAddToCart(payload);
    } else if (onToast) {
      onToast(`Комплект зала «${project.title}» (${totalKitUnits} шт.) добавлен в корзину`);
    }
    if (goToCart) {
      onNavigate({ page: 'cart' });
    }
  };

  const handleAddSingleModel = (e, row) => {
    e.stopPropagation();
    const item = {
      productId: row.prod.id,
      fabricCat: row.fabricCat,
      swatchName: row.swatchName,
      swatchHex: row.swatchHex,
      qty: row.qty,
    };
    if (onAddToCart) {
      onAddToCart(item);
    } else if (onToast) {
      onToast(`${row.prod.name} (${row.qty} шт.) добавлен в корзину`);
    }
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs & Next Project Quick Switch */}
      <div className="px-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#9C90A2]">
        <div>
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
            onClick={() => onNavigate({ page: 'projects' })}
            className="hover:text-[#3F2B46] transition"
          >
            Проекты
          </button>{' '}
          / <span className="text-[#3F2B46] font-medium">{project.title} · {detail.city}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'project', projectId: nextProject.id })}
          className="text-[12px] text-[#69576F] hover:text-[#6B3CF5] transition"
        >
          Следующий кейс: {nextProject.title} · {nextProject.city} →
        </button>
      </div>

      {/* 01 · HERO PHOTO + VENUE PASSPORT */}
      <div className="mt-5 px-[10px] grid grid-cols-1 lg:grid-cols-[830px_1fr] gap-[10px]">
        <div className="relative h-[520px] rounded-[24px] overflow-hidden bg-[#F6F4F9]">
          <img
            src={project.image}
            alt={`${project.title} · ${detail.city}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2">
            <span className="rounded-full bg-white/92 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46]">
              {project.badge} · {detail.city}
            </span>
            <span className="rounded-full bg-[#150A19]/78 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-white tabular-nums">
              {detail.seats}
            </span>
          </div>
          <div className="absolute left-5 bottom-5 rounded-full bg-[#150A19]/78 backdrop-blur px-4 py-1.5 text-[11px] text-white/95">
            Автор дизайн-проекта: <span className="font-medium">{detail.designerName}</span> · {detail.designerRole.split('«')[1] ? `«${detail.designerRole.split('«')[1]}` : detail.designerRole}
          </div>
        </div>

        {/* Venue Passport Card */}
        <div className="rounded-[24px] bg-[#F6F4F9] p-8 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-medium tracking-[0.05em] text-[#6B3CF5]">
              ПАСПОРТ ОБЪЕКТА · КЕЙС {project.num}
            </div>
            <h1 className="mt-2 text-[34px] font-medium leading-[1.15] text-[#3F2B46]">
              {project.title}
            </h1>
            <p className="mt-2.5 text-[13px] leading-[1.46] text-[#69576F]">
              {project.summary}
            </p>
          </div>

          <div className="my-5 text-[12px]">
            {[
              ['Город и площадь', `${detail.city} · ${detail.sqm}`],
              ['Посадка зала', detail.seats],
              ['Партия изделий', detail.batch],
              ['Срок производства', detail.workDays],
              ['Категория ткани', detail.fabricTier],
              ['Дизайнер интерьера', detail.designerName],
            ].map(([k, v]) => (
              <div key={k} className="hairline-t py-2.5 flex justify-between gap-4">
                <span className="text-[#9C90A2] shrink-0">{k}</span>
                <span className="font-medium text-[#3F2B46] text-right tabular-nums">{v}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleAddWholeVenueKit(true)}
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 px-5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition tabular-nums inline-flex items-center justify-center gap-2"
            >
              <Cart size={16} />
              <span>Добавить комплект этого зала в корзину ({totalKitUnits} шт.)</span>
            </button>
            <button
              type="button"
              onClick={() =>
                openManager({
                  context: `Расчёт похожего зала по кейсу «${project.title} · ${detail.city}» (${detail.seats})`,
                })
              }
              className="w-full rounded-full bg-white py-3 px-5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center justify-center gap-2"
            >
              <Telegram size={14} className="text-[#6B3CF5]" />
              <span>Обсудить похожий зал с менеджером Максимом</span>
            </button>
          </div>
        </div>
      </div>

      {/* 02 · AUTHOR OF THE PROJECT (DESIGNER + DIRECT SPEECH) */}
      <section className="mt-10 px-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start">
          {/* Designer Card */}
          <div className="rounded-[20px] bg-white p-6 flex flex-col justify-between h-full">
            <div>
              <div className="text-[10px] font-medium tracking-[0.05em] text-[#6B3CF5]">
                АВТОР ДИЗАЙН-ПРОЕКТА · ПРЯМАЯ РЕЧЬ
              </div>
              <div className="mt-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#3F2B46] text-white flex items-center justify-center text-[15px] font-medium shrink-0">
                  {detail.designerName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-[17px] font-medium text-[#3F2B46]">{detail.designerName}</div>
                  <div className="text-[12px] text-[#69576F] mt-0.5">{detail.designerRole}</div>
                </div>
              </div>
              <div className="mt-4 pt-4 hairline-t text-[12px] text-[#9C90A2]">
                {detail.designerCity}
              </div>
            </div>

            <div className="mt-6 pt-4 hairline-t space-y-2 text-[12px]">
              <div className="text-[#9C90A2]">Ключевые требования проекта:</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Каркас массив бука', 'Точное попадание в рендер', 'Easy Clean ткани', 'Единый договор с НДС'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F6F4F9] px-3 py-1 text-[11px] font-medium text-[#3F2B46]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Direct Speech: Venue Task & Operational Solution */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                КАКАЯ СТОЯЛА ЗАДАЧА ПО ЗАЛУ И КАК МЕБЕЛЬ Dizio РЕШИЛА ЕЁ В ЭКСПЛУАТАЦИИ
              </div>
              <h2 className="mt-2 text-[24px] font-medium leading-[1.28] text-[#3F2B46]">
                «Задача архитектора — чтобы посадка в открытом зале работала так же чисто и точно, как на утверждённой визуализации»
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 hairline-t pt-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#6B3CF5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />
                  01 · ЗАДАЧА ПО ЗАЛУ В ПРОЕКТЕ
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.55] text-[#3F2B46]">
                  «{detail.taskQuote}»
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#3F2B46]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3F2B46]" />
                  02 · РЕШЕНИЕ Dizio В ЭКСПЛУАТАЦИИ
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.55] text-[#69576F]">
                  «{detail.resultQuote}»
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · COMPARISON: DESIGN VISUALIZATION -> REAL SEATING IN OPEN VENUE */}
      <section className="mt-12 px-[10px]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 pb-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              ПРОЕКТ → РЕАЛЬНОСТЬ
            </div>
            <h2 className="mt-1.5 text-[28px] font-medium text-[#3F2B46]">
              Визуализация дизайн-проекта → реальная посадка в открытом зале
            </h2>
          </div>

          {/* Mode & Preset Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareMode('slider')}
              className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
                compareMode === 'slider'
                  ? 'bg-[#3F2B46] text-white'
                  : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
              }`}
            >
              Интерактивный слайдер
            </button>
            <button
              type="button"
              onClick={() => setCompareMode('side-by-side')}
              className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
                compareMode === 'side-by-side'
                  ? 'bg-[#3F2B46] text-white'
                  : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
              }`}
            >
              Два кадра рядом
            </button>
          </div>
        </div>

        {compareMode === 'slider' ? (
          <div className="rounded-[24px] bg-[#F6F4F9] p-4">
            <div className="relative h-[460px] w-full rounded-[18px] overflow-hidden select-none bg-[#150A19]">
              {/* Base Layer: Real Open Hall */}
              <img
                src={detail.realImg}
                alt="Реальная посадка в открытом зале"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Left Clipped Layer: Architectural Visualization */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <img
                  src={detail.renderImg}
                  alt="3D-визуализация дизайн-проекта"
                  className="w-full h-full object-cover saturate-[0.55] contrast-[1.06] brightness-[1.03]"
                />
                {/* Subtle CAD Render Grid Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.28) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                />
              </div>

              {/* Vertical Divider Handle */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.45)]"
                style={{ left: `${splitPct}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#3F2B46] shadow-lg flex items-center justify-center">
                  <FlipHorizontal size={17} />
                </div>
              </div>

              {/* Labels */}
              <span className="absolute left-4 top-4 rounded-full bg-[#150A19]/80 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-white">
                01 · Визуализация дизайн-проекта (3D-рендер)
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-white/92 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46]">
                02 · Реальная посадка в открытом зале
              </span>

              {/* Full-area accessible range input */}
              <input
                type="range"
                min="8"
                max="92"
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label="Сравнение визуализации дизайн-проекта и реального зала"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            {/* Bottom Caption & Quick Presets */}
            <div className="mt-3.5 px-2 flex flex-wrap items-center justify-between gap-4 text-[12px]">
              <div className="text-[#69576F]">
                Потяните ползунок влево или вправо, чтобы сверить геометрию посадки, оттенок массива бука и посадку ткани
              </div>
              <div className="flex items-center gap-2">
                {[
                  ['Визуализация', 84],
                  ['50 / 50', 50],
                  ['Реальный зал', 16],
                ].map(([lbl, val]) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setSplitPct(val)}
                    className="rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition"
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px]">
            <div className="rounded-[24px] bg-[#F6F4F9] p-4">
              <div className="relative h-[360px] rounded-[18px] overflow-hidden bg-[#150A19]">
                <img
                  src={detail.renderImg}
                  alt="3D-визуализация дизайн-проекта"
                  className="w-full h-full object-cover saturate-[0.55] contrast-[1.06]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#150A19]/80 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-white">
                  01 · Визуализация дизайн-проекта
                </span>
              </div>
              <div className="mt-3 px-2 text-[12px] text-[#69576F]">{detail.renderCaption}</div>
            </div>

            <div className="rounded-[24px] bg-[#F6F4F9] p-4">
              <div className="relative h-[360px] rounded-[18px] overflow-hidden bg-white">
                <img
                  src={detail.realImg}
                  alt="Реальная посадка в открытом зале"
                  className="w-full h-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/92 backdrop-blur px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46]">
                  02 · Реальная посадка в открытом зале
                </span>
              </div>
              <div className="mt-3 px-2 text-[12px] text-[#3F2B46] font-medium">{detail.realCaption}</div>
            </div>
          </div>
        )}
      </section>

      {/* 04 · EMBEDDED 15-SECOND VIDEO REVIEW FROM THIS VENUE */}
      <section className="mt-10 px-[10px]">
        <div className="rounded-[24px] bg-[#3F2B46] p-6 lg:p-8 text-white grid grid-cols-1 lg:grid-cols-[540px_1fr] gap-8 items-center">
          {/* Embedded 15s Video Stage */}
          <div
            onClick={() => setIsPlayingVideo((v) => !v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsPlayingVideo((v) => !v);
              }
            }}
            className="group relative h-[300px] rounded-[18px] overflow-hidden bg-[#150A19] cursor-pointer"
          >
            <img
              src={project.image}
              alt={`Видеоотзыв из зала ${project.title}`}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isPlayingVideo ? 'scale-[1.05] brightness-90' : 'brightness-80 group-hover:scale-[1.03]'
              }`}
            />

            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-full bg-[#150A19]/80 backdrop-blur px-3 py-1 text-[10px] font-medium text-white flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isPlayingVideo ? 'bg-[#6B3CF5] animate-pulse' : 'bg-white/70'}`} />
                ВИДЕООТЗЫВ ИЗ ЗАЛА · 0:15
              </span>
            </div>

            {/* Play / Pause Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white/95 text-[#3F2B46] flex items-center justify-center text-[14px] font-semibold shadow-xl group-hover:scale-105 transition">
                {isPlayingVideo ? '❚❚' : <Play size={20} />}
              </span>
            </div>

            {/* Bottom Progress & Timecode */}
            <div className="absolute inset-x-4 bottom-4">
              <div className="flex items-center justify-between text-[11px] text-white/90 mb-1.5 tabular-nums">
                <span>{isPlayingVideo ? 'Воспроизведение живой записи из зала' : 'Нажмите для просмотра 15-секундного обзора'}</span>
                <span>
                  0:{String(videoSec).padStart(2, '0')} / 0:{detail.videoDurationSec}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full bg-[#6B3CF5] transition-all duration-500"
                  style={{ width: `${(videoSec / detail.videoDurationSec) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Quote & Operational Proof */}
          <div className="flex flex-col justify-between gap-5">
            <div>
              <div className="text-[10px] font-medium tracking-[0.05em] text-[#D3CED6]/75">
                15-СЕКУНДНЫЙ ВИДЕООТЗЫВ ПОСЛЕ ОТКРЫТИЯ · ЭКСПЛУАТАЦИЯ ЗАЛА
              </div>
              <p className="mt-3 text-[21px] font-medium leading-[1.35] text-white">
                {detail.videoQuote}
              </p>
            </div>

            <div className="border-t border-white/15 pt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[14px] font-medium text-white">{detail.videoSpeaker}</div>
                <div className="text-[12px] text-[#D3CED6]/80 mt-0.5">{detail.videoTenure}</div>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingVideo((v) => !v)}
                className="rounded-full bg-white/12 px-5 py-2.5 text-[12px] font-medium text-white hover:bg-white/20 transition"
              >
                {isPlayingVideo ? 'Пауза' : 'Смотреть 15 сек ▶'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · DIZIO FURNITURE IN THIS PROJECT + 1-CLICK ADD HALL KIT TO CART */}
      <section className="mt-14 hairline-t pt-10 px-[10px]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 pb-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              СПЕЦИФИКАЦИЯ ОБЪЕКТА · СЕРИЙНЫЕ МОДЕЛИ Dizio
            </div>
            <h2 className="mt-1.5 text-[28px] font-medium text-[#3F2B46]">
              Мебель Dizio в этом проекте
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] text-[#9C90A2]">Итого комплект зала ({totalKitUnits} шт. с НДС 20%)</div>
              <div className="text-[18px] font-semibold text-[#3F2B46] tabular-nums">
                {formatRub(totalKitSum)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleAddWholeVenueKit(true)}
              className="rounded-full bg-[#6B3CF5] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center gap-2"
            >
              <Cart size={16} />
              <span>Добавить комплект этого зала в корзину</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {kitRows.map((row) => (
            <div
              key={row.prod.id}
              onClick={() => onNavigate({ page: 'product', productId: row.prod.id })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate({ page: 'product', productId: row.prod.id });
                }
              }}
              className="group rounded-[24px] bg-[#F6F4F9] p-6 flex flex-col justify-between text-left cursor-pointer hover:bg-[#EFEBF5] transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#3F2B46] tabular-nums">
                  {row.qty} шт. в зале
                </span>
                <span className="text-[11px] text-[#9C90A2] tabular-nums">
                  {row.prod.sku} · {row.fabricCat} кат.
                </span>
              </div>

              <div className="my-5 h-[190px] flex items-center justify-center">
                <img
                  src={row.prod.image}
                  alt={row.prod.name}
                  className="w-[180px] h-[180px] object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[16px] font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] transition">
                    {row.prod.name}
                  </span>
                  <span className="text-[14px] font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(row.unitPrice)} / шт.
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-[12px] text-[#69576F]">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: row.swatchHex }}
                  />
                  <span className="truncate">{row.swatchName}</span>
                </div>

                <div className="mt-4 pt-3.5 hairline-t flex items-center justify-between gap-3">
                  <div className="text-[12px] text-[#9C90A2] tabular-nums">
                    Партия: <span className="font-medium text-[#3F2B46]">{formatRub(row.lineTotal)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleAddSingleModel(e, row)}
                    className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition tabular-nums"
                  >
                    + В корзину ({row.qty} шт.)
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
