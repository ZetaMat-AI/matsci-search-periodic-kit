import type { MaterialsInputTexts } from '../components/MaterialsInput';
import { PeriodicTableSelectionMode } from '../components/MaterialsInput/utils';
import type { PeriodicTableModeSwitcherTexts } from '../components/PeriodicTableModeSwitcher';
import type { SelectableTableTexts } from '../components/SelectableTable';
import type { TableFilterTexts } from '../components/TableFilter';
import { PERIODIC_TABLE_ZH_NAMES } from '../data/periodic-table/names-zh';

export { PERIODIC_TABLE_ZH_NAMES };

export const SELECTABLE_TABLE_TEXTS_EN: SelectableTableTexts = {
  unavailableElementTitle: 'Unavailable in current table',
  selectionLimitReachedTitle: 'Maximum of {max} elements selected',
  tableAriaLabel: 'Periodic table',
};

export const SELECTABLE_TABLE_TEXTS_ZH_CN: SelectableTableTexts = {
  unavailableElementTitle: '当前周期表中不可选',
  selectionLimitReachedTitle: '最多只能选择 {max} 个元素',
  tableAriaLabel: '元素周期表',
};

export const TABLE_FILTER_TEXTS_EN: TableFilterTexts = {
  title: 'Filters',
  labels: {
    All: 'All',
    Metals: 'Metals',
    Alkali: 'Alkali',
    'Alkali Earth Metals': 'Alkali Earth Metals',
    'Transition Metals': 'Transition Metals',
    'Post-Transition Metals': 'Post-Transition Metals',
    Metalloids: 'Metalloids',
    Lanthanides: 'Lanthanides',
    Actinides: 'Actinides',
    Nonmetals: 'Nonmetals',
    Halogens: 'Halogens',
    'Noble Gases': 'Noble Gases',
    Phase: 'Phase',
    Gases: 'Gases',
    Liquids: 'Liquids',
    Solids: 'Solids',
    Groups: 'Groups',
    Periods: 'Periods',
  },
};

export const TABLE_FILTER_TEXTS_ZH_CN: TableFilterTexts = {
  title: '筛选',
  labels: {
    All: '全部',
    Metals: '金属',
    Alkali: '碱金属',
    'Alkali Earth Metals': '碱土金属',
    'Transition Metals': '过渡金属',
    'Post-Transition Metals': '后过渡金属',
    Metalloids: '类金属',
    Lanthanides: '镧系元素',
    Actinides: '锕系元素',
    Nonmetals: '非金属',
    Halogens: '卤素',
    'Noble Gases': '稀有气体',
    Phase: '物态',
    Gases: '气态',
    Liquids: '液态',
    Solids: '固态',
    Groups: '族',
    Periods: '周期',
  },
};

export const MODE_SWITCHER_TEXTS_EN: PeriodicTableModeSwitcherTexts = {
  modeLabels: {
    [PeriodicTableSelectionMode.CHEMICAL_SYSTEM]: 'Only Elements',
    [PeriodicTableSelectionMode.ELEMENTS]: 'At Least Elements',
    [PeriodicTableSelectionMode.FORMULA]: 'Formula',
  },
  wildcardTitle: 'Wildcard element',
  wildcardTooltip: 'Wildcard element',
};

export const MODE_SWITCHER_TEXTS_ZH_CN: PeriodicTableModeSwitcherTexts = {
  modeLabels: {
    [PeriodicTableSelectionMode.CHEMICAL_SYSTEM]: '仅含元素',
    [PeriodicTableSelectionMode.ELEMENTS]: '包含元素',
    [PeriodicTableSelectionMode.FORMULA]: '化学式',
  },
  wildcardTitle: '通配元素 (*)',
  wildcardTooltip: '添加通配元素占位符 (*)',
};

export const MATERIALS_INPUT_TEXTS_EN: MaterialsInputTexts = {
  showExamplesTooltipText: 'Show examples',
  hideExamplesTooltipText: 'Hide examples',
  showPeriodicTableTooltipText: 'Show Periodic Table',
  hidePeriodicTableTooltipText: 'Hide Periodic Table',
  selectedElementsSummary: '{count} Elements selected',
  selectableTable: SELECTABLE_TABLE_TEXTS_EN,
  periodicTableModeSwitcher: MODE_SWITCHER_TEXTS_EN,
};

export const MATERIALS_INPUT_TEXTS_ZH_CN: MaterialsInputTexts = {
  showExamplesTooltipText: '查看输入示例',
  hideExamplesTooltipText: '隐藏输入示例',
  showPeriodicTableTooltipText: '展开元素周期表',
  hidePeriodicTableTooltipText: '收起元素周期表',
  selectedElementsSummary: '已选 {count} 个元素',
  selectableTable: SELECTABLE_TABLE_TEXTS_ZH_CN,
  periodicTableModeSwitcher: MODE_SWITCHER_TEXTS_ZH_CN,
};

export interface PeriodicKitLocalePreset {
  elementNames?: Record<string, string>;
  selectableTable: SelectableTableTexts;
  tableFilter: TableFilterTexts;
  modeSwitcher: PeriodicTableModeSwitcherTexts;
  materialsInput: MaterialsInputTexts;
}

export const PERIODIC_KIT_PRESETS: Record<'en' | 'zh-CN', PeriodicKitLocalePreset> = {
  en: {
    selectableTable: SELECTABLE_TABLE_TEXTS_EN,
    tableFilter: TABLE_FILTER_TEXTS_EN,
    modeSwitcher: MODE_SWITCHER_TEXTS_EN,
    materialsInput: MATERIALS_INPUT_TEXTS_EN,
  },
  'zh-CN': {
    elementNames: PERIODIC_TABLE_ZH_NAMES,
    selectableTable: SELECTABLE_TABLE_TEXTS_ZH_CN,
    tableFilter: TABLE_FILTER_TEXTS_ZH_CN,
    modeSwitcher: MODE_SWITCHER_TEXTS_ZH_CN,
    materialsInput: MATERIALS_INPUT_TEXTS_ZH_CN,
  },
};
