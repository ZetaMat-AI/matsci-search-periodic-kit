import clsx from 'clsx';
import { type ComponentType, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PeriodicTable, type PeriodicTableProps } from '../components/PeriodicTable';
import { TableLayout } from '../components/SelectableTable';
import { PERIODIC_TABLE_ZH_NAMES } from '../i18n';
import { TABLE_V2 } from '../data/periodic-table/table-v2';
import { useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';
import './periodic-table-reference.css';

const POST_118_SYMBOLS = TABLE_V2.filter(
  (element) => typeof element.number === 'number' && element.number > 118
).map((element) => element.symbol);

type ReferenceLocale = 'zh-CN' | 'en-US';

interface PeriodicTableReferenceStoryProps extends PeriodicTableProps {
  locale?: ReferenceLocale;
}

const meta = {
  title: 'Showcase/PeriodicTable Reference Style',
  component: PeriodicTable as ComponentType<PeriodicTableReferenceStoryProps>,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    maxElementSelectable: 6,
    forceTableLayout: TableLayout.FULL,
    showAxes: true,
  },
  argTypes: {
    forceTableLayout: {
      control: false,
    },
    locale: {
      control: 'inline-radio',
      options: ['zh-CN', 'en-US'],
    },
  },
} satisfies Meta<PeriodicTableReferenceStoryProps>;

export default meta;
type Story = StoryObj<typeof meta>;

function StyledReferenceView(args: PeriodicTableReferenceStoryProps) {
  const { locale: storyLocale, t } = useStoryLocale();
  const resolvedLocale: ReferenceLocale =
    args.locale ?? (storyLocale === 'zh-CN' ? 'zh-CN' : 'en-US');
  const { locale: _locale, ...tableArgs } = args;
  const [enabledElements, setEnabledElements] = useState<string[]>(['Li', 'Fe', 'O']);
  const hiddenElements = useMemo(
    () => Array.from(new Set([...(tableArgs.hiddenElements ?? []), ...POST_118_SYMBOLS])),
    [tableArgs.hiddenElements]
  );

  return (
    <StoryShell
      badge={t({ en: 'Reference Layout · Period & Group Axes', 'zh-CN': '参考样式 · 周期与族坐标轴' })}
      title={t({ en: 'Periodic Table Reference Style', 'zh-CN': '元素周期表参考样式' })}
      subtitle={t({
        en: 'Full 118-element periodic table with period/group axes (`showAxes`) and custom host styling.',
        'zh-CN': '完整 118 号元素周期表，开启周期/族参考坐标轴（`showAxes`）与宿主定制样式。',
      })}
    >
      <div className="ms-pt-reference-story-shell" data-locale={resolvedLocale}>
        <PeriodicTable
          {...tableArgs}
          className={clsx('ms-pt-reference-table', tableArgs.className)}
          forceTableLayout={TableLayout.FULL}
          showElementName
          showDetailCard={false}
          elementNames={resolvedLocale === 'zh-CN' ? PERIODIC_TABLE_ZH_NAMES : undefined}
          hiddenElements={hiddenElements}
          enabledElements={enabledElements}
          onStateChange={(nextState) => {
            setEnabledElements(Array.isArray(nextState) ? nextState : nextState.enabledElements);
          }}
        />
        <div style={{ marginTop: 14 }}>
          <span className="msp-status-pill">
            {resolvedLocale === 'zh-CN' ? '已选元素' : 'Selected'}:{' '}
            <code>
              {enabledElements.length > 0
                ? enabledElements.join(', ')
                : resolvedLocale === 'zh-CN'
                  ? '无'
                  : 'None'}
            </code>
          </span>
        </div>
      </div>
    </StoryShell>
  );
}

export const StyledReference: Story = {
  render: (args) => <StyledReferenceView {...args} />,
};
