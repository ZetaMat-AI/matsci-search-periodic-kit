import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PeriodicTable, type PeriodicTableProps } from '../components/PeriodicTable';
import { TableLayout } from '../components/SelectableTable';
import { useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';

const meta = {
  title: 'Components/PeriodicTable',
  component: PeriodicTable,
  tags: ['autodocs'],
  args: {
    maxElementSelectable: 6,
    forceTableLayout: TableLayout.FULL,
  },
} satisfies Meta<typeof PeriodicTable>;

export default meta;
type Story = StoryObj<typeof meta>;

function PeriodicTableStoryView(args: PeriodicTableProps) {
  const { t } = useStoryLocale();
  const [enabledElements, setEnabledElements] = useState<string[]>(['Li', 'Fe', 'O']);
  const minWidth =
    args.forceTableLayout === TableLayout.COMPACT
      ? 18 * 42 + 17 * 4
      : args.forceTableLayout === TableLayout.MINI
        ? 18 * 25 + 17 * 2
        : 18 * 62 + 17 * 6;

  return (
    <StoryShell
      badge="PeriodicTable"
      title={t({ en: 'Standalone Periodic Table', 'zh-CN': '独立元素周期表' })}
      subtitle={t({
        en: 'Interactive periodic table supporting Full, Compact, and Mini layouts with configurable max selection limits.',
        'zh-CN': '支持 Full、Compact、Mini 多种密度的交互式元素周期表，可灵活限制最大可选元素数量。',
      })}
    >
      <section className="msp-story-card">
        <div className="msp-story-card-body">
          <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
            <div style={{ minWidth }}>
              <PeriodicTable
                {...args}
                enabledElements={enabledElements}
                onStateChange={(nextState) => {
                  setEnabledElements(
                    Array.isArray(nextState) ? nextState : nextState.enabledElements
                  );
                }}
              />
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <span className="msp-status-pill">
              {t({ en: 'Selected elements', 'zh-CN': '已选元素' })}:{' '}
              <code>
                {enabledElements.length > 0
                  ? enabledElements.join(', ')
                  : t({ en: 'None', 'zh-CN': '无' })}
              </code>
            </span>
          </div>
        </div>
      </section>
    </StoryShell>
  );
}

export const Interactive: Story = {
  render: (args) => <PeriodicTableStoryView {...args} />,
};

export const Compact: Story = {
  args: {
    forceTableLayout: TableLayout.COMPACT,
  },
  render: (args) => <PeriodicTableStoryView {...args} />,
};

export const Mini: Story = {
  args: {
    forceTableLayout: TableLayout.MINI,
  },
  render: (args) => <PeriodicTableStoryView {...args} />,
};
