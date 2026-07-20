/**
 * Единый конфиг каталогов проекта — источник правды путей и имён
 * для parser-wiki, parser-google-sheets и build-data. Каждый новый
 * каталог добавляется сюда одной записью; специфика (schema, resolver)
 * подключается через `parser-wiki/resolvers/<slug>.ts`.
 */

export interface CatalogConfig {
  /** Slug каталога — используется в путях `packages/shared/data/<slug>.json`, generated, resolvers */
  slug: string;
  /** Русская метка для логов */
  label: string;
  /** Имя рукописного типа-сущности из `@mechs/shared` (для эмита `satisfies readonly <typeName>[]`) */
  typeName: string;
  /** Путь parsed-JSON, куда пишет parser-wiki */
  parsedJsonPath: string;
  /** Путь overlay YAML, куда пишет parser-google-sheets */
  overlayYamlPath: string;
  /** Путь merged TS-модуля, куда пишет build-data (`export const <slug> = [...] as const satisfies readonly <typeName>[]`) */
  generatedTsPath: string;
  /** Имя листа в Google Sheets (может отличаться от slug — см. robots→mechs) */
  overlaySheetName: string;
  /** Директория, куда parser-wiki качает иконки (относительно корня репо) */
  iconsDir: string;
  /** URL-префикс иконки в JSON — путь от `packages/shared/data/icons/` (см. iconsDir) */
  iconsUrlPrefix: string;
  /**
   * Опциональный путь к PNG-фону, который парсер подкладывает под каждую
   * иконку каталога (композитит product-иконку в центре background'а).
   * Используется для чертежей: сама вики отдаёт иконку целевого предмета,
   * фон-«планшет» лежит локально в `assets/raw/*.png`.
   */
  iconBackgroundPath?: string;
}

export const CATALOGS: CatalogConfig[] = [
  {
    slug: 'robots',
    label: 'Мехи',
    typeName: 'Robot',
    parsedJsonPath: 'packages/shared/data/robots.json',
    overlayYamlPath: 'packages/shared/data/overrides/mechs.yml',
    generatedTsPath: 'packages/shared/src/generated/robots.ts',
    overlaySheetName: 'mechs',
    iconsDir: 'packages/shared/data/icons/mechs',
    iconsUrlPrefix: 'mechs',
  },
  {
    slug: 'weapons',
    label: 'Вооружение',
    typeName: 'Weapon',
    parsedJsonPath: 'packages/shared/data/weapons.json',
    overlayYamlPath: 'packages/shared/data/overrides/weapons.yml',
    generatedTsPath: 'packages/shared/src/generated/weapons.ts',
    overlaySheetName: 'weapons',
    iconsDir: 'packages/shared/data/icons/weapons',
    iconsUrlPrefix: 'weapons',
  },
  {
    slug: 'equipment',
    label: 'Оборудование',
    typeName: 'Equipment',
    parsedJsonPath: 'packages/shared/data/equipment.json',
    overlayYamlPath: 'packages/shared/data/overrides/equipment.yml',
    generatedTsPath: 'packages/shared/src/generated/equipment.ts',
    overlaySheetName: 'equipment',
    iconsDir: 'packages/shared/data/icons/equipment',
    iconsUrlPrefix: 'equipment',
  },
  {
    slug: 'ammo',
    label: 'Боезапас',
    typeName: 'Ammo',
    parsedJsonPath: 'packages/shared/data/ammo.json',
    overlayYamlPath: 'packages/shared/data/overrides/ammo.yml',
    generatedTsPath: 'packages/shared/src/generated/ammo.ts',
    overlaySheetName: 'ammo',
    iconsDir: 'packages/shared/data/icons/ammo',
    iconsUrlPrefix: 'ammo',
  },
  {
    slug: 'items',
    label: 'Используемые предметы',
    typeName: 'Item',
    parsedJsonPath: 'packages/shared/data/items.json',
    overlayYamlPath: 'packages/shared/data/overrides/items.yml',
    generatedTsPath: 'packages/shared/src/generated/items.ts',
    overlaySheetName: 'items',
    iconsDir: 'packages/shared/data/icons/items',
    iconsUrlPrefix: 'items',
  },
  {
    slug: 'ore',
    label: 'Руды',
    typeName: 'Ore',
    parsedJsonPath: 'packages/shared/data/ore.json',
    overlayYamlPath: 'packages/shared/data/overrides/ore.yml',
    generatedTsPath: 'packages/shared/src/generated/ore.ts',
    overlaySheetName: 'ore',
    iconsDir: 'packages/shared/data/icons/ore',
    iconsUrlPrefix: 'ore',
  },
  {
    slug: 'components',
    label: 'Компоненты',
    typeName: 'Component',
    parsedJsonPath: 'packages/shared/data/components.json',
    overlayYamlPath: 'packages/shared/data/overrides/components.yml',
    generatedTsPath: 'packages/shared/src/generated/components.ts',
    overlaySheetName: 'components',
    iconsDir: 'packages/shared/data/icons/components',
    iconsUrlPrefix: 'components',
  },
  {
    slug: 'loot',
    label: 'Лут',
    typeName: 'Loot',
    parsedJsonPath: 'packages/shared/data/loot.json',
    overlayYamlPath: 'packages/shared/data/overrides/loot.yml',
    generatedTsPath: 'packages/shared/src/generated/loot.ts',
    overlaySheetName: 'loot',
    iconsDir: 'packages/shared/data/icons/loot',
    iconsUrlPrefix: 'loot',
  },
  {
    slug: 'skills',
    label: 'Навыки',
    typeName: 'Skill',
    parsedJsonPath: 'packages/shared/data/skills.json',
    overlayYamlPath: 'packages/shared/data/overrides/skills.yml',
    generatedTsPath: 'packages/shared/src/generated/skills.ts',
    overlaySheetName: 'skills',
    iconsDir: 'packages/shared/data/icons/skills',
    iconsUrlPrefix: 'skills',
  },
  {
    slug: 'blueprints',
    label: 'Чертежи',
    typeName: 'Blueprint',
    parsedJsonPath: 'packages/shared/data/blueprints.json',
    overlayYamlPath: 'packages/shared/data/overrides/blueprints.yml',
    generatedTsPath: 'packages/shared/src/generated/blueprints.ts',
    overlaySheetName: 'blueprints',
    iconsDir: 'packages/shared/data/icons/blueprints',
    iconsUrlPrefix: 'blueprints',
    iconBackgroundPath: 'assets/raw/blueprint.png',
  },
];

export function findCatalog(slug: string): CatalogConfig {
  const cfg = CATALOGS.find((c) => c.slug === slug);
  if (!cfg) throw new Error(`каталог не найден в CATALOGS: ${slug}`);
  return cfg;
}
