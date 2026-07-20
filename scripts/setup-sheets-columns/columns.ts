/**
 * Канонические наборы колонок листов Google Sheets по каталогам.
 * Первая строка — key (заголовок), вторая — description (комментарий
 * для редакторов). Данные редакторов — начиная с Row 3.
 *
 * Порядок колонок в массиве = порядок в Sheets слева-направо.
 * Добавление новой колонки — append в конец, чтобы не ломать
 * существующие индексы редакторов.
 */

export interface ColumnSpec {
  name: string;
  description: string;
}

export const MECHS_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ меха (garpiy_1, kazuar…). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название с уровнем' },
  { name: 'model', description: 'Модель без уровня' },
  { name: 'type', description: 'Тип: боец / транспортник / добытчик / разведчик' },
  { name: 'requiredLevel', description: 'Требуемый уровень персонажа' },
  { name: 'stats.durability', description: 'Прочность (HP)' },
  { name: 'stats.capacity', description: 'Вместимость трюма' },
  { name: 'stats.maxCapacity', description: 'Макс. вместимость под грузом (для транспортников)' },
  { name: 'stats.speed', description: 'Скорость' },
  { name: 'stats.maxSpeed', description: 'Скорость после макс. прокачки' },
  { name: 'stats.armor', description: 'Броня' },
  { name: 'stats.energyFields', description: 'Энергетические поля' },
  { name: 'stats.regenerationPerMinute', description: 'Восстановление прочности в минуту' },
  { name: 'stats.additionalInvulnerability', description: 'Добавочная неуязвимость (секунды)' },
  { name: 'stats.additionalAcceleration', description: 'Добавочное ускорение (секунды)' },
  { name: 'buyPrice.bonds', description: 'Цена покупки в бонах' },
  { name: 'buyPrice.regls', description: 'Цена покупки в реглах' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без навыка «Торговля»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'upgradePrice.bonds', description: 'Цена прокачки в бонах' },
  { name: 'upgradePrice.regls', description: 'Цена прокачки в реглах' },
  { name: 'upgradeReglPercent', description: '% реглов от общей цены прокачки' },
  { name: 'itemUpgradePercent', description: '% прокачки предметов' },
  {
    name: 'extraSlots',
    description: 'Доп. слоты меха — список через ; (например «оружие; двигатель»)',
  },
  {
    name: 'features',
    description: 'Особенности — список через ; (например «Рывок охотника; Ускорение»)',
  },
  { name: 'backSideDamage', description: 'Урон в спину/бок в %' },
  { name: 'howitzerDamage', description: 'Урон от гаубиц в %' },
  { name: 'missChance', description: 'Вероятность промаха в %' },
  { name: 'description', description: 'Свободное описание меха' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/mechs/…)' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const WEAPONS_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ оружия (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название оружия (с моделью/уровнем, если есть)' },
  { name: 'model', description: 'Модель без уровня (например «Пушка», «Ракетница»)' },
  {
    name: 'category',
    description:
      'CSS-категория из вики: bullet / missile / mortar / bullet-heavy / bullet-eng / missile-eng / howitzer / launcher / howitzer-eng / launcher-eng / rk / rk-eng / laser / repair / faser / empp',
  },
  {
    name: 'group',
    description:
      'Группа орудий из вики (может быть парой через запятую: «Мортира, Пулемет крупнокалиберный»)',
  },
  {
    name: 'slot',
    description: 'Слот установки («Орудие» и т.п.) — из поля «Устанавливается в слот»',
  },
  { name: 'requiredLevel', description: 'Требуемый уровень персонажа' },
  { name: 'stats.damageMin', description: 'Урон/ремонт, нижняя граница' },
  { name: 'stats.damageMax', description: 'Урон/ремонт, верхняя граница' },
  { name: 'stats.range', description: 'Дальность стрельбы' },
  { name: 'stats.minRange', description: 'Мёртвая зона (минимальная дистанция) у пушек/гаубиц' },
  { name: 'stats.energyConsumption', description: 'Энергопотребление за выстрел' },
  { name: 'stats.rateOfFire', description: 'Скорострельность (выстрелов в минуту)' },
  {
    name: 'stats.ammo',
    description: 'Боезапас (снаряды/заряд/запчасти для ремпушек). Пусто = бесконечно',
  },
  { name: 'stats.durability', description: 'Прочность оружия' },
  { name: 'stats.weight', description: 'Вес' },
  { name: 'buyPrice.bonds', description: 'Цена покупки в бонах' },
  { name: 'buyPrice.regls', description: 'Цена покупки в реглах' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'craftFromBlueprints', description: 'Крафтится из чертежей — список через ;' },
  { name: 'description', description: 'Свободное описание оружия' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/weapons/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  {
    name: 'transformsFrom.fromKey',
    description:
      'Трансформация — key предыдущего weapon (translit), из которого получен текущий (напр. mortira для Мортира 5)',
  },
  {
    name: 'transformsFrom.res1',
    description: 'Ингредиент 1 трансформации, key: ore/loot/components (напр. loot/khvost_varana)',
  },
  { name: 'transformsFrom.count1', description: 'Кол-во ингредиента 1' },
  { name: 'transformsFrom.res2', description: 'Ингредиент 2 (key)' },
  { name: 'transformsFrom.count2', description: 'Кол-во ингредиента 2' },
  { name: 'transformsFrom.res3', description: 'Ингредиент 3 (key)' },
  { name: 'transformsFrom.count3', description: 'Кол-во ингредиента 3' },
  { name: 'transformsFrom.res4', description: 'Ингредиент 4 (key)' },
  { name: 'transformsFrom.count4', description: 'Кол-во ингредиента 4' },
  { name: 'transformsFrom.bondsCost', description: 'Стоимость трансформации в бонах' },
  { name: 'transformsFrom.reglsCost', description: 'Стоимость трансформации в реглах' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const EQUIPMENT_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ записи (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название с моделью/уровнем' },
  { name: 'model', description: 'Модель без уровня' },
  {
    name: 'family',
    description: 'Верхний уровень CSS-класса из вики: electronic / special / energy / defence',
  },
  {
    name: 'subtype',
    description:
      'Подтип: computer (чипы) / extractor (буры) / cargo (трюма) / accumulator (накопители) / generator (реакторы) / armour (броня) / shield (энергощиты)',
  },
  {
    name: 'slot',
    description: 'Слот установки — из поля «Устанавливается в слот» (например «Доп»)',
  },
  { name: 'requiredLevel', description: 'Требуемый уровень персонажа' },
  {
    name: 'requiredRobotType',
    description: 'Ограничение по классу меха («Добытчик» у буров)',
  },
  { name: 'stats.durability', description: 'Прочность' },
  { name: 'stats.weight', description: 'Вес' },
  {
    name: 'stats.primary',
    description:
      'Subtype-specific ключевой параметр (Мощность подъема / Трюм / Емкость / Мощность / Броня / Мощность поля)',
  },
  {
    name: 'stats.primaryLabel',
    description: 'Русская подпись stats.primary из вики. У чипов может быть пусто',
  },
  { name: 'buyPrice.bonds', description: 'Цена покупки в бонах' },
  { name: 'buyPrice.regls', description: 'Цена покупки в реглах' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'craftFromBlueprints', description: 'Крафтится из чертежей — список через ;' },
  { name: 'description', description: 'Свободное описание' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/equipment/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  {
    name: 'transformsFrom.fromKey',
    description:
      'Трансформация — key предыдущего equipment (translit). У extractor поля нет, у большинства armour/accumulator/generator/shield/cargo — заполнено',
  },
  {
    name: 'transformsFrom.res1',
    description: 'Ингредиент 1 трансформации, key: ore/loot/components (напр. loot/khvost_varana)',
  },
  { name: 'transformsFrom.count1', description: 'Кол-во ингредиента 1' },
  { name: 'transformsFrom.res2', description: 'Ингредиент 2 (key)' },
  { name: 'transformsFrom.count2', description: 'Кол-во ингредиента 2' },
  { name: 'transformsFrom.res3', description: 'Ингредиент 3 (key)' },
  { name: 'transformsFrom.count3', description: 'Кол-во ингредиента 3' },
  { name: 'transformsFrom.res4', description: 'Ингредиент 4 (key)' },
  { name: 'transformsFrom.count4', description: 'Кол-во ингредиента 4' },
  { name: 'transformsFrom.bondsCost', description: 'Стоимость трансформации в бонах' },
  { name: 'transformsFrom.reglsCost', description: 'Стоимость трансформации в реглах' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const AMMO_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ боезапаса (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название боезапаса с вариантом («Пулемёт +25»)' },
  {
    name: 'model',
    description: 'Семейный префикс без варианта («Пулемёт», «Гаубица энрг», «Запчасти»)',
  },
  {
    name: 'family',
    description:
      'CSS-slug основного типа оружия (тот же формат, что Weapon.category): bullet / missile / mortar / howitzer / launcher / bullet-heavy / bullet-eng / missile-eng / howitzer-eng / launcher-eng / rk / rk-eng / faser / empp / repair',
  },
  {
    name: 'compatibleCategories',
    description:
      "Массив CSS-slug'ов совместимого оружия через ; — из «Группы орудий» вики («bullet; missile» для «ПулеметПушка»)",
  },
  {
    name: 'slot',
    description: 'Слот установки — из поля «Устанавливается в слот» («Патроны» / «Запчасти»)',
  },
  { name: 'requiredLevel', description: 'Требуемый уровень персонажа' },
  {
    name: 'powerBonus',
    description:
      'Прирост мощности из description: +N для «+N мощности», 0 для «стандартной мощности». У боеприпасов = прирост урона, у Запчастей = прирост эффективности ремонта.',
  },
  {
    name: 'stats.rounds',
    description: 'Число выстрелов в боекомплекте (для ремпушек — «Запчасти»)',
  },
  { name: 'stats.weight', description: 'Вес' },
  { name: 'buyPrice.bonds', description: 'Цена покупки в бонах' },
  { name: 'buyPrice.regls', description: 'Цена покупки в реглах' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'description', description: 'Свободное описание боезапаса' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/ammo/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const ITEMS_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ предмета (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название предмета с вариантом' },
  { name: 'model', description: 'Префикс без варианта' },
  {
    name: 'subtype',
    description:
      'pack (паки) / gift (подарки) / energy (шокеры) / invis (невидимость) / repair (ремкомплект) / scanner (сканер) / teleport (телепортатор)',
  },
  { name: 'requiredLevel', description: 'Требуемый уровень персонажа' },
  {
    name: 'requiredRobotType',
    description: 'Ограничение по классу меха (у сканеров — «Добытчик» / «Разведчик»)',
  },
  { name: 'stats.weight', description: 'Вес' },
  { name: 'stats.creates', description: 'pack/gift: «Создает» — что даёт при активации' },
  { name: 'stats.createdIn', description: 'gift: «Находится в» — где выпадает подарок' },
  { name: 'stats.energyRestored', description: 'energy (шокеры): «Восстанавливает энергии»' },
  { name: 'stats.energyConsumption', description: 'invis / scanner: «Энергопотребление»' },
  { name: 'stats.healing', description: 'repair (ремкомплект): «Восстанавливает» (прочность)' },
  { name: 'stats.repairPause', description: 'repair: «Пауза ремонта»' },
  {
    name: 'stats.repairPauseIfNotAttacked',
    description: 'repair: «Пауза ремонта, если не был атакован»',
  },
  { name: 'stats.scanRadius', description: 'scanner: «Радиус сканирования»' },
  { name: 'stats.duration', description: 'scanner: «Время действия»' },
  { name: 'buyPrice.bonds', description: 'Цена покупки в бонах' },
  { name: 'buyPrice.regls', description: 'Цена покупки в реглах' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'craftFromBlueprints', description: 'Крафтится из чертежей — список через ;' },
  { name: 'description', description: 'Свободное описание предмета' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/items/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  {
    name: 'providesSkill.skillKey',
    description:
      'Только у subtype=upgrade — key навыка из data--skills-catalog (напр. `energetika`), к которому апгрейд прибавляет статы. Overlay-only, парсер не тянет',
  },
  {
    name: 'providesSkill.value',
    description:
      'Только у subtype=upgrade — число прибавки к навыку (напр. 3 = +3 к статам energetika). Overlay-only',
  },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const ORE_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ руды (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название' },
  { name: 'model', description: 'Модель (обычно = name у руд)' },
  { name: 'stats.weight', description: 'Вес единицы' },
  {
    name: 'foundIn',
    description:
      'Список источников выпадения через ; — имена предметов/монстров/паков, из которых выпадает эта руда',
  },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'craftFromBlueprints', description: 'Крафтится из чертежей — список через ;' },
  { name: 'description', description: 'Свободное описание руды' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/ore/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const COMPONENTS_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ компонента (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название' },
  { name: 'model', description: 'Модель (обычно = name у компонентов)' },
  { name: 'stats.weight', description: 'Вес единицы' },
  {
    name: 'kind',
    description:
      'Классификация вручную (overlay): `base` — крафтится только из лута; `composite` — из лута + других компонентов, либо только из компонентов',
  },
  {
    name: 'recipe',
    description:
      'Рецепт (overlay): из чего собирается компонент. Формат «Плата|2; Кислота|1» — список входов через ;, каждый вход как «Название|Кол-во»',
  },
  {
    name: 'craftFromBlueprints',
    description: 'Список названий чертежей (parsed из вики) через ;',
  },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'description', description: 'Свободное описание компонента' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/components/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const LOOT_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ лут-предмета (translit от имени). Копируется из детали в UI' },
  { name: 'name', description: 'Полное название' },
  { name: 'model', description: 'Модель (обычно = name у лута)' },
  {
    name: 'sources',
    description:
      'Массив источников через ;: `monster` (лут монстров) / `mole` (кроты) / `pirate` (пираты). На 2026-07-14 всегда одноэлементный, заложено на случай будущих пересечений',
  },
  { name: 'stats.weight', description: 'Вес единицы' },
  {
    name: 'foundIn',
    description: 'Список источников выпадения через ; (если поле есть на вики)',
  },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'description', description: 'Свободное описание лут-предмета' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/loot/…)' },
  { name: 'wikiUrl', description: 'URL детальной страницы вики' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const SKILLS_COLUMNS: ColumnSpec[] = [
  {
    name: 'key',
    description:
      'Ключ навыка (стабильный, задан в SKILL_ENTRIES): sniper, mining, trade, ability-armor, ability-fields, …',
  },
  { name: 'name', description: 'Русское название («Снайпер», «Броня», …)' },
  { name: 'kind', description: '`skill` (2902 — навык) | `ability` (2905 — умение)' },
  {
    name: 'description',
    description:
      'Разъяснение из вики. Захардкожено в резолвере, редактор может уточнить через overlay',
  },
  {
    name: 'affects',
    description:
      'Семантические ключи полей других каталогов через ;: weaponDamage / sellPrice / armor / … (пока просто теги, runtime — MVP2)',
  },
  {
    name: 'perStatPercent',
    description:
      'Только у ability — прирост на 1 стат в процентах (2905): 1.5, 0.75. Для skill пусто.',
  },
  {
    name: 'iconPath',
    description: 'Путь к иконке (например packages/shared/data/icons/skills/…) — иконки не парсим, только автор',
  },
  { name: 'wikiUrl', description: 'URL страницы вики (2902 или 2905)' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

export const BLUEPRINTS_COLUMNS: ColumnSpec[] = [
  { name: 'key', description: 'Ключ чертежа (translit от имени, напр. chertezh_pulemyot_6b)' },
  { name: 'name', description: 'Полное название чертежа («Чертеж Пулемёт 6Б»)' },
  { name: 'model', description: 'Имя без числового суффикса («Чертеж Пулемёт»)' },
  {
    name: 'category',
    description:
      'mech / weapon / equipment / component / pack / upgrade / teleport. Базово определяется по URL h2 вики; `mech` — post-processing перекраска из `pack` для чертежей с `producesKey`, начинающимся с `robot_` (Чертёж Филин/Казуар/Снеговик и т.п.)',
  },
  {
    name: 'subtype',
    description:
      'Только для category=equipment: cargo / computer / armour / shield (по подсловарю drawing-*)',
  },
  {
    name: 'producesKey',
    description:
      'key целевой сущности из producesCatalog (translit от data-description первой ссылки в «Создает»)',
  },
  {
    name: 'producesCatalog',
    description:
      'Slug каталога цели: weapons / equipment / components / items (по href из «Создает»)',
  },
  { name: 'output', description: '«Создает» — сколько получается за 1 крафт' },
  {
    name: 'ingredient1.key',
    description: 'Ингредиент 1 — key (translit от data-description иконки в «Для создания»)',
  },
  {
    name: 'ingredient1.catalog',
    description: 'Ингредиент 1 — slug каталога (components/weapons/equipment/loot/ore/items)',
  },
  { name: 'ingredient1.count', description: 'Ингредиент 1 — количество (<sub>N</sub>)' },
  { name: 'ingredient2.key', description: 'Ингредиент 2 — key' },
  { name: 'ingredient2.catalog', description: 'Ингредиент 2 — slug каталога' },
  { name: 'ingredient2.count', description: 'Ингредиент 2 — количество' },
  { name: 'ingredient3.key', description: 'Ингредиент 3 — key' },
  { name: 'ingredient3.catalog', description: 'Ингредиент 3 — slug каталога' },
  { name: 'ingredient3.count', description: 'Ингредиент 3 — количество' },
  { name: 'ingredient4.key', description: 'Ингредиент 4 — key' },
  { name: 'ingredient4.catalog', description: 'Ингредиент 4 — slug каталога' },
  { name: 'ingredient4.count', description: 'Ингредиент 4 — количество' },
  { name: 'ingredient5.key', description: 'Ингредиент 5 — key' },
  { name: 'ingredient5.catalog', description: 'Ингредиент 5 — slug каталога' },
  { name: 'ingredient5.count', description: 'Ингредиент 5 — количество' },
  {
    name: 'skillSpecialist',
    description: '«Навык специалист: N» — требуемый уровень навыка для крафта',
  },
  { name: 'bondsCost', description: '«Боны: N» — стоимость крафта в бонах' },
  { name: 'reglsCost', description: '«Реглы: N» — стоимость крафта в реглах' },
  { name: 'stats.durability', description: '«Износостойкость» — сколько раз можно использовать' },
  { name: 'sellPrice.bonds', description: 'Цена продажи в бонах (базовая, без «Торговли»)' },
  { name: 'sellPrice.regls', description: 'Цена продажи в реглах' },
  { name: 'description', description: 'Свободное описание чертежа' },
  { name: 'iconPath', description: 'Путь к иконке (например packages/shared/data/icons/blueprints/…)' },
  { name: 'wikiUrl', description: 'URL страницы вики (одна из 9 seed-страниц)' },
  { name: 'source_note', description: 'Комментарий редактора (не идёт в JSON)' },
];

/** Регистр колонок по slug каталога. */
export const COLUMNS_BY_SLUG: Record<string, ColumnSpec[]> = {
  robots: MECHS_COLUMNS, // slug=robots, но лист=mechs (см. catalogs.config)
  weapons: WEAPONS_COLUMNS,
  equipment: EQUIPMENT_COLUMNS,
  ammo: AMMO_COLUMNS,
  items: ITEMS_COLUMNS,
  ore: ORE_COLUMNS,
  components: COMPONENTS_COLUMNS,
  loot: LOOT_COLUMNS,
  skills: SKILLS_COLUMNS,
  blueprints: BLUEPRINTS_COLUMNS,
};
