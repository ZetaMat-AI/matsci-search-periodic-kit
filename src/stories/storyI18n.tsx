import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  type MaterialsInputTexts,
  PeriodicTableSelectionMode,
} from '../components/MaterialsInput';
import type { InputHelpItem } from '../components/MaterialsInput/InputHelp';

export type StoryLocale = 'en' | 'zh-CN';

export interface BilingualText {
  en: string;
  'zh-CN': string;
}

interface StoryLocaleContextValue {
  locale: StoryLocale;
  setLocale: (next: StoryLocale) => void;
  t: (text: BilingualText) => string;
}

const StoryLocaleContext = createContext<StoryLocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: (text) => text.en,
});

export function StoryLocaleProvider({
  initialLocale = 'en',
  children,
}: {
  initialLocale?: StoryLocale;
  children: React.ReactNode;
}) {
  const [locale, setLocale] = useState<StoryLocale>(initialLocale);

  useEffect(() => {
    setLocale(initialLocale);
  }, [initialLocale]);

  const t = (text: BilingualText) => text[locale];

  return (
    <StoryLocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </StoryLocaleContext.Provider>
  );
}

export function useStoryLocale() {
  return useContext(StoryLocaleContext);
}

export function getMaterialsInputLocalizedProps(locale: StoryLocale): {
  placeholder: string;
  submitButtonText: string;
  elementsSelectHelpText: string;
  chemicalSystemSelectHelpText: string;
  texts: Partial<MaterialsInputTexts>;
  helpItems: InputHelpItem[];
} {
  if (locale === 'zh-CN') {
    return {
      placeholder: '输入化学式、元素、化学体系或材料 ID（如 LiFePO4、Li-Fe-O、mp-149）',
      submitButtonText: '搜索',
      elementsSelectHelpText: '点击元素周期表，要求结果至少包含所选元素。',
      chemicalSystemSelectHelpText: '点击元素周期表，将化学体系限定为所选元素。',
      texts: {
        showExamplesTooltipText: '查看输入示例',
        hideExamplesTooltipText: '隐藏输入示例',
        showPeriodicTableTooltipText: '展开元素周期表',
        hidePeriodicTableTooltipText: '收起元素周期表',
        selectableTable: {
          unavailableElementTitle: '当前周期表中不可选',
        },
        periodicTableModeSwitcher: {
          modeLabels: {
            [PeriodicTableSelectionMode.FORMULA]: '化学式',
            [PeriodicTableSelectionMode.ELEMENTS]: '包含元素',
            [PeriodicTableSelectionMode.CHEMICAL_SYSTEM]: '仅含元素',
          },
          wildcardTitle: '通配元素 (*)',
          wildcardTooltip: '添加通配元素占位符 (*)',
        },
      },
      helpItems: [
        { label: '输入示例' },
        { label: '化学式 (Formula)', examples: ['LiFePO4', 'SrTiO3', 'BaTiO3'] },
        { label: '包含元素 (Elements)', examples: ['Li,Fe,O', 'Si,O'] },
        { label: '化学体系 (Chemsys)', examples: ['Li-Fe-P-O', 'Na-Mn-O'] },
        { label: '材料 ID (MID)', examples: ['mp-149', 'mp-19017'] },
      ],
    };
  }

  return {
    placeholder: 'Search by formula, elements, chemical system, or material ID (e.g. LiFePO4, mp-149)',
    submitButtonText: 'Search',
    elementsSelectHelpText: 'Select elements to require at least these species.',
    chemicalSystemSelectHelpText: 'Select elements to restrict the chemical system.',
    texts: {
      showExamplesTooltipText: 'Show examples',
      hideExamplesTooltipText: 'Hide examples',
      showPeriodicTableTooltipText: 'Show Periodic Table',
      hidePeriodicTableTooltipText: 'Hide Periodic Table',
      selectableTable: {
        unavailableElementTitle: 'Unavailable in current table',
      },
      periodicTableModeSwitcher: {
        modeLabels: {
          [PeriodicTableSelectionMode.FORMULA]: 'Formula',
          [PeriodicTableSelectionMode.ELEMENTS]: 'Include Elements',
          [PeriodicTableSelectionMode.CHEMICAL_SYSTEM]: 'Only Elements',
        },
        wildcardTitle: 'Wildcard element',
        wildcardTooltip: 'Insert wildcard element (*)',
      },
    },
    helpItems: [
      { label: 'Examples' },
      { label: 'Formula', examples: ['LiFePO4', 'SrTiO3', 'BaTiO3'] },
      { label: 'Elements', examples: ['Li,Fe,O', 'Si,O'] },
      { label: 'Chemical System', examples: ['Li-Fe-P-O', 'Na-Mn-O'] },
      { label: 'Material ID', examples: ['mp-149', 'mp-19017'] },
    ],
  };
}
