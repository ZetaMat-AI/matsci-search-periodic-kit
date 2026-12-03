import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchBarWithPeriodicTable } from '../components/SearchBarWithPeriodicTable';
import {
  MaterialsInputType,
  type MaterialsInputTypeId,
  PeriodicTableMode,
  TableLayout,
} from '../components/MaterialsInput';
import { getMaterialsInputLocalizedProps, useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';

const meta = {
  title: 'Overview/Interactive Playground',
  component: SearchBarWithPeriodicTable,
  parameters: {
    controls: { disable: true },
  },
} satisfies Meta<typeof SearchBarWithPeriodicTable>;

export default meta;
type Story = StoryObj<typeof meta>;

const QUERY_PRESETS = [
  { label: 'LiFePO4', hint: { en: 'Formula', 'zh-CN': '化学式' } },
  { label: 'SrTiO3', hint: { en: 'Perovskite', 'zh-CN': '钙钛矿' } },
  { label: 'Li-Fe-O', hint: { en: 'Chemsys', 'zh-CN': '化学体系' } },
  { label: 'Li,Mn,Ni,O', hint: { en: 'Elements', 'zh-CN': '包含元素' } },
  { label: 'mp-149', hint: { en: 'Material ID', 'zh-CN': '材料 ID' } },
  { label: 'Fe*O*', hint: { en: 'Wildcard', 'zh-CN': '通配式' } },
];

function InteractivePlaygroundView() {
  const { locale, t } = useStoryLocale();
  const localized = getMaterialsInputLocalizedProps(locale);

  const [value, setValue] = useState('LiFePO4');
  const [inputType, setInputType] = useState<MaterialsInputTypeId>(MaterialsInputType.FORMULA);
  const [periodicTableMode, setPeriodicTableMode] = useState<PeriodicTableMode>(
    PeriodicTableMode.FOCUS
  );
  const [periodicTableLayout, setPeriodicTableLayout] = useState<TableLayout>(TableLayout.COMPACT);
  const [showTypeDropdown, setShowTypeDropdown] = useState(true);
  const [showSubmitButton, setShowSubmitButton] = useState(true);
  const [hideWildcardButton, setHideWildcardButton] = useState(false);
  const [maxElementSelectable, setMaxElementSelectable] = useState(6);
  const [submissions, setSubmissions] = useState<Array<{ value: string; type: string; time: string }>>(
    []
  );

  return (
    <StoryShell
      badge={t({
        en: '@zetamat-ai/matsci-search-periodic-kit · Interactive Demo',
        'zh-CN': '@zetamat-ai/matsci-search-periodic-kit · 交互演练场',
      })}
      title={t({
        en: 'Materials Search & Periodic Table Playground',
        'zh-CN': '材料搜索栏与元素周期表交互演练场',
      })}
      subtitle={t({
        en: 'Try typing chemical formulas, clicking periodic table elements, switching interaction modes and table layouts, and inspecting auto-detected query types and submit payloads.',
        'zh-CN': '体验化学式输入、点击元素周期表联动拼接、切换展开/常驻模式与布局密度，并实时查看自动识别的输入类型与提交回调。',
      })}
    >
      <div className="msp-story-stack">
        <div className="msp-control-bar">
          <div className="msp-control-group">
            <span className="msp-control-label">
              {t({ en: 'Quick Query Presets', 'zh-CN': '快捷查询样例' })}
            </span>
            <div className="msp-chip-row">
              {QUERY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className={`msp-chip ${value === preset.label ? 'is-active' : ''}`}
                  onClick={() => setValue(preset.label)}
                >
                  <span>{preset.label}</span>
                  <span style={{ opacity: 0.72, fontWeight: 500 }}>· {t(preset.hint)}</span>
                </button>
              ))}
              <button type="button" className="msp-chip" onClick={() => setValue('')}>
                {t({ en: 'Clear', 'zh-CN': '清空' })}
              </button>
            </div>
          </div>

          <div className="msp-control-group">
            <span className="msp-control-label">
              {t({ en: 'Periodic Table Mode', 'zh-CN': '周期表交互模式' })}
            </span>
            <div className="msp-chip-row">
              {[
                { value: PeriodicTableMode.FOCUS, label: 'FOCUS' },
                { value: PeriodicTableMode.TOGGLE, label: 'TOGGLE' },
                { value: PeriodicTableMode.NONE, label: 'NONE' },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`msp-chip ${periodicTableMode === item.value ? 'is-active' : ''}`}
                  onClick={() => setPeriodicTableMode(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="msp-control-group">
            <span className="msp-control-label">
              {t({ en: 'Table Layout', 'zh-CN': '周期表布局' })}
            </span>
            <div className="msp-chip-row">
              {[TableLayout.FULL, TableLayout.COMPACT, TableLayout.MINI].map((layout) => (
                <button
                  key={layout}
                  type="button"
                  className={`msp-chip ${periodicTableLayout === layout ? 'is-active' : ''}`}
                  onClick={() => setPeriodicTableLayout(layout)}
                >
                  {layout.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="msp-control-group">
            <span className="msp-control-label">
              {t({ en: 'Options', 'zh-CN': '功能开关' })}
            </span>
            <div className="msp-chip-row" style={{ gap: 12, paddingTop: 4 }}>
              <label className="msp-checkbox-item">
                <input
                  type="checkbox"
                  checked={showTypeDropdown}
                  onChange={(e) => setShowTypeDropdown(e.target.checked)}
                />
                <span>{t({ en: 'Type Dropdown', 'zh-CN': '类型下拉' })}</span>
              </label>
              <label className="msp-checkbox-item">
                <input
                  type="checkbox"
                  checked={showSubmitButton}
                  onChange={(e) => setShowSubmitButton(e.target.checked)}
                />
                <span>{t({ en: 'Submit Button', 'zh-CN': '搜索按钮' })}</span>
              </label>
              <label className="msp-checkbox-item">
                <input
                  type="checkbox"
                  checked={!hideWildcardButton}
                  onChange={(e) => setHideWildcardButton(!e.target.checked)}
                />
                <span>{t({ en: 'Wildcard (*)', 'zh-CN': '通配符按钮' })}</span>
              </label>
              <label className="msp-checkbox-item">
                <span>{t({ en: 'Max elements:', 'zh-CN': '最多可选：' })}</span>
                <select
                  value={maxElementSelectable}
                  onChange={(e) => setMaxElementSelectable(Number(e.target.value))}
                  style={{
                    borderRadius: 6,
                    border: '1px solid #c6d6ec',
                    padding: '2px 6px',
                    fontSize: 12,
                  }}
                >
                  {[3, 6, 10, 20].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <section className="msp-story-card">
          <div className="msp-story-card-header">
            <h2 className="msp-story-card-title">SearchBarWithPeriodicTable</h2>
            <p className="msp-story-card-subtitle">
              {t({
                en: 'Type directly in the input or click elements on the periodic table to build formulas, element sets, or chemical systems.',
                'zh-CN': '可直接在搜索框输入，或点击下方元素周期表快速拼装化学式、元素集合与化学体系。',
              })}
            </p>
          </div>
          <div className="msp-story-card-body">
            <div style={{ maxWidth: 1180 }}>
              <SearchBarWithPeriodicTable
                value={value}
                type={inputType}
                onChange={setValue}
                onInputTypeChange={setInputType}
                onSubmit={(_event, nextValue) => {
                  const submitted = nextValue ?? value;
                  setValue(submitted);
                  setSubmissions((prev) => [
                    {
                      value: submitted,
                      type: inputType,
                      time: new Date().toLocaleTimeString(),
                    },
                    ...prev.slice(0, 4),
                  ]);
                }}
                periodicTableMode={periodicTableMode}
                periodicTableLayout={periodicTableLayout}
                showTypeDropdown={showTypeDropdown}
                showSubmitButton={showSubmitButton}
                hideWildcardButton={hideWildcardButton}
                maxElementSelectable={maxElementSelectable}
                allowedInputTypes={[
                  MaterialsInputType.FORMULA,
                  MaterialsInputType.ELEMENTS,
                  MaterialsInputType.CHEMICAL_SYSTEM,
                  MaterialsInputType.MID,
                  MaterialsInputType.SMILES,
                ]}
                materialIdPrefixes={['mp-', 'mvc-', 'zm-']}
                placeholder={localized.placeholder}
                submitButtonText={localized.submitButtonText}
                elementsSelectHelpText={localized.elementsSelectHelpText}
                chemicalSystemSelectHelpText={localized.chemicalSystemSelectHelpText}
                texts={localized.texts}
                helpItems={localized.helpItems}
              />
            </div>
          </div>
        </section>

        <section className="msp-story-card">
          <div className="msp-story-card-header">
            <h2 className="msp-story-card-title">
              {t({ en: 'Live State & Submit Inspector', 'zh-CN': '实时状态与提交事件观测' })}
            </h2>
          </div>
          <div className="msp-story-card-body">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <span className="msp-status-pill">
                {t({ en: 'Current Value', 'zh-CN': '当前值' })}: <code>{value || '(empty)'}</code>
              </span>
              <span className="msp-status-pill">
                {t({ en: 'Detected Type', 'zh-CN': '识别类型' })}: <code>{inputType}</code>
              </span>
              <span className="msp-status-pill">
                {t({ en: 'Submissions', 'zh-CN': '提交次数' })}: <code>{submissions.length}</code>
              </span>
            </div>
            <pre className="msp-code-box">
              {JSON.stringify(
                {
                  value,
                  inputType,
                  periodicTableMode,
                  periodicTableLayout,
                  recentSubmissions: submissions,
                },
                null,
                2
              )}
            </pre>
          </div>
        </section>
      </div>
    </StoryShell>
  );
}

export const InteractivePlayground: Story = {
  render: () => <InteractivePlaygroundView />,
};
