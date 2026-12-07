import clsx from 'clsx';
import { useMemo, useState } from 'react';
import { TABLE_V2 } from '../../data/periodic-table/table-v2';
import {
  type PeriodicSelectionActions,
  useOptionalPeriodicSelectionActions,
} from '../SelectableTable/PeriodicSelectionContext';
import { categoryToClassName } from '../SelectableTable/selection-state';
import { getPeriodicTableFilterValue } from '../SelectableTable/view-model';
import { mergeTexts } from '../../utils/text';
import {
  FILTERS,
  FILTER_VALUE_MAPPER,
  type TableFilterOption,
} from './filter-definitions';

export interface TableFilterTexts {
  title: string;
  /**
   * Optional localized labels keyed by option `id` (or `name`), e.g.
   * `{ All: '全部', Metals: '金属', Alkali: '碱金属' }`.
   */
  labels?: Record<string, string>;
}

export interface TableFilterProps {
  className?: string;
  theme?: 'light' | 'dark';
  texts?: Partial<TableFilterTexts>;
  filters?: TableFilterOption[][];
  valueMapper?: Record<string, string>;
}

const DEFAULT_TEXTS: TableFilterTexts = {
  title: 'Filters',
};

const noopActions: PeriodicSelectionActions = {
  setForwardChange: () => {},
  setEnabledElements: () => {},
  setDisabledElements: () => {},
  setHiddenElements: () => {},
  clear: () => {},
  setDetailedElement: () => {},
  addEnabledElement: () => {},
  addDisabledElement: () => {},
  removeEnabledElement: () => {},
  removeDisabledElement: () => {},
  toggleEnabledElement: () => {},
  toggleDisabledElement: () => {},
  setMaxSelectionLimit: () => {},
};

const getOptionId = (option: TableFilterOption) => option.id ?? String(option.name);

const getOptionLabel = (option: TableFilterOption, labels?: Record<string, string>) => {
  if (option.label !== undefined) {
    return option.label;
  }
  const id = getOptionId(option);
  return labels?.[id] ?? labels?.[String(option.name)] ?? String(option.name);
};

const normalizeCategoryFilterValue = (value: string | number) => {
  if (typeof value !== 'string') {
    return value;
  }
  return value.startsWith('ms-') ? value : `ms-${value}`;
};

const performFilter = (key: NonNullable<TableFilterOption['key']>, value: string | number) => {
  const expectedValue = key === 'category' ? normalizeCategoryFilterValue(value) : value;

  return TABLE_V2.reduce<Record<string, boolean>>((accumulator, element) => {
    const elementValue =
      key === 'category'
        ? categoryToClassName(element.category ?? element.category_2, element.symbol)
        : getPeriodicTableFilterValue(element, key);

    if (elementValue !== expectedValue) {
      accumulator[element.symbol] = true;
    }

    return accumulator;
  }, {});
};

export function TableFilter({
  className,
  theme,
  texts: textsProp,
  filters: filtersProp,
  valueMapper,
}: TableFilterProps) {
  const texts = mergeTexts(DEFAULT_TEXTS, textsProp);
  const actions = useOptionalPeriodicSelectionActions() ?? noopActions;
  const filters = filtersProp ?? FILTERS.categories;
  const resolvedValueMapper = valueMapper ?? FILTER_VALUE_MAPPER;
  const allFilter = filters[0]?.[0] ?? { id: 'All', name: 'All', subGroups: [] };
  const allFilterId = getOptionId(allFilter);

  const filterByCategory = useMemo(() => {
    return filters.reduce<Record<string, TableFilterOption[]>>((accumulator, group) => {
      group.forEach((filter) => {
        accumulator[getOptionId(filter)] = filter.subGroups;
      });
      return accumulator;
    }, {});
  }, [filters]);

  const [filter, setFilter] = useState<{
    topFilter: TableFilterOption;
    lowerFilter: TableFilterOption;
  }>({
    topFilter: allFilter,
    lowerFilter: allFilter,
  });

  const activeTopFilterId = getOptionId(filter.topFilter);
  const activeLowerFilterId = getOptionId(filter.lowerFilter);

  const lowerFilters = useMemo(
    () => filterByCategory[activeTopFilterId] ?? [],
    [activeTopFilterId, filterByCategory]
  );

  const handleTopFilterSelect = (nextTopFilter: TableFilterOption) => {
    setFilter({
      topFilter: nextTopFilter,
      lowerFilter: allFilter,
    });

    // Switching top-level groups should clear any previous sub-filter hiding.
    actions.setHiddenElements({});
  };

  const handleLowerFilterSelect = (nextLowerFilter: TableFilterOption) => {
    setFilter((current) => ({
      ...current,
      lowerFilter: nextLowerFilter,
    }));

    const key = filter.topFilter.key;
    if (!key) {
      actions.setHiddenElements({});
      return;
    }

    const optionId = getOptionId(nextLowerFilter);
    const mappedValue =
      valueMapper?.[optionId] ??
      valueMapper?.[String(nextLowerFilter.name)] ??
      nextLowerFilter.value ??
      resolvedValueMapper[optionId] ??
      resolvedValueMapper[String(nextLowerFilter.name)];
    const filterValue = mappedValue ?? nextLowerFilter.name;
    actions.setHiddenElements(performFilter(key, filterValue));
  };

  return (
    <div
      className={clsx('ms-mat-table-filter', 'msp-root', className)}
      data-slot="periodic-table-filter"
      data-theme={theme}
    >
      <div className="ms-left-side">{texts.title}</div>
      <div className="ms-right-side">
        <div className="ms-filter-selector" role="group" aria-label={texts.title}>
          {filters.map((filterGroup, index) => (
            <div key={`group-${index}`} className="ms-filter-group">
              {filterGroup.map((option) => {
                const optionId = getOptionId(option);
                const isSelected = optionId === activeTopFilterId;
                return (
                  <button
                    key={optionId}
                    type="button"
                    onClick={() => handleTopFilterSelect(option)}
                    className={clsx('ms-current-filter-selector', {
                      'ms-selected': isSelected,
                    })}
                    aria-pressed={isSelected}
                    data-filter-id={optionId}
                  >
                    {getOptionLabel(option, texts.labels)}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="ms-sub-filter-selector">
          {lowerFilters.map((option) => {
            const optionId = getOptionId(option);
            const isSelected = optionId === activeLowerFilterId || activeLowerFilterId === allFilterId;
            return (
              <button
                key={optionId}
                type="button"
                onClick={() => handleLowerFilterSelect(option)}
                className={clsx('ms-current-filter-selector', {
                  'ms-selected': isSelected,
                })}
                aria-pressed={isSelected}
                data-filter-id={optionId}
              >
                {getOptionLabel(option, texts.labels)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
