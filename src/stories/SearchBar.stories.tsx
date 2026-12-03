import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar, type SearchBarProps } from '../components/SearchBar';
import { MaterialsInputType } from '../components/MaterialsInput';
import { getMaterialsInputLocalizedProps, useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';

const meta = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  args: {
    showTypeDropdown: true,
    showSubmitButton: true,
    allowedInputTypes: [
      MaterialsInputType.FORMULA,
      MaterialsInputType.ELEMENTS,
      MaterialsInputType.CHEMICAL_SYSTEM,
      MaterialsInputType.MID,
    ],
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

function SearchBarStoryView({
  args,
  withHelp = false,
}: {
  args: SearchBarProps;
  withHelp?: boolean;
}) {
  const { locale, t } = useStoryLocale();
  const localized = getMaterialsInputLocalizedProps(locale);
  const [value, setValue] = useState('');

  return (
    <StoryShell
      badge="SearchBar"
      title={t({ en: 'Standalone Search Bar', 'zh-CN': '独立材料搜索框' })}
      subtitle={t({
        en: 'Lightweight materials query input with automatic formula, element, chemical system, and material ID detection.',
        'zh-CN': '轻量级材料检索输入框，自动识别化学式、元素列表、化学体系与 Material ID。',
      })}
    >
      <section className="msp-story-card">
        <div className="msp-story-card-body">
          <div style={{ maxWidth: 920 }}>
            <SearchBar
              {...args}
              placeholder={args.placeholder ?? localized.placeholder}
              submitButtonText={args.submitButtonText ?? localized.submitButtonText}
              texts={args.texts ?? localized.texts}
              helpItems={withHelp ? localized.helpItems : args.helpItems}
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

export const Basic: Story = {
  render: (args) => <SearchBarStoryView args={args} />,
};

export const WithHelpItems: Story = {
  render: (args) => <SearchBarStoryView args={args} withHelp />,
};
