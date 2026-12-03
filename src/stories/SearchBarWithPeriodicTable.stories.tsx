import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  SearchBarWithPeriodicTable,
  type SearchBarWithPeriodicTableProps,
} from '../components/SearchBarWithPeriodicTable';
import { MaterialsInputType, PeriodicTableMode } from '../components/MaterialsInput';
import { getMaterialsInputLocalizedProps, useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';

const meta = {
  title: 'Components/SearchBarWithPeriodicTable',
  component: SearchBarWithPeriodicTable,
  tags: ['autodocs'],
  args: {
    periodicTableMode: PeriodicTableMode.TOGGLE,
    showTypeDropdown: true,
    showSubmitButton: true,
    allowedInputTypes: [
      MaterialsInputType.FORMULA,
      MaterialsInputType.ELEMENTS,
      MaterialsInputType.CHEMICAL_SYSTEM,
      MaterialsInputType.MID,
    ],
  },
} satisfies Meta<typeof SearchBarWithPeriodicTable>;

export default meta;
type Story = StoryObj<typeof meta>;

function CompositeStoryView(args: SearchBarWithPeriodicTableProps) {
  const { locale, t } = useStoryLocale();
  const localized = getMaterialsInputLocalizedProps(locale);
  const [value, setValue] = useState('');

  return (
    <StoryShell
      badge="SearchBarWithPeriodicTable"
      title={t({
        en: 'Composite Search Bar + Periodic Table',
        'zh-CN': '搜索框 + 元素周期表组合组件',
      })}
      subtitle={t({
        en: 'Integrated workflow supporting toggleable or always-visible periodic table selection.',
        'zh-CN': '支持按需展开（TOGGLE）或常驻编辑面板（FOCUS）的完整材料检索输入组件。',
      })}
    >
      <section className="msp-story-card">
        <div className="msp-story-card-body">
          <div style={{ maxWidth: 1120 }}>
            <SearchBarWithPeriodicTable
              {...args}
              placeholder={args.placeholder ?? localized.placeholder}
              submitButtonText={args.submitButtonText ?? localized.submitButtonText}
              elementsSelectHelpText={
                args.elementsSelectHelpText ?? localized.elementsSelectHelpText
              }
              chemicalSystemSelectHelpText={
                args.chemicalSystemSelectHelpText ?? localized.chemicalSystemSelectHelpText
              }
              texts={args.texts ?? localized.texts}
              helpItems={args.helpItems ?? localized.helpItems}
              value={value}
              onChange={setValue}
              onSubmit={(_event, nextValue) => {
                setValue(nextValue ?? '');
              }}
            />
          </div>
        </div>
      </section>
    </StoryShell>
  );
}

export const ToggleTable: Story = {
  render: (args) => <CompositeStoryView {...args} />,
};

export const FocusMode: Story = {
  args: {
    periodicTableMode: PeriodicTableMode.FOCUS,
  },
  render: (args) => <CompositeStoryView {...args} />,
};
