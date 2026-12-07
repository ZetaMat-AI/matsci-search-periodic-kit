export interface TableFilterOption {
  /** Stable identifier used for state tracking and i18n label lookup (falls back to String(name)). */
  id?: string;
  /** Filter value matched against element metadata (falls back to valueMapper or name). */
  value?: string | number;
  /** Explicit display label (overrides texts.labels and name). */
  label?: string;
  /** Display name (also used as fallback id/value for backward compatibility). */
  name: string | number;
  key?: 'category' | 'phase' | 'group' | 'period';
  subGroups: TableFilterOption[];
}

export const FILTER_VALUE_MAPPER: Record<string, string> = {
  Gases: 'Gas',
  Liquids: 'Liquid',
  Solids: 'Solid',
  Unknown: 'unknown',
  Alkali: 'ms-element-alkali-metal',
  'Alkali Earth Metals': 'ms-element-alkali-earth-metal',
  Actinides: 'ms-element-actinoid',
  Metalloids: 'ms-element-metalloid',
  'Transition Metals': 'ms-element-transition-metal',
  'Post-Transition Metals': 'ms-element-metal',
  Lanthanides: 'ms-element-lanthoid',
  'Noble Gases': 'ms-element-noble-gas',
  Halogens: 'ms-element-halogen',
  Nonmetals: 'ms-element-non-metal',
};

export const FILTERS = {
  categories: [
    [{ id: 'All', name: 'All', subGroups: [] }],
    [
      {
        id: 'Metals',
        name: 'Metals',
        key: 'category',
        subGroups: [
          { id: 'Alkali', name: 'Alkali', value: 'ms-element-alkali-metal', subGroups: [] },
          {
            id: 'Alkali Earth Metals',
            name: 'Alkali Earth Metals',
            value: 'ms-element-alkali-earth-metal',
            subGroups: [],
          },
          {
            id: 'Transition Metals',
            name: 'Transition Metals',
            value: 'ms-element-transition-metal',
            subGroups: [],
          },
          {
            id: 'Post-Transition Metals',
            name: 'Post-Transition Metals',
            value: 'ms-element-metal',
            subGroups: [],
          },
          { id: 'Metalloids', name: 'Metalloids', value: 'ms-element-metalloid', subGroups: [] },
          { id: 'Lanthanides', name: 'Lanthanides', value: 'ms-element-lanthoid', subGroups: [] },
          { id: 'Actinides', name: 'Actinides', value: 'ms-element-actinoid', subGroups: [] },
        ],
      },
      {
        id: 'Nonmetals',
        name: 'Nonmetals',
        key: 'category',
        subGroups: [
          { id: 'Nonmetals', name: 'Nonmetals', value: 'ms-element-non-metal', subGroups: [] },
          { id: 'Halogens', name: 'Halogens', value: 'ms-element-halogen', subGroups: [] },
          { id: 'Noble Gases', name: 'Noble Gases', value: 'ms-element-noble-gas', subGroups: [] },
        ],
      },
    ],
    [
      {
        id: 'Phase',
        name: 'Phase',
        key: 'phase',
        subGroups: [
          { id: 'Gases', name: 'Gases', value: 'Gas', subGroups: [] },
          { id: 'Liquids', name: 'Liquids', value: 'Liquid', subGroups: [] },
          { id: 'Solids', name: 'Solids', value: 'Solid', subGroups: [] },
        ],
      },
    ],
    [
      {
        id: 'Groups',
        name: 'Groups',
        key: 'group',
        subGroups: Array.from({ length: 18 }, (_, index) => ({
          id: `group-${index + 1}`,
          name: index + 1,
          value: index + 1,
          subGroups: [],
        })),
      },
      {
        id: 'Periods',
        name: 'Periods',
        key: 'period',
        subGroups: Array.from({ length: 7 }, (_, index) => ({
          id: `period-${index + 1}`,
          name: index + 1,
          value: index + 1,
          subGroups: [],
        })),
      },
    ],
  ] satisfies TableFilterOption[][],
};

export const FILTER_BY_CATEGORY = FILTERS.categories.reduce<Record<string, TableFilterOption[]>>((accumulator, filters) => {
  filters.forEach((filter) => {
    accumulator[filter.id ?? String(filter.name)] = filter.subGroups;
  });
  return accumulator;
}, {});
