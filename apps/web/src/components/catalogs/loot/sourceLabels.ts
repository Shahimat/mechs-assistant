import type { FilterPair } from '@/components/catalog/hooks/usePairFilter';
import type { LootSource } from '@mechs/shared';

/** Русские подписи источников — для chip'ов в карточке и лейблов фильтра. */
export const SOURCE_LABELS: Record<LootSource, string> = {
  monster: 'Монстры',
  mole: 'Кроты',
  pirate: 'Пираты',
};

/** 3 одиночные капсулы для PairToggleGroup. */
const SOURCE_PAIRS: FilterPair<string>[] = [
  { key: 'monster', label: 'Монстры', values: ['monster'] },
  { key: 'mole', label: 'Кроты', values: ['mole'] },
  { key: 'pirate', label: 'Пираты', values: ['pirate'] },
];

const SOURCE_LABEL_LOOKUP: Record<string, string> = Object.fromEntries(
  Object.entries(SOURCE_LABELS)
);

function labelFor(source: string): string {
  return SOURCE_LABEL_LOOKUP[source] ?? source;
}

export const PAIRS_WITH_LABELS: FilterPair<string>[] = SOURCE_PAIRS.map((p) => ({
  key: p.key,
  label: p.label,
  values: [labelFor(p.values[0])],
}));

/** Обратный маппинг label → source. */
export const LABEL_TO_SOURCE: Record<string, string> = Object.fromEntries(
  Object.entries(SOURCE_LABELS).map(([s, l]) => [l, s])
);
