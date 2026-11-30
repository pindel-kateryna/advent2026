# Подарунки й наповнення

Після завершення всіх 24 днів `syncCalendarFinale()` через 2,2 секунди показує спільний різдвяний фінал: світну зірку, золотисті іскри та привітання. `adv26-finale-seen` запам’ятовує автоматичний показ; кнопка «Weihnachtszauber nochmal erleben» дозволяє повторити його. Перегляд має окреме тимчасове підтвердження й не змінює справжній прогрес. Фінал підтримує Escape, клавіатурний фокус, блокування фону й reduced motion. Перевірки — `tests/finale.test.cjs`; знімки — `references/qa/calendar-finale/`.

## Спільне оформлення всіх 24 днів — 26.11.2026

`site/js/gift-layout.js` задає єдиний порядок: коротке завдання, інструкція, прогрес, сцена, керування, фінальна картка й «Nochmal spielen». Фінали мають однакові шрифти, відступи, рамку та окремий рядок «Such dein Päckchen Nummer XX.». Повторні повідомлення про перемогу й довгі дубльовані пояснення прибрані з видимого оформлення; живі повідомлення для читачів екрана збережені. У завершеному стані інструкції й лічильники поступаються сцені та результату.

Результати еліксиру й печива перенесені зі сцени під неї. Старі дні з повідомленням усередині ілюстрації також отримали спільну фінальну картку; пам’ять отримала повторний запуск. Відкриття дня починає прокрутку вікна згори. Ігрові правила, доступ за датою, ілюстрації та збереження отриманих подарунків збережені. Перевірки: `tests/gift-layout.test.cjs`, знімки в `references/qa/shared-gift-layout/`.

Після оптимізації 18.11.2026 усі поточні вебкопії в `site/assets/` мають формат WebP. Нижче також збережено історію створення PNG-оригіналів. Поточні шляхи — у `scripts/assets.json`; подробиці завантаження й прокрутки — у [performance.md](performance.md).

День 10 використовує `site/js/day10.js`: поле 5 × 6, п’ять кольорів, обмін двох сусідів і збіги від трьох. Цілі — 5 червоних та 10 жовтих ведмедиків. Каскади зараховуються, перетини рахуються один раз. Невдалий обмін повертається назад без штрафу. Якщо ходів немає, поле перемішується без втрати зібраного. Таймера й програшу немає; підказка показує можливий обмін.

Керування дня 10: два натискання, свайп або стрілки з Enter/Space. клітинки мають доступні назви. При зменшеному русі анімації пропускаються. `adv26-day10` зберігає стабільне поле, лічильники й отриманий подарунок. Результат каскадів зберігається до їх візуалізації, тому закриття під час руху не губить прогрес. Повторна гра скидає лише цей день, залишаючи подарунок та інші дні. Перегляд за кодом ізольований.

Ілюстрації дня 10 — п’ять прозорих PNG до 512 px у `site/assets/day-10/`, створені через imagegen. Оригінали та точні промпти — `references/original-assets/day-10/`. Скриншоти — `references/qa/day10-match/`. Фінальна картка містить лише дозвіл відкрити пакуночок 10, без називання його вмісту або схованки.

Усі редаговані тексти — у `site/js/content.js`. Оформлення — у `site/css/styles.css`, взаємодії — у `site/js/app.js`. Ігри працюють у звичайному календарі за датою; пробний режим дозволяє перевіряти всі дні.

| День | Подарунок / взаємодія | Зображення |
| --- | --- | --- |
| 01 | Солом’яний капелюх і магічне перетворення Andre | `site/assets/day-01/` |
| 02 | Вісім карток: знайти чотири пари | Емодзі в `MEMORY_SYMBOLS` |
| 03 | Шоколадний ведмедик і поява Каті, «Nochmal» | `site/assets/day-03/` |
| 04 | Змішати три інгредієнти в еліксир; бризки відкривають номер 04 | `site/assets/day-04/elixir-flask.png` |
| 05 | Зібрати Lotus-чізкейк і отримати гутшайн | `site/assets/day-05/` |
| 06 | Масажер: повне фото й підпис під ним | `site/assets/day-06/` |
| 07 | Знайти лампу, TV і чашки для кінодейту | `site/assets/day-07/` |
| 08 | Три зірочки вмикають гірлянди й дозволяють відкрити пакуночок №8 | `site/assets/day-08/` |
| 09 | Натиснути на 5 батарейок і розбудити Andre на дивані | `site/assets/day-09/` |
| 10 | Три в ряд: зібрати 5 червоних і 10 жовтих ведмедиків | `site/assets/day-10/` |
| 11 | Витерти запітніле дзеркало й відкрити послання | Canvas і CSS, без растрових зображень |
| 12 | Розламати печиво трьома натисканнями | Незмінене мальоване печиво з дня 5 |
| 13 | Три образи Andre для сертифіката Only & Sons, без показу бренду в грі | `site/assets/day-13/`, базовий Andre з дня 14 |
| 14 | Schiebepuzzle 3x3: secret post-workout snack | New Andre illustration in the day 7 style |
| 15 | З’єднати 12 точок і відкрити таємний контур | SVG, без нових растрових файлів |
| 17 | Прикрасити сирники шоколадним візерунком | `site/assets/day-17/`, SVG-малювання з маскою |
| 18 | Launch Andre: three hits in the gold zone | Transparent rocket sprite, stars and closed package 18 |
| 20 | Catch the shirt silhouette in the washer | Illustrated machine with separate drum, door and closed package |
| 21 | Kinder-сюрприз: різдвяне переливання чотирьох кольорів | `site/assets/day-21/`: знайомий стіл, прозора мальована пляшечка й яйце з бантиком |
| 22 | Знайти вушка, хвостик і лапку та зустріти різдвяного гостя | `site/assets/day-22/` |
| 16 | Знайти чашку, пряника й ведмедика у різдвяній кімнаті; відкрити пакуночок 16 | `site/assets/day-16/` |
| 23 | П’ять маршмелоу в какао: гра на влучність із рухомою хмаринкою | `site/assets/day-23/` |
| 24 | Пошук слів 14 × 14: дев’ять спогадів про наш рік | Лише код, без картинок |
| 19 | Hot-and-cold treasure hunt: three illustrated chests on an island | `site/assets/day-19/`, existing pirate Andre from day 1 |

## Таємний різдвяний гість — день 22

`site/js/day22.js`: знайти три різні сліди — вушка, хвостик і лапку. Вони визирають по одному у двох різних місцях кожен: спочатку на 1850 мс, після першої знахідки на 1450 мс. Кожна третя поява може повторювати вже знайдений слід, який не дає додаткового бала. Пропуски не штрафуються; часу й програшу немає. Підказка на п’ять секунд підсвічує відсутній слід. «In Ruhe suchen» прибирає обмеження тривалості появ. Клавіатурний фокус утримує слід на місці; кнопки мають зони 48×48 px. Reduced motion автоматично вибирає спокійний режим і прибирає рух та іскри.

Після третьої знахідки мишка в різдвяному ковпачку з’являється окремим прозорим шаром і підсуває закритий пакунок 22. Пакунок вирізаний SVG-маскою з узгодженого повного зображення; під ним — та сама сцена без пакунка. Чашка й серветка перекривають сліди окремим шаром. Упаковку та шоколадний виріб не показано. Фінал: «Klein, süß und ziemlich heimlich.» і «Such dein Päckchen Nummer 22.»

`adv26-day22` зберігає множину found, отриману нагороду earned і calm. Відновлюються частковий і фінальний стани; режим за кодом ізольований. «Nochmal suchen» очищає лише сліди цієї гри, зберігаючи отриманий подарунок та інші дні. При закритті або приховуванні вкладки таймери й анімації скасовуються. Правила дат залишаються спільними.

Built-in imagegen використав кімнату дня 7 як референс. Незмінені оригінали й точні промпти — `references/original-assets/day-22/`. Три runtime WebP разом важать близько 129 KiB й завантажуються лише при відкритті дня.

Перевірено в браузері на 390×844, 320×740 і 1100×900: усі сліди та їх перекриття, звичайний темп, Enter/Space, підказка, спокійний режим, фінал, повторний запуск і повторне відкриття. На 320 px поле має ширину 236 px, зона натискання — 48×48 px. Помилок і попереджень консолі немає. Скриншоти: `references/qa/day22-mouse/`. Автоматичні перевірки також охоплюють збереження після перезавантаження, reduced motion, повтори, скасування застарілих таймерів, доступ за датами й ізоляцію прогресу. Усі 121 тест проходять.

## Архів: секретна дегустація — попередня версія дня 21

`site/js/day21.js`: три однакові чашечки з умовними символами (зірка, серце, листок; справжні смаки ще не надані). На запам’ятовування — 4,2 секунди. Далі символи приховані, чашечки міняються місцями один, два та три рази залежно від раунду; та сама пара не перемішується двічі поспіль. Вибрати символ, потім чашечку можна натисканнями або Enter/Space. Мишею також можна перетягнути символ на чашку. На телефоні доступне просте натискання; прокрутка картки збережена. Помилки не скидають знайдене, повторні натискання не зараховуються. Під час показу й перемішування відповіді заблоковані. Reduced motion прибирає плавний рух, залишаючи послідовні зміни місць.

Завершені раунди й отриманий подарунок зберігаються у `adv26-day21`; незакінчений раунд починається з повторного запам’ятовування. Після трьох раундів показані всі символи, закритий пакуночок 21 і текст «Dreimal probieren, deinen Favoriten finden. Such dein Päckchen Nummer 21.». Перегляд за кодом має окремий стан. Повторна гра не скидає отримані подарунки. При закритті скасовуються таймери; приховування вкладки повертає незакінчений раунд до початку. Дати відкриття залишені без змін.

Графіку оновлено за ілюстрацією дня 22: built-in imagegen прибрав предмети з того самого столу, зберігши гірлянду, і підготував окрему прозору бордову чашку з какао та ялинками. Три чашки — копії одного WebP; символи залишені окремими SVG-значками над ними. Фон показано повністю у квадратній сцені. Два WebP у `site/assets/day-21/` разом важать 84 176 байтів і завантажуються тільки при відкритті дня. Оригінали та точні промпти: `references/original-assets/day-21/`. Упаковок немає. Перевірено у браузері на 390×844, 320×740 і 1100×900: три раунди, помилка, клавіатура, фінал, повторне відкриття й перезапуск. На вузькому екрані чашка має touch-зону приблизно 64×94 px. Помилок консолі немає. Скриншоти: `references/qa/day21-tasting/`. Усі 126 автоматичних тестів проходять, включно зі збереженням, reduced motion, блокуванням повторів і застарілих таймерів та ізоляцією прогресу.

## Тексти

- `D`: 24 записи з текстом і підказкою. Частина записів для перших семи днів збережена з початкової версії; спеціальні сцени використовують власні тексти.
- `BEAR_INTRO`, `BEAR_REVEAL`: ведмедик.
- `SHAKER_INTRO`, `SHAKER_REVEAL`: шейкер.
- `LOTUS_TITLE`, `LOTUS_WIN`: гра чізкейка. Andre сам знаходить послідовність; картки перемішані, підказки наступного інгредієнта відсутні. Неправильний вибір не штрафується й не відкриває відповідь.
- Ілюстрації дня 5: сім PNG `*-illustrated.png` у `site/assets/day-05/`. Створені через вбудований imagegen у мальованому стилі дня 8. Нові оригінали та промпти — `references/original-assets/day-05-illustrated/`; попередні оригінали збережені у `references/original-assets/day-05/`. Усі стани торта мають спільне полотно 960 × 960; окреме обрізання за контуром не використовується.
- `COPY`: підписи фото, гутшайн та запрошення на кіновечір.
- `MOVIE_MESSAGES`: повідомлення після кожної знахідки в кімнаті.
- `ENERGY_TITLE`, `ENERGY_STEPS`, `ENERGY_MOODS`, `ENERGY_WIN`, `ENERGY_HELP`, `ENERGY_CALM_HELP`: гра дев’ятого дня.

## Підзарядка Andre — день 9

Логіка в `site/js/day09.js` адаптована з наданого власницею `tag09-energie-spiel.html`: треба натиснути на п’ять падаючих батарейок. На полі до двох ще не спійманих батарейок, вони з’являються кожні 1,1–1,8 секунди й злегка погойдуються. Натиснута батарейка летить до Andre за 320 мс, зменшуючись; лише після прибуття додається заряд. Повторне натискання на ту саму батарейку не зараховується. Пропуски не штрафуються. Andre не переміщується: він сидить на дивані й поступово прокидається.

Пози: 0–1 батарейка — `sleepy`, 2–3 — `awake`, 4 — `happy`, 5 — `cheer` з піднятими руками. Нові прозорі PNG повторюють зовнішність та одяг Andre з дня 7. Кімната, диван і передній план столика використовують незмінений `assets/day-07/room-light-on.jpg`; у дня 7 нічого не переробляється. Батарейка залишається мальованою, зі спільного комплекту календаря. Промпти imagegen та оригінали поз — `references/original-assets/day-09-sofa/`.

Після п’ятої батарейки — коротка радість і конфеті, потім наявна картка «Ein kleines Energie-Upgrade ⚡» з пакуночком №09. Звук не запускається. Пауза зупиняє падіння й політ; закриття та приховування вкладки також зупиняють симуляцію. У спокійному режимі та при `prefers-reduced-motion` батарейки стоять на місці й зараховуються без польоту, частинок і стрибків. Нативні кнопки підтримують дотик, мишу, Enter/Space, видимий focus та зону не менш як 44 px. Батарейки за межами сцени виключені з Tab-порядку.

`adv26-day9` зберігає `{version:2,count,earned}`. Частковий заряд відновлюється, «Nochmal spielen» перезапускає тільки цю гру зі збереженням подарунка та інших днів. Старий частковий прогрес гри з дев’ятьма батарейками переноситься пропорційно до п’яти; отриманий подарунок зберігається. Перегляд за кодом ізольований. Архів попередньої версії та наданого HTML — `references/archive/before-day09-sofa/`.


## Повтори й збереження

Дні 2–4 можна переграти при повторному відкритті. День 5 після перемоги відновлює готовий чізкейк і гутшайн; «Nochmal spielen» не забирає нагороду. День 7 відновлює також частково знайдені предмети; «Nochmal entdecken» скидає лише сцену й залишає запрошення. Пробний режим не записує справжній прогрес.

Усі картинки збережені повністю, без окремого обрізання станів. Для масок ведмедика, шейкера та переднього плану кімнати використовуються початкові відносні координати. При зменшенні руху в системних налаштуваннях анімації спрощуються; дні 4, 5 і 7 не запускають звук.

## Ялинка восьмого дня
Тексти й координати — `TREE_TITLE`, `TREE_WIN`, `TREE_STARS`, `TREE_BULBS` у `site/js/content.js`. Взаємодії — в окремому `site/js/day08.js`; модуль завантажується перед календарем і підключає кнопки через `initTree()` після створення спільних функцій.

Три зірочки знаходяться в довільному порядку. Кожна вмикає лише свою гірлянду; м’які маски поєднують локальні еліптичні градієнти навколо лампочок. Після третьої знахідки повний світлий фон перекриває початковий, на вільній підлозі з’являється нейтральний закритий пакуночок 08. Вміст пакуночка не називається й не показується. Схованки або пошуку пакунка по кімнатах немає.

`adv26-day8` зберігає масив ідентифікаторів знайдених зірочок (`upper`, `middle`, `lower`) та отриманий доступ. Повторне відкриття відновлює стан. «Nochmal zaubern» очищає тільки цей набір і залишає день 8 відкритим у `adv26`. Пробний режим ізольований. «Ein kleiner Tipp?» підсвічує одну незнайдену зірочку й зникає після завершення. Кнопки працюють дотиком, мишею й клавіатурою, мають 44 × 44 px; при зменшеному русі немає іскор чи анімацій. Звук не запускається.

Автоматичні перевірки охоплюють три окремі освітлення, всі шість порядків, повторні натискання, підказку, часткове й фінальне відновлення, повтор гри без втрати доступу, нормальні дати й незалежність інших днів. Композиційні прев’ю з вихідних PNG збережені локально в `references/qa/day-08-tree/`. Це не браузерні скриншоти: реальна браузерна перевірка залишається недоступною через блокування file://.

## Запітніле дзеркало — день 11

`site/js/day11.js` переносить механіку наданого `tagXX-parfum-spiel.html`: кругла щітка стирає туман, унікальні очищені ділянки рахуються один раз, після 60% решта туману плавно зникає. Напис: «Man sieht es nicht, aber man bemerkt es sofort. Such dein Päckchen Nummer 11.» Оформлення використовує шрифти, сливові кольори, золоті акценти та спільний шаблон календаря. Оригінал збережено без змін у `references/archive/day11-source/`.

`adv26-day11` зберігає шляхи стирання, завершення та отриманий подарунок. Частковий малюнок відновлюється з тих самих координат незалежно від розміру екрана. «Nochmal beschlagen» очищає лише дзеркало; нагорода й інші дні залишаються. Перегляд за кодом ізольований. «Direkt aufdecken» працює з клавіатури й дозволяє пропустити жести. При зменшеному русі немає іскор, руху туману й затримки відкриття. Автоматичного звуку немає.

Браузерна перевірка: 390 × 844 і 1100 × 900, реальні жести стирання, поріг відкриття, часткове й фінальне повторне відкриття, повтор гри, Enter для кнопок. Помилок консолі немає. Скриншоти початку, проміжного й фінального стану — `references/qa/day11-mirror/`. Збереження після перезавантаження, ізоляцію перегляду, правила дат і спрощений рух додатково перевірено автоматично.

## Печиво — день 12

Механіка `tagXX-keks-spiel.html` перенесена в `site/js/day12.js`: три натискання, поступові тріщини, крихти, розліт двох половинок і номер 12. Використано незмінений `assets/day-05/ingredient-biscuits-illustrated.png` у двох шарах зі спільною зигзагоподібною межею. Нових зображень немає, день 5 не змінюється. Оригінальний HTML — `references/archive/day12-source/`.

`adv26-day12` зберігає кількість натискань та отриманий подарунок. Частковий і завершений стан відновлюються. «Nochmal knacken» скидає тільки гру, зберігаючи нагороду й інші дні. Перегляд за кодом ізольований. Звук тріску залежить від спільного перемикача звуку календаря; за замовчуванням він вимкнений. При зменшеному русі немає крихт, руху половинок і затримки результату. Печиво — нативна кнопка з Enter/Space, видимим фокусом та доступними повідомленнями.

Перевірено в браузері на 390 × 844 і 1100 × 900: початок, перші дві тріщини, розламування, повторне відкриття часткового й готового станів, повтор гри, швидкі натискання та клавіатура. Помилок консолі немає. Скриншоти — `references/qa/day12-cookie/`. Автоматичні перевірки також охоплюють перезавантаження, закриття під час анімації, збереження інших подарунків та правила дат.

## Перетворення Andre — день 1

`site/js/day01.js`: перетягнути солом’яний капелюх на Andre або натиснути кнопку капелюха. Поза зберігається; за 1,8 секунди капелюх летить до персонажа, біла хмарка зі зірочками приховує зміну одягу, Andre стає піратом у вбранні Луффі. Два прозорі PNG `andre-before.png` і `andre-pirate.png` створені built-in imagegen за референсом Andre з дня 9; спільний квадратний розмір та масштаб без обрізання за контуром. Оригінали й точні промпти — `references/original-assets/day-01-transformation/`. Капелюх-кнопка намальований SVG. Попередній портрет збережено, але більше не показується.

`adv26-day1` зберігає `{done,earned}`; старий отриманий день 1 залишається відкритим. Повтор не забирає подарунок, а перегляд за кодом ізольований. Видача подарунка й збереження відбуваються при зміні образу, до кінця анімації; закриття до зміни не видає нагороду. Повторні натискання та старі відкладені дії заблоковані. Зображення декодуються перед запуском. При reduced motion відразу показується результат без польоту, хмари та частинок. Звуку немає. Enter/Space працюють через нативну кнопку. Перетягування використовує pointer capture; прокручування блокується лише на самій кнопці капелюха.

Перевірено браузером на 390 × 844 і 1100 × 900: початковий образ, успішне та невдале перетягування, клавіатурний запуск, білий пил і зірочки, фінал, повтор і повторне відкриття. Скриншоти — `references/qa/day01-pirate/`. Автоматичні перевірки охоплюють також збереження, закриття під час магії або завантаження, старі збереження, правила дат і незалежність інших днів.

## Мальований ведмедик — оновлення дня 3

Реалістичні зображення замінено на `site/assets/day-03/chocolate-bear-illustrated.png` і `katya-head-illustrated.png`. Новий ведмедик має матову мальовану фактуру; окрема голова Каті створена built-in imagegen за обличчям і стилем `day-07/couple-before-v2.png`. Волосся й голова мають власну прозорість, тому стару маску повної фінальної картинки прибрано. Тіло та шоколадна голова використовують те саме нове зображення з розділенням на 48% висоти. Тіло не переміщується; механіка, таймінги, кнопки, тексти та прогрес не змінювалися.

Оригінали й точні промпти: `references/original-assets/day-03-illustrated/`; попередні зображення збережено. Вебкопії зменшені до 960px без окремого обрізання. Браузер: початковий і фінальний стани на 390 × 844 та 1100 × 900, політ окремої шоколадної голови, клавіатурний повтор, прихованість Каті до запуску й однакове положення тіла. Помилок консолі немає. Скриншоти: `references/qa/day03-illustrated/`.

## Еліксир — оновлення дня 4

Сцену з шейкером замінено грою в `site/js/day04.js`, адаптованою з наданого `tagXX-elixier-spiel.html`. Mondtau, Sternenstaub і Zimtfunke додаються в будь-якій послідовності; кожен інгредієнт зараховується один раз. Під час короткого наливання кнопки заблоковані. Третій інгредієнт наповнює колбу: автоматично вилітають бризки, з них виростає текст «Such dein Päckchen Nummer 04». Окреме струшування й доступ до датчиків телефона не потрібні. Фізичний подарунок не показується.

Колба `elixir-flask.png` згенерована built-in imagegen у мальованому стилі сайту; оригінал та точний промпт — `references/original-assets/day-04-elixir/`. Скло, рідина під локальною SVG-маскою, краплі, бризки та текст — незалежні шари. Маску підігнано в браузері, щоб рідина не виходила за скляні краї. Попередні ілюстрації та оригінальний HTML збережено; HTML — у `references/archive/day04-source/`.

`adv26-day4` зберігає множину ідентифікаторів інгредієнтів і нагороду. Частковий та фінальний стани відновлюються, старий отриманий день 4 залишається відкритим. «Nochmal mischen» очищає лише цю гру. Перегляд за кодом ізольований. Нативні кнопки підтримують дотик, мишу, Enter/Space; прогрес і повідомлення доступні скринрідеру. Reduced motion: без руху, бризок та затримок. Звук і датчики не запускаються.

Усі 6 порядків додавання, дублікати, швидкі натискання, збереження, переривання фіналу, помилки декодування, старі збереження та правила дат перевірені автоматично. У браузері перевірено телефон 390 × 844 і комп’ютер 1100 × 900, два різні порядки, наповнення, бризки, номер, Enter/Space, часткове й фінальне повторне відкриття та повтор. Помилок консолі немає. Скриншоти — `references/qa/day04-elixir/`.

## Вдягни Andre — день 13

Графіка перемальована built-in imagegen ближче до пари дня 7: прості кольорові площини, м’які контури й обмежені тіні без реалістичної шкіри, волосся на тілі чи текстури тканин. Збережені погоджений початок у чорних спортивних шортах без верху та білі кросівки. Три комплекти не змінені: сіре худі/чорні спортивні шорти; короткорукавна темна сорочка зі світлими вертикальними смугами/чорні джинсові шорти; біле худі/сині джинси. Речі натискаються прямо на дерев’яному вішаку в єдиній кімнаті.

Прибрані пояснення під завданнями, інструкція про натискання на одяг та кнопки «Passt der Look?» і «Nächster Look». Залишені назви ситуацій і прогрес. Вибір обох відповідних речей автоматично підтверджує образ. Коротке повідомлення залишається на 1150 мс (900 мс при reduced motion), потім гра переходить до наступного завдання; повторні натискання у цей час заблоковані. Помилковий комплект не скидається й не блокує негайну зміну речей. Після двох помилок є м’яка підказка. Після третього правильного образу зберігається нагорода й показано закритий пакунок 13. Сертифікат і бренд у грі не показано.

У всіх чотирьох станах використовується ТОЙ САМИЙ шар голови з `andre-base-drawn.webp`. Контур голови зчитаний з alpha базового малюнка до y=18% полотна; одна SVG-маска показує спільну голову, а друга, з evenodd, виключає цю зону з верхнього одягу. Капюшони та коміри за контуром голови збережені. Верх із руками та низ залишаються незалежними шарами на спільному полотні 960×960. Нові оригінали й точні промпти — `references/original-assets/day-13-drawn/`. П’ять нових прозорих WebP разом важать 330 820 байтів і завантажуються лише при відкритті дня. Особисті фотографії не публікуються.

`adv26-day13` версії 3 зберігає ситуацію, верх/низ, підтвердження й нагороду. Якщо вікно закрити під час підтвердження, після відкриття автоматичний перехід відновиться. При приховуванні вкладки таймер зупиняється й запускається знову після повернення. Лічильник epoch та перевірка активної гри відкидають застарілі callback після закриття, паузи чи повтору. Отримані подарунки збережені; «Nochmal stylen» скидає лише цю гру. Перегляд за кодом ізольований. Клавіатура, aria-pressed, live-region і reduced motion підтримуються.

Перевірено в браузері на 390×844, 320×740 та 1100×1000: новий початковий малюнок, спільна голова на трьох комплектах, цілі капюшони й коміри, автоматичні переходи, Enter/Space, помилка та її виправлення, часткове повторне відкриття, фінал і повторна гра. Помилок консолі немає. Скриншоти: `references/qa/day13-drawn-auto/`. Усі 125 автоматичних тестів проходять, включно з новими перевірками автоматичного проходження, паузи, скасування таймерів, незмінного шару обличчя та відсутності вилучених текстів і кнопок.

## Schiebepuzzle - day 14

`site/js/day14.js` replaces the former pop-up game with a 3x3 sliding picture puzzle. Eight numbered fragments move into one empty square, using taps, Enter/Space, arrow keys, or directional swipes. Only adjacent moves are legal. Repeated input is guarded during the 180ms slide. Reduced motion changes positions instantly without sparks. No timer, attempts limit, loss or automatic sound.

The built-in imagegen illustration matches Andre and the room from day 7: purple sofa, warm lights, a covered cream plate, biscuit crumbs and tiny chocolate flakes. The waffle, snack bar, packaging and brand are not shown. Original PNG and exact prompt: `references/original-assets/day-14/secret-snack-puzzle.png` and `puzzle-prompt.md`. Runtime WebP `site/assets/day-14/secret-snack-puzzle.webp` is 960x960 and 70 KiB. It loads only with this day, and the decoded image supplies an absolute URL for all CSS tiles, including local file previews.

Shuffle uses 18 legal moves without immediate reversals and a minimum Manhattan distance of 8. Every board is solvable. The hint button temporarily shows the full picture without changing the board. On completion, the ninth fragment fills the empty square and numbers/seams disappear. The reward permits opening package 14. Replay creates a new solvable board while retaining the earned gift and other days.

`adv26-day14` version 2 stores the exact permutation and earned flag. Reads validate all nine unique integers and even inversion parity. Corrupt states recover to a playable board. Finished legacy Crunch/Schoko games remain earned; unfinished legacy games start the new puzzle. Code-unlocked preview progress is separate. The former implementation and tests are archived in `references/archive/day14-before-puzzle/`. The shared spark styling used by day 17 remains intact.

Browser QA: 390x844 and 1100x900, complete solves, wrong moves, Enter, swipes, hint, partial/finished reopen and replay. At 320x740 each target is about 79x79px. No console errors. Screenshots: `references/qa/day14-puzzle/`. All 102 automated tests pass, including shuffle solvability, migration, persistence, date access, rapid input, stale callbacks and reduced motion.


## З’єднай блискавки — день 15

`site/js/day15.js`: 12 послідовних точок на закритому зигзагоподібному контурі SVG. Гра активна одразу після відкриття та повторного запуску, видно тільки точки й номери; кожне правильне натискання продовжує золотисту лінію. Помилка дає м’який відгук і не скидає прогрес, використані точки не зараховуються вдруге. Після точки 12 контур замикається, заливається золотисто-жовтим, коротко сяє з електричними іскрами. Унизу — закритий пакунок 15 і задані німецькі тексти. Напій не показано й не названо, спільного перегляду аніме немає.

`adv26-day15` зберігає кількість з’єднаних точок і отриманий доступ; частковий і завершений стани відновлюються. Перегляд за кодом має окремий стан. «Nochmal spielen» скидає тільки малюнок, зберігаючи отриманий подарунок. Кнопки підтримують Enter/Space; поточна точка пульсує, прогрес оголошує live-region. При reduced motion немає пульсації, іскор, спалаху або промальовування. Зони 44×44 px не перетинаються навіть при ширині поля 236 px (телефон 320 px). Інші ігри й зображення не змінюються.

Перевірено в браузері: 390×844, 320×740 (зони дотику) та 1100×900; неправильні натискання, Enter/Space, усі 12 точок, часткове та фінальне повторне відкриття, повторна гра. Помилок консолі немає. Скриншоти: `references/qa/day15-tail/`. Збереження після перезавантаження й reduced motion додатково перевірені автоматично. Усі 99 тестів проходять.

## Додай останній штрих — день 17

`site/js/day17.js` додає вільне малювання поверх нової ілюстрації в стилі кімнати дня 7. Картинка, три еліпси маски й SVG-візерунок мають спільні нормалізовані координати 0–1000. Плавні криві з округлими краями мають коричневу основу та тонкий блиск; SVG clipPath обмежує їх поверхнями трьох сирників. Маска трохи всередині контурів, щоб сироп не потрапляв на боки чи тарілку. Розмір екрана не змінює відносного положення шарів.

«Fertig!» з’являється після трьох штрихів із довжиною не менше 90 одиниць усередині маски. Випадковий дотик і рухи по фону не зараховуються. «Neu anfangen» очищає малюнок; фінал залишає його й додає три невеликі ягоди окремим шаром та делікатні іскри. «Nochmal spielen» очищає тільки цю гру, зберігаючи нагороду. `adv26-day17` містить нормалізовані штрихи, done та earned; часткова й фінальна композиції відновлюються. Перегляд за кодом ізольований; дати працюють як для інших днів. Дані перевіряються та обмежуються за обсягом при читанні.

Pointer capture підтримує мишу й touch, touch-action:none застосовано лише до поля. Поза полем прокручується вікно подарунка. Клавіатура: стрілки рухають пензель, Space/Enter починає або закінчує штрих. Live-region повідомляє готовність. Reduced motion прибирає анімацію ягід та іскри. Звуку немає.

Built-in imagegen створив основну сцену та прозору малину за референсами. Точні промпти й оригінали: `references/original-assets/day-17/`; легкі WebP у `site/assets/day-17/` разом важать близько 73 KiB. Упаковку, бренд і назву фізичного подарунка не показано.

Перевірено в браузері на 390×844 та 1100×900: малювання з pointer capture, відсікання фонових штрихів, очищення, три повноцінні штрихи, фінальні ягоди, відновлення готового малюнка, повторна гра, незмінність SVG-шляхів при зміні розміру. Помилок консолі немає. Збережені скриншоти: `references/qa/day17-syrniki/`. Автоматично перевірено також клавіатуру, скасування жесту, відновлення після перезавантаження, reduced motion, ліміти некоректного збереження та ізоляцію прогресу. Усі 103 тести проходять.

## Rocket launch - day 18

`site/js/day18.js` adds three timing hits in a gold target zone (38-62 percent). The visible spark moves with requestAnimationFrame; its displayed position determines the result. Each hit charges one third of the motor. Misses do not subtract energy or limit attempts. Repeated taps are blocked during short feedback. Speed progresses from a 1200ms to 1050ms round trip (twice the original speed). The existing date gate remains intact; the gift is earned only after hit three.

After the third hit, the independent craft sprite shakes gently and rises with a small flame. Golden stars finish the 1.8-second launch; the final composition shows Andre above a closed package 18, the result text and replay. No can, brand or drink name is shown. No automatic sound. Calm mode removes timing: three deliberate taps charge the motor. Reduced motion selects calm mode automatically and skips shake, flight, particles and progress transitions.

`adv26-day18` saves hits, earned and calm mode; code-unlocked preview has separate memory. Partial and final progress restore. Replay clears only this game's motor; it retains the earned package and other days. Completion is saved before the launch so closing during flight restores the finished result. Closing cancels frames, timers and animations. Background visibility pauses the moving spark, keeping earned energy.

The built-in imagegen sprite uses the existing Andre illustration as an identity/style reference, with transparent background. Original and exact prompt are in `references/original-assets/day-18/`; `site/assets/day-18/andre-rocket.webp` is 960x960 and about 105 KiB. Sky, flame, sparks, target bar and closed package use existing CSS/SVG conventions.

Browser QA: 390x844 normal timing, miss without penalty, Space key, three hits, launch, partial 2/3 restore and final reopen; 1100x900 calm-mode completion and replay. At 320x740 the tap button is 236x50px. No console errors. Screenshots: `references/qa/day18-rocket/`. All 108 tests pass, including reduced motion, visibility pause, stale launch callbacks, malformed saves, date access and preview isolation.

## Catch your style - day 20

`site/js/day20.js` adds the washing-machine timing game. Three separate vector illustrations (generic shirt silhouette, sock and folded towel) rotate at 2.6 seconds per revolution (twice the original speed). The fixed gold window marks the top of the drum. Stopp freezes the actual displayed angle; the shirt is caught within 30 degrees of the target. A miss pauses briefly and then resumes with unlimited attempts and no penalty. Enter/Space uses the same native stop button.

Success stops the drum, swings a separate glass door open on its left hinge and pops the existing closed gift box numbered 20 out of the drum. The garment's real color and print are never shown. The exact result is: Steht dir bestimmt. Such dein Paeckchen Nummer 20. The package stays closed. Scene and action/reward layout use the site's fonts, colors and shared panel conventions. No automatic sound.

Calm mode turns the drum in 120-degree steps with Weiterdrehen; the player still chooses when to stop. Reduced motion selects calm mode automatically and skips the hinge/pop/sparks animation. Visibility changes pause the moving drum. Closing cancels frames, timers and particles. `adv26-day20` stores angle, calm, done and earned; preview progress stays separate. Completion is saved before the reveal animation so closing midway restores the reward. Replay resets only this game and retains other gifts and earned access. Legacy day-20 completion remains compatible.

Built-in imagegen used day 7's room as a style reference for the cream/plum/mint washer. Original and exact prompt: `references/original-assets/day-20/`. Runtime WebP: `site/assets/day-20/washing-machine.webp`, 960px, transparency preserved, about 48 KiB. Clothes, glass door, gold window, sparkles and gift remain independent CSS/SVG layers. The image's opening is matched at x=49.6%, y=56.2% with a 45.8%-wide inner drum; all overlay coordinates are scene-relative and scale together.

Browser QA: 390x844 normal rotation, miss/resume, Space-key catch, door opening and gift pop; completed reopen and replay; 1100x900 stepwise calm-mode win; 320x740 stop button 236x50px. No console errors. Screenshot evidence: `references/qa/day20-style/`. All 114 automated tests pass, including reduced motion, persistence, closing during reveal, stale callbacks, frame cleanup, legacy completion, dates and preview isolation.

## День 16 — Ein kleines Weihnachtsdurcheinander

Знайома кімната дня 7 із парою на дивані, ялинкою замість рослини та різдвяними речами. Натиснути на чашку, пряника й ведмедика можна в будь-якому порядку. Зразки предметів розташовані над сценою. Кожна знахідка позначається галочкою; підказка на 2,6 секунди підсвічує один незнайдений предмет. Зони 48×48 px прив’язані до координат сцени; підтримуються Enter/Space й зменшений рух. Таймера та штрафів немає.

`adv26-day16` зберігає множину знайдених предметів та отриманий подарунок. Частковий стан відновлюється; «Nochmal suchen» очищає тільки знахідки цього дня, залишаючи отриманий доступ та інші дні. Пробний режим окремий. Після завершення з’являється закритий пакуночок 16 із текстом «Alles gefunden. Jetzt wird’s gemütlich!» / «Such dein Päckchen Nummer 16.»

Ілюстрації створені вбудованим imagegen за сценами днів 7–8; оригінали й точні промпти: `references/original-assets/day-16/`. Вебкопії WebP: 132 КБ сцена та 44 КБ прозорі зразки, завантажуються при відкритті дня. Скриншоти мобільного, проміжного й фінального станів: `references/qa/day16-tidy/`.

## День 23 — Хмаринки для какао

`site/js/day23.js`: рухома хмаринка скидає один маршмелоу після натискання на неї або «Plumps!». П’ять влучань відкривають пакуночок 23. Позиція чашки змінюється після влучань, швидкість хмаринки зростає й трохи коливається. Промах підстрибує на столі; штрафів, таймера й програшу немає. Одночасно падає лише один шматочок; повторний запуск під час падіння ігнорується. При закритті або приховуванні вкладки рух і незавершене падіння скасовуються, стабільний рахунок зберігається.

Кнопку «In Ruhe spielen» прибрано. При prefers-reduced-motion рух вимкнений: кнопки Links/Rechts пересувають хмаринку над чашкою, без польоту й іскор. Повідомлення про промахи та влучання лишилися тільки для скринрідера; візуально показується рахунок над сценою. Enter/Space працюють на справжніх кнопках, статус повідомляє результат скринрідеру. `adv26-day23` зберігає рахунок, отриманий подарунок і спокійний режим; «Nochmal spielen» очищає тільки цю гру, залишаючи доступ до подарунка й інші дні. Пробний прогрес ізольований.

Нові ілюстрації створені вбудованим imagegen за графікою дня 22. Оригінали й точні промпти: `references/original-assets/day-23/`. Оптимізовані WebP у `site/assets/day-23/`: фон 36 КБ, прозорий набір чашки/хмаринки/маршмелоу 80 КБ. Вони завантажуються при відкритті дня. Скриншоти: `references/qa/day23-cocoa/`. Автотести перевіряють влучання, промахи, швидкість, подвійну активацію, відновлення, повторну гру, зменшений рух, очищення таймерів, ізоляцію перегляду та календарний доступ.

## День 24 — пошук слів про наш рік

З 26.11.2026 день 24 — пошук слів у `site/js/day24.js` замість сейфа. Поле 14 × 14, слова лише зліва направо або згори вниз (виділяти можна в обидва боки): Vilsalpsee, Heidelberg, Big Boss, Party, Nabelbruch, Familienurlaub, Hurghada, Syrnyky, America. Кожне слово трапляється в полі рівно один раз — це перевіряє тест.

Вибір: два натискання (перша й остання літера) або протягування пальцем. Підказка підсвічує першу літеру ненайденого слова. Після всіх дев’яти — коротка картка «Öffne dein Päckchen Nummer 24». Щоб змінити слова, згенеруй нове поле й онови `WORDS_GRID` і `WORDS_LIST`. `adv26-day24-words` зберігає знайдені слова.

Картинку сейфа прибрано з сайту; оригінал і промпт лишилися в `references/original-assets/day-24/`.

День 19 використовує `site/js/day19.js`: острів скарбів у стилі «гаряче-холодне». На острові 12 хрестиків (поле 4 × 3), у кожному раунді одна прихована скриня з желейками. Копання показує «heiß» (сусіднє поле, також по діагоналі), «warm» (два кроки) або «kalt». Штрафів і таймера немає; кнопка «Ein kleiner Tipp?» підсвічує поля поруч зі скринею. Після трьох скринь з’являється Andre-пірат (`assets/day-01/andre-pirate.webp`, завантажується лише при відкритті дня 19) і велика скриня з номером 19. Сцена намальована вбудованим SVG, нових файлів картинок немає. `adv26-day19` зберігає кількість знайдених скринь; повторна гра скидає лише цей день.

## Day 19 - redrawn island graphics (2026-11-26)

Replaced the flat inline SVG scene with built-in imagegen artwork matching the soft painted style and warm light of days 7 and 16. The island background and transparent three-cell sprite sheet (sand cross, dug hollow, open candy chest) are in `site/assets/day-19/`. Original PNGs, exact prompts and the previous inline scene are retained in `references/original-assets/day-19/`. Runtime WebP images total about 192 KB and load only with this day. Existing pirate Andre, game text, hot/cold logic, hints, completion and saved progress are preserved.

The 12 targets now use 19% spacing, keeping 44x44px touch regions separate at a 236px scene width. Button images select the correct sprite with an SVG viewBox; the finale reuses the same generated chest. Keyboard labels and reduced-motion support remain in place. Screenshots: `references/qa/day19-redrawn/`. Browser checks cover initial scene, digging/hint, each find, final chest, reopening and replay at mobile and desktop sizes. All 156 tests pass, including lazy loading and narrow-screen target geometry.

## День 21 — різдвяне переливання, 30.11.2026

Замість дегустації — water sort: чотири кольори (журавлинний, ялинковий, ванільний, золотистий), шість пляшечок місткістю чотири шари. Переливається суцільний верхній колір, доки вистачає місця; дозволено лише збіг кольору або порожню пляшечку. Чотири перевірені розкладки мають рішення на 14–15 ходів. Є скасування цілого ходу й нова розкладка; таймера та програшу немає. Символи на шарах і назви в доступних підписах допомагають розрізняти кольори.

Ключ `adv26-day21-sort` зберігає поле, до 100 попередніх станів і отримання подарунка. Старі дані дегустації не читаються; отриманий день 21 у спільному прогресі збережено. Повторна гра не забирає подарунок. Хід фіксується до анімації, тому закриття або приховування вкладки не губить переливання. Перегляд ізольований від справжнього проходження.

Після сортування іскри відкривають закрите кремове яйце з червоним бантиком. Фінал: «Klein, aber voller Überraschungen.» та стандартна вказівка на пакуночок 21. Упаковки й бренду немає. Пляшечка та яйце створені built-in imagegen з референсами наявної графіки; PNG-оригінали й точні промпти — `references/original-assets/day-21-sort/`, WebP-файли — `site/assets/day-21/christmas-bottle.webp` і `surprise-egg.webp`, разом близько 81 КіБ. Фон столу й гірлянди використано повторно.

Перевірено нову гру на 390×844, 320×740 та 1100×900: вибір і помилка, переливання, клавіатура, скасування, повторне відкриття, повне проходження й повторна гра. На 320 px touch-зона пляшечки близько 61×107 px; горизонтального переповнення немає. Скриншоти — `references/qa/day21-sort/`. Усі 166 тестів проходять.
