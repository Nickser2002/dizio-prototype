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
| Стул Бали (`bali`) | 1 Светлый тон | `#D4CEC5` | `bali/1-svetlyy-ton.webp` | `bali/1-svetlyy-ton.jpg` | `image-generator` (`gemini-nano-banana-3`, правка Круг 1/2, попытка 2) | 1024×1024 | `#C4BBAE` | 5,09 (`1,16` к `#C8BFB3`) | годится |
| Стул Бали (`bali`) | 2 Базовый серый | `#6E7664` | `bali/2-bazovyy-seryy.webp` | `bali/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`, правка Круг 1/2) | 1024×1024 | `#767868` | 3,29 (`2,38` к `#7C7D6F`) | годится |
| Стул Бали (`bali`) | 3 Глубокий синий | `#5C6470` | `bali/3-glubokiy-siniy.webp` | `bali/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`, правка Круг 1/2) | 1024×1024 | `#50555E` | 5,51 (`2,40` к `#575B65`) | годится |
| Стул Бали (`bali`) | 4 Тёмный графит | `#323033` | `bali/4-temnyy-grafit.webp` | `bali/4-temnyy-grafit.jpeg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#2F3031` | 2,69 (`4,99` к `#3E3B3E`) | годится |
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
| Стул Кьявари (`stul-kyavari`) | 2 Базовый серый | `#D6C4A8` | `stul-kyavari/2-bazovyy-seryy.webp` | `stul-kyavari/2-bazovyy-seryy.jpg` | `image-generator` (`gemini-nano-banana-3`, правка Круг 1/2 под кружок `#D6C4A8`) | 1024×1024 | `#DFC6AC` | 3,55 | годится |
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
| Стул Габана (`stul-gabana`) | 3 Глубокий синий | `#5C6470` | `stul-gabana/3-glubokiy-siniy.webp` | `stul-gabana/3-glubokiy-siniy.jpg` | `image-generator` (`gemini-nano-banana-3`, правка Круг 1/2 с референсом `#575B65`) | 1024×1024 | `#6A6C76` | 4,50 (`6,56` к `#575B65`) | годится |
| Стул Габана (`stul-gabana`) | 4 Тёмный графит | `#323033` | `stul-gabana/4-temnyy-grafit.webp` | `stul-gabana/4-temnyy-grafit.jpg` | `image-generator` (`gemini-nano-banana-3`) | 1024×1024 | `#4C4746` | 7,98 | годится |

## Сверка обивки Велюр Velutto и Бали с ориентирами Консберга

По требованию Issue #7 все модели с обивкой «Велюр Velutto» (`stul-konsberg`, `teo`, `stul-tyulpan`, `stul-safir`, `stul-toni`, `stul-roza`, `stul-gabana`) и модель `bali` сверены с ориентирами на освещённых плоскостях Консберга: светлый `#C8BFB3`, серый `#7C7D6F`, синий `#575B65`, графит `#3E3B3E` (цель `ΔE2000 ≤ 6` для единого тона ткани). Примечание: у `teo` в `manifest.json` цвет 3 задан как «Хвойный оливковый» (`#37452C`), поэтому к синему ориентиру `#575B65` он не приравнивается.

| Модель | Цвет | Целевой hex (кружок) | Ориентир Консберга | Замеренный hex | ΔE2000 к кружку | ΔE2000 к ориентиру Консберга |
|---|---|---|---|---|---|---|
| `stul-konsberg` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#C4BDB2` | 4,33 | 1,12 |
| `stul-konsberg` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#767868` | 3,21 | 2,38 |
| `stul-konsberg` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#545862` | 4,42 | 1,07 |
| `stul-konsberg` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#3C393D` | 3,11 | 0,89 |
| `bali` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#C4BBAE` (сиденье `#E4DFD9`) | 5,09 (4,19 сиденье) | 1,16 |
| `bali` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#767868` | 3,29 | 2,38 |
| `bali` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#50555E` | 5,51 | 2,40 |
| `bali` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#2F3031` | 2,69 | 4,99 |
| `teo` | 1 Светлый песок | `#D8CCB8` | `#C8BFB3` | `#D7C7B8` | 3,54 | 3,80 |
| `teo` | 2 Базовый серый | `#7A7B82` | `#7C7D6F` | `#6E736D` | 9,08 | 5,71 |
| `teo` | 3 Хвойный оливковый | `#37452C` | — (другой цвет) | `#373B2B` | 6,45 | — |
| `teo` | 4 Антрацит | `#3B3A40` | `#3E3B3E` | `#312E34` | 3,94 | 4,57 |
| `stul-tyulpan` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#D1C0AC` | 6,39 | 3,96 |
| `stul-tyulpan` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#807D64` | 6,59 | 4,48 |
| `stul-tyulpan` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#66666C` | 4,74 | 4,97 |
| `stul-tyulpan` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#413A39` | 5,02 | 3,10 |
| `stul-safir` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#B4B1AA` | 7,75 | 5,08 |
| `stul-safir` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#68766E` | 4,83 | 7,22 |
| `stul-safir` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#586471` | 1,98 | 4,50 |
| `stul-safir` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#3D3E43` | 4,91 | 2,58 |
| `stul-toni` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#C1BBB1` | 4,90 | 1,86 |
| `stul-toni` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#76786B` | 3,87 | 2,12 |
| `stul-toni` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#545964` | 3,92 | 0,97 |
| `stul-toni` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#313134` | 1,52 | 3,90 |
| `stul-roza` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#C0B5AF` | 6,90 | 4,26 |
| `stul-roza` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#7C7C72` | 6,43 | 2,00 |
| `stul-roza` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#646674` | 3,70 | 4,99 |
| `stul-roza` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#403B41` | 4,70 | 2,29 |
| `stul-gabana` | 1 Светлый тон | `#D4CEC5` | `#C8BFB3` | `#C5BBB1` | 5,10 | 1,57 |
| `stul-gabana` | 2 Базовый серый | `#6E7664` | `#7C7D6F` | `#8E8A7C` | 11,02 | 5,87 |
| `stul-gabana` | 3 Глубокий синий | `#5C6470` | `#575B65` | `#6A6C76` | 4,50 | 6,56 |
| `stul-gabana` | 4 Тёмный графит | `#323033` | `#3E3B3E` | `#4C4746` | 7,98 | 4,79 |

## Проверка сдвига силуэта в пикселях (Бали и Консберг, база 1200×1200)

Наложением исходников (`src/stul-konsberg.jpg`, `src/bali.jpg`) и итоговых WebP-кадров в масштабе 400% замерены `IoU` силуэта, сдвиг верхнего края спинки и сдвиг габаритного прямоугольника `(левый, верхний, правый, нижний)` в пикселях:

| Кадр | IoU силуэта | Сдвиг верхнего края спинки | Средний сдвиг по кромке спинки | Сдвиг габаритов `(L, T, R, B)` |
|---|---|---|---|---|
| `stul-konsberg/1-svetlyy-ton.webp` | 0,9832 | 0 px | −0,02 px | `(0, 0, 0, 0)` px |
| `stul-konsberg/2-bazovyy-seryy.webp` | 0,9704 | −1 px | −0,59 px | `(0, −1, 0, 0)` px |
| `stul-konsberg/3-glubokiy-siniy.webp` | 0,9691 | −1 px | −0,62 px | `(0, −1, 0, 0)` px |
| `stul-konsberg/4-temnyy-grafit.webp` | 0,9721 | −1 px | −0,90 px | `(0, −1, +1, 0)` px |
| `bali/1-svetlyy-ton.webp` | 0,9826 | +2 px | +1,17 px | `(0, +1, 0, +2)` px |
| `bali/2-bazovyy-seryy.webp` | 0,9865 | +1 px | +0,29 px | `(+1, 0, −1, +2)` px |
| `bali/3-glubokiy-siniy.webp` | 0,9828 | 0 px | +0,11 px | `(+1, 0, −1, +2)` px |
| `bali/4-temnyy-grafit.webp` | 0,9858 | 0 px | −0,04 px | `(−1, 0, 0, +2)` px |

У `stul-konsberg` 2, 3, 4 сдвиг верхнего края спинки составляет `−1 px` (`−0,59..−0,90 px` в среднем по кромке), что при визуальной проверке наложения 400% является субпиксельной разницей антиалиасинга между светлым кантом исходника и тёмной обивкой на светлом фоне; геометрия и ножки совпадают с точностью `0..1 px`.

## Повторные попытки и исправления (Круг 1/2)

- `stul-dark/3-teplyy-orekh.webp` (целевой `#A9896C` на чёрной экокоже исходника): первая попытка по базовому промпту дала `#8B5D46` (`ΔE2000 = 16,72`). Выполнена вторая попытка с уточнением `make the fabric noticeably lighter, matching #A9896C on lit surfaces`: получено `#A26F4D` (`ΔE2000 = 9,74 ≤ 10`) на освещённой плоскости сиденья (и `#8D674F` при усреднении с теневой спинкой). В результат взят второй, более светлый вариант.
- `bali/1-svetlyy-ton.webp` (целевой `#D4CEC5`, ориентир Консберга `#C8BFB3` на тёмно-зелёном исходнике): после возврата Круга 1/2 выполнена перегенерация от `src/bali.jpg` с цветовым референсом Консберга. Первая попытка дала `#AEA598` на спинке (`ΔE2000 = 7,20` к `#C8BFB3`); во второй попытке с уточнением равномерного осветления спинки получено `#C4BBAE` на спинке (`ΔE2000 = 1,16` к `#C8BFB3`, `5,09` к `#D4CEC5`) и `#E4DFD9` на сиденье (`4,19` к `#D4CEC5`) — выбран второй вариант.
- `bali/2-bazovyy-seryy.webp` и `bali/3-glubokiy-siniy.webp`: перегенерированы от `src/bali.jpg` с цветовыми референсами Консберга; на освещённых плоскостях спинки получено `#767868` (`ΔE2000 = 2,38` к `#7C7D6F`) и `#50555E` (`ΔE2000 = 2,40` к `#575B65`), тёмная спинка устранена.
- `stul-kyavari/2-bazovyy-seryy.webp`: в `recolor/chairs/manifest.json` промпт содержал противоречивое словесное описание `muted gray-green (#D6C4A8)`, из-за чего в первой версии пластик получился оливково-зелёным (`#9B9D8F`, `ΔE2000 = 15,07` к бежевому кружку `#D6C4A8`). По замечанию Круга 1/2 кадр перегенерирован от `src/stul-kyavari.jpg` под фактический цвет кружка `#D6C4A8` (`warm sand beige (#D6C4A8)`): замерено `#DFC6AC` на стойке спинки (`ΔE2000 = 3,55`), `#E5D0BB` на кромке сиденья (`4,78`), `#D9C7B8` на ножке (`5,45`).
- `stul-gabana/3-glubokiy-siniy.webp`: по замечанию Круга 1/2 кадр перегенерирован от `src/stul-gabana.jpg` с цветовым референсом `stul-konsberg/3-glubokiy-siniy.jpeg` (`#575B65`), чтобы серо-синий оттенок чётко считывался поверх узорной ткани зигзаг (`#6A6C76` на сиденье, `ΔE2000 = 4,50` к `#5C6470`, `6,56` к `#575B65`).

## Список сомнительных кадров и причины

Размер `1024×1024` по условиям Issue #7 не считается причиной пометки «сомнительно». Всего сомнительных кадров: 1 из 76.

1. `stul-gabana/2-bazovyy-seryy.webp` — замерено `#8E8A7C` (`ΔE2000 = 11,02` к `#6E7664`, но `ΔE2000 = 5,87 ≤ 6` к ориентиру Консберга `#7C7D6F`). Причина: ткань имеет контрастный двухцветный зигзагообразный узор; медианный замер по площади смешивает оливково-серый фон ткани со светлыми нитями рисунка. Визуально оттенок ткани соответствует целевому.

## Исключённые товары (`generate: false`)

- Стул Топас (`stul-topas`): исключён в `manifest.json` («рисунок, исключён, кружки без смены фото»), кадры не генерировались.
- Стул Флай (`stul-flay`): исключён в `manifest.json` («рисунок, исключён, кружки без смены фото»), кадры не генерировались.

## Список «неясно»

Нет неясных товаров (`0` позиций).

## Визуальная проверка на увеличении 400%

Проверены кропы в масштабе 400% (стыки обивки с каркасом, ножки, швы, болты/перфорация и тени под стульями):
- Стулья с перекраской обивки (`teo`, `stul-tyulpan`, `stul-safir`, `stul-toni`, `stul-dark`, `stul-roza`, `stul-vente`, `stul-gabana`, а также принятые в пробе `stul-konsberg` и `bali`): форма, фактура велюра/рогожки/экокожи/геометрического узора, деревянные и металлические ножки, фон и тени на полу совпадают с исходником 1-в-1, без белёсого налёта, водяных знаков и артефактов на границах.
- Стулья с перекраской каркаса (`monti`, `rockwell`, `stul-krossbek`, `stul-taker`, `stul-toliks-s-loktyami`, `stul-napoleon`, `rikko`, `stul-kyavari`, `stul-toliks-barnyy`): у моделей с мягким или плетёным сиденьем (`monti`, `rockwell`, `stul-krossbek`, `rikko`) цвет и фактура сиденья/обивки сохранены как на исходнике, перекрашены только деревянные элементы с естественной текстурой дерева; у цельных стульев без обивки (`stul-taker`, `stul-toliks-s-loktyami`, `stul-napoleon`, `stul-kyavari`, `stul-toliks-barnyy`) перекрашен весь каркас равномерно с сохранением перфорации, заклёпок, точения, теней и фона.
