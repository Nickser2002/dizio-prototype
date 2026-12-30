// Перекрашенные первые ракурсы для миниатюр каталога (Dizio).
// Файл создаёт /workspace/dizio-recolor-mass/armchairs/build-images.py, вручную не править.
// frames: индекс цвета (0..3, порядок swatches в dizioData.js) -> путь к изображению.
// sourceIdx: индекс цвета, который совпадает с исходным фото (null, если ни один не совпадает).
// Открытая карточка товара этот маппинг не использует: там всегда исходные фото.
export const RECOLOR_FIRST_ANGLE = {
  'allen': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/allen/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/allen/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/allen/4-molochnyy.jpg',
    },
  },
  'bali': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/bali/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/bali/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/bali/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/bali/4-temnyy-grafit.jpg',
    },
  },
  'classic-ov': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/classic-ov/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/classic-ov/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/classic-ov/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/classic-ov/4-chernyy-matovyy.jpg',
    },
  },
  'divan-biznes': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-biznes/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/divan-biznes/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-biznes/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-biznes/4-grafit.jpg',
    },
  },
  'divan-biznes-nyu': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-biznes-nyu/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/divan-biznes-nyu/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-biznes-nyu/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-biznes-nyu/4-grafit.jpg',
    },
  },
  'divan-crug': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-crug/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-crug/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-crug/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-crug/4-temnyy-grafit.jpg',
    },
  },
  'divan-d26': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/divan-d26/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-d26/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/divan-d26/4-teplyy-orekh.jpg',
    },
  },
  'divan-duplet': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-duplet/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-duplet/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-duplet/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-duplet/4-temnyy-grafit.jpg',
    },
  },
  'divan-froza': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-froza/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-froza/2-temnyy-grafit.jpg',
      2: './images/catalog-recolor/divan-froza/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-froza/4-teplyy-orekh.jpg',
    },
  },
  'divan-garda-s-ekranom': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-garda-s-ekranom/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-garda-s-ekranom/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-garda-s-ekranom/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-garda-s-ekranom/4-temnyy-grafit.jpg',
    },
  },
  'divan-golf': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-golf/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/divan-golf/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-golf/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-golf/4-grafit.jpg',
    },
  },
  'divan-khenk': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-khenk/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-khenk/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-khenk/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-khenk/4-temnyy-grafit.jpg',
    },
  },
  'divan-kudri': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-kudri/1-glubokiy-siniy.jpg',
      1: './images/catalog-recolor/divan-kudri/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-kudri/3-olivkovyy.jpg',
      3: './images/catalog-recolor/divan-kudri/4-temnyy-grafit.jpg',
    },
  },
  'divan-lineynyy': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-lineynyy/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-lineynyy/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-lineynyy/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-lineynyy/4-temnyy-grafit.jpg',
    },
  },
  'divan-mello': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/divan-mello/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-mello/3-olivkovyy.jpg',
      3: './images/catalog-recolor/divan-mello/4-temnyy-grafit.jpg',
    },
  },
  'divan-neo': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-neo/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-neo/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-neo/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-neo/4-temnyy-grafit.jpg',
    },
  },
  'divan-oregon': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-oregon/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/divan-oregon/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-oregon/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-oregon/4-grafit.jpg',
    },
  },
  'divan-pong': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-pong/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-pong/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-pong/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-pong/4-temnyy-grafit.jpg',
    },
  },
  'divan-prit': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-prit/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-prit/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-prit/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-prit/4-temnyy-grafit.jpg',
    },
  },
  'divan-prosto': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-prosto/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-prosto/2-temnyy-grafit.jpg',
      2: './images/catalog-recolor/divan-prosto/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-prosto/4-teplyy-orekh.jpg',
    },
  },
  'divan-steyt-gross': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-steyt-gross/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/divan-steyt-gross/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/divan-steyt-gross/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/divan-steyt-gross/4-grafit.jpg',
    },
  },
  'divan-strayp': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/divan-strayp/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-strayp/3-olivkovyy.jpg',
      3: './images/catalog-recolor/divan-strayp/4-temnyy-grafit.jpg',
    },
  },
  'divan-zhemchuzhina': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/divan-zhemchuzhina/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/divan-zhemchuzhina/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/divan-zhemchuzhina/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/divan-zhemchuzhina/4-temnyy-grafit.jpg',
    },
  },
  'dolce': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/dolce/2-pesok.jpg',
      2: './images/catalog-recolor/dolce/3-seryy.jpg',
      3: './images/catalog-recolor/dolce/4-antratsit.jpg',
    },
  },
  'felini': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/felini/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/felini/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/felini/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/felini/4-temnyy-grafit.jpg',
    },
  },
  'golum': {
    sourceIdx: 2,
    frames: {
      0: './images/catalog-recolor/golum/1-pesok.jpg',
      1: './images/catalog-recolor/golum/2-seryy.jpg',
      3: './images/catalog-recolor/golum/4-antratsit.jpg',
    },
  },
  'hank': {
    sourceIdx: 3,
    frames: {
      0: './images/catalog-recolor/hank/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/hank/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/hank/3-glubokiy-siniy.jpg',
    },
  },
  'kreslo-dash': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-dash/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/kreslo-dash/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/kreslo-dash/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/kreslo-dash/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-dzhenks': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-dzhenks/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-dzhenks/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-dzhenks/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-dzhenks/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-kapuchino': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-kapuchino/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-kapuchino/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-kapuchino/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-kapuchino/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-konnor': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-konnor/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-konnor/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-konnor/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-konnor/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-kub': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-kub/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-kub/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-kub/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-kub/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-kvadr': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-kvadr/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-kvadr/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-kvadr/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-kvadr/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-lord': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-lord/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-lord/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-lord/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-lord/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-prit': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/kreslo-prit/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-prit/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-prit/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/kreslo-prit/4-temnyy-grafit.jpg',
    },
  },
  'kreslo-toko': {
    sourceIdx: 3,
    frames: {
      0: './images/catalog-recolor/kreslo-toko/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/kreslo-toko/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/kreslo-toko/3-glubokiy-siniy.jpg',
    },
  },
  'lilia': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/lilia/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/lilia/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/lilia/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/lilia/4-temnyy-grafit.jpg',
    },
  },
  'medison': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/medison/1-latun-zoloto.jpg',
      1: './images/catalog-recolor/medison/2-svetlyy-dub.jpg',
      2: './images/catalog-recolor/medison/3-chernyy-muar.jpg',
      3: './images/catalog-recolor/medison/4-seryy-grafit.jpg',
    },
  },
  'monti': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/monti/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/monti/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/monti/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/monti/4-temnyy-grafit.jpg',
    },
  },
  'orbis': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/orbis/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/orbis/3-olivkovyy.jpg',
      3: './images/catalog-recolor/orbis/4-temnyy-grafit.jpg',
    },
  },
  'oskol': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/oskol/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/oskol/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/oskol/4-temnyy-grafit.jpg',
    },
  },
  'polukreslo-fendi': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/polukreslo-fendi/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/polukreslo-fendi/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/polukreslo-fendi/4-temnyy-grafit.jpg',
    },
  },
  'polukreslo-ostin': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/polukreslo-ostin/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/polukreslo-ostin/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/polukreslo-ostin/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/polukreslo-ostin/4-temnyy-grafit.jpg',
    },
  },
  'pong': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/pong/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/pong/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/pong/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/pong/4-temnyy-grafit.jpg',
    },
  },
  'portofino': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/portofino/2-seryy.jpg',
      2: './images/catalog-recolor/portofino/3-olivkovyy.jpg',
      3: './images/catalog-recolor/portofino/4-antratsit.jpg',
    },
  },
  'rikko': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/rikko/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/rikko/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/rikko/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/rikko/4-temnyy-grafit.jpg',
    },
  },
  'rockwell': {
    sourceIdx: 3,
    frames: {
      0: './images/catalog-recolor/rockwell/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/rockwell/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/rockwell/3-temnyy-grafit.jpg',
    },
  },
  'savit': {
    sourceIdx: 3,
    frames: {
      0: './images/catalog-recolor/savit/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/savit/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/savit/3-glubokiy-siniy.jpg',
    },
  },
  'sona': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/sona/1-temnyy-grafit.jpg',
      1: './images/catalog-recolor/sona/2-dub-naturalnyy.jpg',
      2: './images/catalog-recolor/sona/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/sona/4-temnyy-grafit.jpg',
    },
  },
  'stol-fud-kort': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-fud-kort/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-fud-kort/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-fud-kort/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-fud-kort/4-chernyy-matovyy.jpg',
    },
  },
  'stol-klassik-kr': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stol-klassik-kr/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-klassik-kr/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-klassik-kr/4-chernyy-matovyy.jpg',
    },
  },
  'stol-klassik-kv': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stol-klassik-kv/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-klassik-kv/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-klassik-kv/4-chernyy-matovyy.jpg',
    },
  },
  'stol-krak': {
    sourceIdx: 1,
    frames: {
      0: './images/catalog-recolor/stol-krak/1-belyy-matovyy.jpg',
      2: './images/catalog-recolor/stol-krak/3-naturalnyy-dub.jpg',
      3: './images/catalog-recolor/stol-krak/4-teplyy-orekh.jpg',
    },
  },
  'stol-loft-tu': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-loft-tu/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-loft-tu/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-loft-tu/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-loft-tu/4-chernyy-matovyy.jpg',
    },
  },
  'stol-ma-07': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-ma-07/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-ma-07/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-ma-07/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-ma-07/4-chernyy-matovyy.jpg',
    },
  },
  'stol-poster': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stol-poster/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-poster/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-poster/4-chernyy-matovyy.jpg',
    },
  },
  'stol-rokki': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-rokki/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-rokki/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-rokki/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-rokki/4-chernyy-matovyy.jpg',
    },
  },
  'stol-simba': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-simba/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-simba/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-simba/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-simba/4-chernyy-matovyy.jpg',
    },
  },
  'stol-vostrikova': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stol-vostrikova/1-naturalnyy-dub.jpg',
      1: './images/catalog-recolor/stol-vostrikova/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stol-vostrikova/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stol-vostrikova/4-chernyy-matovyy.jpg',
    },
  },
  'stul-dark': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stul-dark/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stul-dark/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/stul-dark/4-grafit.jpg',
    },
  },
  'stul-gabana': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-gabana/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-gabana/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-gabana/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-gabana/4-temnyy-grafit.jpg',
    },
  },
  'stul-konsberg': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stul-konsberg/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-konsberg/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-konsberg/4-temnyy-grafit.jpg',
    },
  },
  'stul-krossbek': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-krossbek/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/stul-krossbek/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stul-krossbek/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stul-krossbek/4-temnyy-grafit.jpg',
    },
  },
  'stul-kyavari': {
    sourceIdx: 0,
    frames: {
      1: './images/catalog-recolor/stul-kyavari/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-kyavari/3-seryy-grafit.jpg',
      3: './images/catalog-recolor/stul-kyavari/4-temnyy-grafit.jpg',
    },
  },
  'stul-napoleon': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-napoleon/1-molochnyy.jpg',
      1: './images/catalog-recolor/stul-napoleon/2-dub-naturalnyy.jpg',
      2: './images/catalog-recolor/stul-napoleon/3-teplyy-orekh.jpg',
      3: './images/catalog-recolor/stul-napoleon/4-temnyy-grafit.jpg',
    },
  },
  'stul-roza': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-roza/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-roza/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-roza/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-roza/4-temnyy-grafit.jpg',
    },
  },
  'stul-safir': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-safir/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-safir/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-safir/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-safir/4-temnyy-grafit.jpg',
    },
  },
  'stul-taker': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-taker/1-dub-naturalnyy.jpg',
      1: './images/catalog-recolor/stul-taker/2-teplyy-orekh.jpg',
      2: './images/catalog-recolor/stul-taker/3-temnyy-grafit.jpg',
      3: './images/catalog-recolor/stul-taker/4-temnyy-grafit.jpg',
    },
  },
  'stul-toliks-barnyy': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-toliks-barnyy/1-chernyy-muar.jpg',
      1: './images/catalog-recolor/stul-toliks-barnyy/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-toliks-barnyy/3-molochnyy.jpg',
      3: './images/catalog-recolor/stul-toliks-barnyy/4-teplyy-orekh.jpg',
    },
  },
  'stul-toliks-s-loktyami': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-toliks-s-loktyami/1-chernyy-muar.jpg',
      1: './images/catalog-recolor/stul-toliks-s-loktyami/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-toliks-s-loktyami/3-molochnyy.jpg',
      3: './images/catalog-recolor/stul-toliks-s-loktyami/4-teplyy-orekh.jpg',
    },
  },
  'stul-toni': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-toni/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-toni/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-toni/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-toni/4-temnyy-grafit.jpg',
    },
  },
  'stul-tyulpan': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-tyulpan/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-tyulpan/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-tyulpan/3-glubokiy-siniy.jpg',
      3: './images/catalog-recolor/stul-tyulpan/4-temnyy-grafit.jpg',
    },
  },
  'stul-vente': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/stul-vente/1-svetlyy-ton.jpg',
      1: './images/catalog-recolor/stul-vente/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/stul-vente/3-shalfey-khvoya.jpg',
      3: './images/catalog-recolor/stul-vente/4-temnyy-grafit.jpg',
    },
  },
  'teo': {
    sourceIdx: null,
    frames: {
      0: './images/catalog-recolor/teo/1-pesok.jpg',
      1: './images/catalog-recolor/teo/2-bazovyy-seryy.jpg',
      2: './images/catalog-recolor/teo/3-olivkovyy.jpg',
      3: './images/catalog-recolor/teo/4-antratsit.jpg',
    },
  },
};

export function getRecolorEntry(productId) {
  return RECOLOR_FIRST_ANGLE[productId] || null;
}
