# Отчёт по перекраске первого ракурса стульев Dizio

- Задачи: GitHub Issue #5 (проба на `stul-konsberg` и `bali`) и GitHub Issue #7 (остальные 17 активных стульев из `recolor/chairs/manifest.json`)
- Ветка: `agy/chairs-recolor` (от `origin/recolor/chairs-src` со слиянием коммита `68b23d5`)
- Инструмент генерации: встроенный субагент Antigravity `image-generator` (модель `gemini-nano-banana-3`, режим редактирования исходного фото `ImagePaths` + `AspectRatio: 1:1`, без программной перекраски)
- Формат выхода: полноразмерные файлы без перекодирования в `recolor/chairs/out-full/<slug>/` и WebP (качество 82, без апскейла/растягивания, размер 1024×1024 допустим по условию Issue #7) в `recolor/chairs/out/<slug>/`
- Объём: 19 активных стульев × 4 цвета = 76 кадров (из них 4 копии исходников при `isSourceColor: true` и 72 сгенерированных кадра: 38 обивка и 34 каркас). Исключены по манифесту: `stul-topas`, `stul-flay` (`generate: false`).

## Сводная таблица (товар × цвет)

Замеры цвета выполнены по медиане в пространстве CIE L*a*b* (D65) на ровных освещённых участках перекрашенной части (обивки или каркаса) без бликов и глубоких теней:

| Товар | Цвет (кружок) | Целевой hex | Файл WebP (`recolor/chairs/out/...`) | Полноразмер (`recolor/chairs/out-full/...`) | Модель / источник | Фактический размер | Замеренный hex | ΔE2000 | Итог |
|---|---|---|---|---|---|---|---|---|---|
| Стул Тео (`teo`) | 1 Светлый песок | `#D8CCB8` | `teo/1-pesok.webp` | `teo/1-pesok.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#D7C7B8` | 3,54 | годится |
| Стул Тео (`teo`) | 2 Базовый серый | `#7A7B82` | `teo/2-bazovyy-seryy.webp` | `teo/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#6E736D` | 9,08 | годится |
| Стул Тео (`teo`) | 3 Хвойный оливковый | `#37452C` | `teo/3-olivkovyy.webp` | `teo/3-olivkovyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#373B2B` | 6,45 | годится |
| Стул Тео (`teo`) | 4 Антрацит | `#3B3A40` | `teo/4-antratsit.webp` | `teo/4-antratsit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#312E34` | 3,94 | годится |
| Стул Бали (`bali`) | 1 Светлый тон | `#D4CEC5` | `bali/1-svetlyy-ton.webp` | `bali/1-svetlyy-ton.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#948D82` | 18,46 | сомнительно |
| Стул Бали (`bali`) | 2 Базовый серый | `#6E7664` | `bali/2-bazovyy-seryy.webp` | `bali/2-bazovyy-seryy.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#4E5143` | 13,50 | сомнительно |
| Стул Бали (`bali`) | 3 Глубокий синий | `#5C6470` | `bali/3-glubokiy-siniy.webp` | `bali/3-glubokiy-siniy.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#333940` | 15,00 | сомнительно |
| Стул Бали (`bali`) | 4 Тёмный графит | `#323033` | `bali/4-temnyy-grafit.webp` | `bali/4-temnyy-grafit.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#262828` | 4,83 | годится |
| Стул Монти (`monti`) | 1 Дуб натуральный | `#C59E74` | `monti/1-dub-naturalnyy.webp` | `monti/1-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#C99468` | 4,48 | годится |
| Стул Монти (`monti`) | 2 Тёплый орех | `#7C5338` | `monti/2-teplyy-orekh.webp` | `monti/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#6D4736` | 5,66 | годится |
| Стул Монти (`monti`) | 3 Тёмный графит | `#463227` | `monti/3-temnyy-grafit.webp` | `monti/3-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#4A3731` | 3,06 | годится |
| Стул Монти (`monti`) | 4 Тёмный графит | `#262423` | `monti/4-temnyy-grafit.webp` | `monti/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#352E2C` | 4,87 | годится |
| Стул Тюльпан (`stul-tyulpan`) | 1 Светлый тон | `#D4CEC5` | `stul-tyulpan/1-svetlyy-ton.webp` | `stul-tyulpan/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#D1C0AC` | 6,39 | годится |
| Стул Тюльпан (`stul-tyulpan`) | 2 Базовый серый | `#6E7664` | `stul-tyulpan/2-bazovyy-seryy.webp` | `stul-tyulpan/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#807D64` | 6,59 | годится |
| Стул Тюльпан (`stul-tyulpan`) | 3 Глубокий синий | `#5C6470` | `stul-tyulpan/3-glubokiy-siniy.webp` | `stul-tyulpan/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#66666C` | 4,74 | годится |
| Стул Тюльпан (`stul-tyulpan`) | 4 Тёмный графит | `#323033` | `stul-tyulpan/4-temnyy-grafit.webp` | `stul-tyulpan/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#413A39` | 5,02 | годится |
| Стул Роквелл (`rockwell`) | 1 Дуб натуральный | `#C59E74` | `rockwell/1-dub-naturalnyy.webp` | `rockwell/1-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#CDA985` | 3,50 | годится |
| Стул Роквелл (`rockwell`) | 2 Тёплый орех | `#7C5338` | `rockwell/2-teplyy-orekh.webp` | `rockwell/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#694029` | 6,61 | годится |
| Стул Роквелл (`rockwell`) | 3 Тёмный графит | `#463227` | `rockwell/3-temnyy-grafit.webp` | `rockwell/3-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#452F23` | 1,18 | годится |
| Стул Роквелл (`rockwell`) | 4 Тёмный графит | `#262423` | `rockwell/4-temnyy-grafit.webp` | `rockwell/4-temnyy-grafit.jpg` | Копия исходника (`src/rockwell.jpg`) | 1200×1200 | `#22231E` | 3,89 | годится |
| Стул Сафир (`stul-safir`) | 1 Светлый тон | `#D4CEC5` | `stul-safir/1-svetlyy-ton.webp` | `stul-safir/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#B4B1AA` | 7,75 | годится |
| Стул Сафир (`stul-safir`) | 2 Базовый серый | `#6E7664` | `stul-safir/2-bazovyy-seryy.webp` | `stul-safir/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#68766E` | 4,83 | годится |
| Стул Сафир (`stul-safir`) | 3 Глубокий синий | `#5C6470` | `stul-safir/3-glubokiy-siniy.webp` | `stul-safir/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#586471` | 1,98 | годится |
| Стул Сафир (`stul-safir`) | 4 Тёмный графит | `#323033` | `stul-safir/4-temnyy-grafit.webp` | `stul-safir/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3D3E43` | 4,91 | годится |
| Стул Тони (`stul-toni`) | 1 Светлый тон | `#D4CEC5` | `stul-toni/1-svetlyy-ton.webp` | `stul-toni/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#C1BBB1` | 4,90 | годится |
| Стул Тони (`stul-toni`) | 2 Базовый серый | `#6E7664` | `stul-toni/2-bazovyy-seryy.webp` | `stul-toni/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#76786B` | 3,87 | годится |
| Стул Тони (`stul-toni`) | 3 Глубокий синий | `#5C6470` | `stul-toni/3-glubokiy-siniy.webp` | `stul-toni/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#545964` | 3,92 | годится |
| Стул Тони (`stul-toni`) | 4 Тёмный графит | `#323033` | `stul-toni/4-temnyy-grafit.webp` | `stul-toni/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#313134` | 1,52 | годится |
| Стул Консберг (`stul-konsberg`) | 1 Светлый тон | `#D4CEC5` | `stul-konsberg/1-svetlyy-ton.webp` | `stul-konsberg/1-svetlyy-ton.jpg` | Копия исходника (`src/stul-konsberg.jpg`) | 1200×1200 | `#C4BDB2` | 4,33 | годится |
| Стул Консберг (`stul-konsberg`) | 2 Базовый серый | `#6E7664` | `stul-konsberg/2-bazovyy-seryy.webp` | `stul-konsberg/2-bazovyy-seryy.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#767868` | 3,21 | годится |
| Стул Консберг (`stul-konsberg`) | 3 Глубокий синий | `#5C6470` | `stul-konsberg/3-glubokiy-siniy.webp` | `stul-konsberg/3-glubokiy-siniy.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#545862` | 4,42 | годится |
| Стул Консберг (`stul-konsberg`) | 4 Тёмный графит | `#323033` | `stul-konsberg/4-temnyy-grafit.webp` | `stul-konsberg/4-temnyy-grafit.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3C393D` | 3,11 | годится |
| Стул Кроссбэк (`stul-krossbek`) | 1 Дуб натуральный | `#C59E74` | `stul-krossbek/1-dub-naturalnyy.webp` | `stul-krossbek/1-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#D29A68` | 4,49 | годится |
| Стул Кроссбэк (`stul-krossbek`) | 2 Тёплый орех | `#7C5338` | `stul-krossbek/2-teplyy-orekh.webp` | `stul-krossbek/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#7E482D` | 4,71 | годится |
| Стул Кроссбэк (`stul-krossbek`) | 3 Тёмный графит | `#463227` | `stul-krossbek/3-temnyy-grafit.webp` | `stul-krossbek/3-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#4F342B` | 3,72 | годится |
| Стул Кроссбэк (`stul-krossbek`) | 4 Тёмный графит | `#262423` | `stul-krossbek/4-temnyy-grafit.webp` | `stul-krossbek/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3F3A37` | 7,39 | годится |
| Стул Такер (`stul-taker`) | 1 Дуб натуральный | `#C59E74` | `stul-taker/1-dub-naturalnyy.webp` | `stul-taker/1-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#C99267` | 5,26 | годится |
| Стул Такер (`stul-taker`) | 2 Тёплый орех | `#7C5338` | `stul-taker/2-teplyy-orekh.webp` | `stul-taker/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#8D5A3E` | 4,51 | годится |
| Стул Такер (`stul-taker`) | 3 Тёмный графит | `#463227` | `stul-taker/3-temnyy-grafit.webp` | `stul-taker/3-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#453A38` | 6,51 | годится |
| Стул Такер (`stul-taker`) | 4 Тёмный графит | `#262423` | `stul-taker/4-temnyy-grafit.webp` | `stul-taker/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#302E2F` | 3,47 | годится |
| Стул Толикс с локтями (`stul-toliks-s-loktyami`) | 1 Чёрный муар | `#262629` | `stul-toliks-s-loktyami/1-chernyy-muar.webp` | `stul-toliks-s-loktyami/1-chernyy-muar.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3A393B` | 6,15 | годится |
| Стул Толикс с локтями (`stul-toliks-s-loktyami`) | 2 Базовый серый | `#7C8087` | `stul-toliks-s-loktyami/2-bazovyy-seryy.webp` | `stul-toliks-s-loktyami/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#787E7F` | 4,36 | годится |
| Стул Толикс с локтями (`stul-toliks-s-loktyami`) | 3 Молочный | `#E6E4E0` | `stul-toliks-s-loktyami/3-molochnyy.webp` | `stul-toliks-s-loktyami/3-molochnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#E5E1DB` | 1,42 | годится |
| Стул Толикс с локтями (`stul-toliks-s-loktyami`) | 4 Тёплый орех | `#8B3A2B` | `stul-toliks-s-loktyami/4-teplyy-orekh.webp` | `stul-toliks-s-loktyami/4-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#844235` | 3,19 | годится |
| Стул Дарк (`stul-dark`) | 1 Тёмный графит | `#2F2C2B` | `stul-dark/1-temnyy-grafit.webp` | `stul-dark/1-temnyy-grafit.jpg` | Копия исходника (`src/stul-dark.jpg`) | 1200×1200 | `#292927` | 2,60 | годится |
| Стул Дарк (`stul-dark`) | 2 Тёплый орех | `#6B4433` | `stul-dark/2-teplyy-orekh.webp` | `stul-dark/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#7F4E3B` | 5,03 | годится |
| Стул Дарк (`stul-dark`) | 3 Тёплый орех | `#A9896C` | `stul-dark/3-teplyy-orekh.webp` | `stul-dark/3-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) (попытка 2, осветление) | 1024×1024 | `#A26F4D` | 9,74 | годится |
| Стул Дарк (`stul-dark`) | 4 Графит | `#4A5248` | `stul-dark/4-grafit.webp` | `stul-dark/4-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#555851` | 4,17 | годится |
| Стул Наполеон (`stul-napoleon`) | 1 Молочный | `#F0EEE9` | `stul-napoleon/1-molochnyy.webp` | `stul-napoleon/1-molochnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#F0ECE6` | 1,09 | годится |
| Стул Наполеон (`stul-napoleon`) | 2 Дуб натуральный | `#C59E74` | `stul-napoleon/2-dub-naturalnyy.webp` | `stul-napoleon/2-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#CD9E79` | 3,30 | годится |
| Стул Наполеон (`stul-napoleon`) | 3 Тёплый орех | `#6E4A32` | `stul-napoleon/3-teplyy-orekh.webp` | `stul-napoleon/3-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#855843` | 6,60 | годится |
| Стул Наполеон (`stul-napoleon`) | 4 Тёмный графит | `#2B2624` | `stul-napoleon/4-temnyy-grafit.webp` | `stul-napoleon/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#464245` | 9,55 | годится |
| Стул Рикко (`rikko`) | 1 Дуб натуральный | `#C59E74` | `rikko/1-dub-naturalnyy.webp` | `rikko/1-dub-naturalnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#D19D73` | 3,83 | годится |
| Стул Рикко (`rikko`) | 2 Тёплый орех | `#7C5338` | `rikko/2-teplyy-orekh.webp` | `rikko/2-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#91593F` | 5,56 | годится |
| Стул Рикко (`rikko`) | 3 Тёмный графит | `#463227` | `rikko/3-temnyy-grafit.webp` | `rikko/3-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#443D3B` | 8,28 | годится |
| Стул Рикко (`rikko`) | 4 Тёмный графит | `#262423` | `rikko/4-temnyy-grafit.webp` | `rikko/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3D3432` | 6,91 | годится |
| Стул Роза (`stul-roza`) | 1 Светлый тон | `#D4CEC5` | `stul-roza/1-svetlyy-ton.webp` | `stul-roza/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#C0B5AF` | 6,90 | годится |
| Стул Роза (`stul-roza`) | 2 Базовый серый | `#6E7664` | `stul-roza/2-bazovyy-seryy.webp` | `stul-roza/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#7C7C72` | 6,43 | годится |
| Стул Роза (`stul-roza`) | 3 Глубокий синий | `#5C6470` | `stul-roza/3-glubokiy-siniy.webp` | `stul-roza/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#646674` | 3,70 | годится |
| Стул Роза (`stul-roza`) | 4 Тёмный графит | `#323033` | `stul-roza/4-temnyy-grafit.webp` | `stul-roza/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#403B41` | 4,70 | годится |
| Стул Кьявари (`stul-kyavari`) | 1 Молочный | `#EAECEF` | `stul-kyavari/1-molochnyy.webp` | `stul-kyavari/1-molochnyy.jpg` | Копия исходника (`src/stul-kyavari.jpg`) | 1200×1200 | `#F5F3F9` | 2,89 | годится |
| Стул Кьявари (`stul-kyavari`) | 2 Базовый серый | `#D6C4A8` | `stul-kyavari/2-bazovyy-seryy.webp` | `stul-kyavari/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#9B9D8F` | 15,07 | сомнительно |
| Стул Кьявари (`stul-kyavari`) | 3 Серый графит | `#8C8F96` | `stul-kyavari/3-seryy-grafit.webp` | `stul-kyavari/3-seryy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#94949E` | 2,92 | годится |
| Стул Кьявари (`stul-kyavari`) | 4 Тёмный графит | `#2B2B2E` | `stul-kyavari/4-temnyy-grafit.webp` | `stul-kyavari/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#403E44` | 6,68 | годится |
| Стул Толикс барный (`stul-toliks-barnyy`) | 1 Чёрный муар | `#262629` | `stul-toliks-barnyy/1-chernyy-muar.webp` | `stul-toliks-barnyy/1-chernyy-muar.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3A383D` | 6,20 | годится |
| Стул Толикс барный (`stul-toliks-barnyy`) | 2 Базовый серый | `#7C8087` | `stul-toliks-barnyy/2-bazovyy-seryy.webp` | `stul-toliks-barnyy/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#85888E` | 2,94 | годится |
| Стул Толикс барный (`stul-toliks-barnyy`) | 3 Молочный | `#E6E4E0` | `stul-toliks-barnyy/3-molochnyy.webp` | `stul-toliks-barnyy/3-molochnyy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#E3E0DA` | 1,51 | годится |
| Стул Толикс барный (`stul-toliks-barnyy`) | 4 Тёплый орех | `#8B3A2B` | `stul-toliks-barnyy/4-teplyy-orekh.webp` | `stul-toliks-barnyy/4-teplyy-orekh.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#8D4937` | 4,11 | годится |
| Стул Венте (`stul-vente`) | 1 Светлый тон | `#CFC7BC` | `stul-vente/1-svetlyy-ton.webp` | `stul-vente/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#B4A697` | 9,06 | годится |
| Стул Венте (`stul-vente`) | 2 Базовый серый | `#8E877E` | `stul-vente/2-bazovyy-seryy.webp` | `stul-vente/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#81776D` | 6,11 | годится |
| Стул Венте (`stul-vente`) | 3 Шалфей / Хвоя | `#5A6355` | `stul-vente/3-shalfey-khvoya.webp` | `stul-vente/3-shalfey-khvoya.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#6C6E60` | 5,77 | годится |
| Стул Венте (`stul-vente`) | 4 Тёмный графит | `#38383B` | `stul-vente/4-temnyy-grafit.webp` | `stul-vente/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#3D3D3F` | 1,75 | годится |
| Стул Габана (`stul-gabana`) | 1 Светлый тон | `#D4CEC5` | `stul-gabana/1-svetlyy-ton.webp` | `stul-gabana/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#C5BBB1` | 5,10 | годится |
| Стул Габана (`stul-gabana`) | 2 Базовый серый | `#6E7664` | `stul-gabana/2-bazovyy-seryy.webp` | `stul-gabana/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#8E8A7C` | 11,02 | сомнительно |
| Стул Габана (`stul-gabana`) | 3 Глубокий синий | `#5C6470` | `stul-gabana/3-glubokiy-siniy.webp` | `stul-gabana/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#757379` | 8,18 | годится |
| Стул Габана (`stul-gabana`) | 4 Тёмный графит | `#323033` | `stul-gabana/4-temnyy-grafit.webp` | `stul-gabana/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#4C4746` | 7,98 | годится |

## Повторные попытки (светлые цвета на тёмном исходнике)

- `stul-dark/3-teplyy-orekh.webp` (целевой `#A9896C` на чёрной экокоже исходника): первая попытка по базовому промпту дала `#8B5D46` (`ΔE2000 = 16,72`). Выполнена вторая попытка с уточнением `make the fabric noticeably lighter, matching #A9896C on lit surfaces`: получено `#A26F4D` (`ΔE2000 = 9,74 ≤ 10`) на освещённой плоскости сиденья (и `#8D674F` при усреднении с теневой спинкой). В результат взят второй, более светлый вариант.

## Список сомнительных кадров и причины

Размер `1024×1024` по условиям Issue #7 не считается причиной пометки «сомнительно». Всего сомнительных кадров: 5 из 76.

1. `bali/1-svetlyy-ton.webp` (проба Issue #5, принята) — на затемнённой спинке `ΔE2000 = 18,46` (`#948D82` против `#D4CEC5`), на горизонтальной части сиденья `ΔE2000 = 3,35` (`#E0DBD5`).
2. `bali/2-bazovyy-seryy.webp` (проба Issue #5, принята) — на затемнённой спинке `ΔE2000 = 13,50` (`#4E5143` против `#6E7664`).
3. `bali/3-glubokiy-siniy.webp` (проба Issue #5, принята) — на затемнённой спинке `ΔE2000 = 15,00` (`#333940` против `#5C6470`).
4. `stul-kyavari/2-bazovyy-seryy.webp` — замерено `#9B9D8F` (`ΔE2000 = 15,07` к `#D6C4A8`). Причина: в `recolor/chairs/manifest.json` промпт содержит словесное описание `muted gray-green (#D6C4A8)`, из-за которого модель окрасила пластик в серо-зелёный оттенок вместо светло-бежевого `#D6C4A8` (промпт взят из манифеста без изменений).
5. `stul-gabana/2-bazovyy-seryy.webp` — замерено `#8E8A7C` (`ΔE2000 = 11,02` к `#6E7664`). Причина: ткань имеет контрастный двухцветный зигзагообразный узор; медианный замер по площади смешивает оливково-серый фон ткани со светлыми нитями рисунка. Визуально оттенок ткани соответствует целевому.

## Исключённые товары (`generate: false`)

- Стул Топас (`stul-topas`): исключён в `manifest.json` («рисунок, исключён, кружки без смены фото»), кадры не генерировались.
- Стул Флай (`stul-flay`): исключён в `manifest.json` («рисунок, исключён, кружки без смены фото»), кадры не генерировались.

## Список «неясно»

Нет неясных товаров (`0` позиций).

## Визуальная проверка на увеличении 400%

Проверены кропы в масштабе 400% (стыки обивки с каркасом, ножки, швы, болты/перфорация и тени под стульями):
- Стулья с перекраской обивки (`teo`, `stul-tyulpan`, `stul-safir`, `stul-toni`, `stul-dark`, `stul-roza`, `stul-vente`, `stul-gabana`, а также принятые в пробе `stul-konsberg` и `bali`): форма, фактура велюра/рогожки/экокожи/геометрического узора, деревянные и металлические ножки, фон и тени на полу совпадают с исходником 1-в-1, без белёсого налёта, водяных знаков и артефактов на границах.
- Стулья с перекраской каркаса (`monti`, `rockwell`, `stul-krossbek`, `stul-taker`, `stul-toliks-s-loktyami`, `stul-napoleon`, `rikko`, `stul-kyavari`, `stul-toliks-barnyy`): у моделей с мягким или плетёным сиденьем (`monti`, `rockwell`, `stul-krossbek`, `rikko`) цвет и фактура сиденья/обивки сохранены как на исходнике, перекрашены только деревянные элементы с естественной текстурой дерева; у цельных стульев без обивки (`stul-taker`, `stul-toliks-s-loktyami`, `stul-napoleon`, `stul-kyavari`, `stul-toliks-barnyy`) перекрашен весь каркас равномерно с сохранением перфорации, заклёпок, точения, теней и фона.
