import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar } from '../components/SearchBar';
import { Tooltip } from '../components/Tooltip';
import { MaterialsInputType } from '../components/MaterialsInput';
import { getMaterialsInputLocalizedProps, useStoryLocale } from './storyI18n';
import { StoryShell } from './storyShell';

const meta = {
  title: 'Showcase/Theming & Tooltips',
  component: SearchBar,
  parameters: {
    controls: { disable: true },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const THEME_DEMOS = [
  {
    id: 'default',
    className: '',
    title: { en: 'Default Theme', 'zh-CN': '默认主题' },
    cssSnippet: '.msp-theme { --msp-color-primary: #3273dc; --msp-border-radius: 4px; }',
  },
  {
    id: 'emerald',
    className: 'msp-theme-emerald',
    title: { en: 'Emerald Lab Theme', 'zh-CN': '翠绿科研主题' },
    cssSnippet: '.msp-theme { --msp-color-primary: #0f766e; --msp-border-radius: 8px; }',
  },
  {
    id: 'indigo',
    className: 'msp-theme-indigo',
    title: { en: 'Indigo Studio Theme', 'zh-CN': '靛蓝现代主题' },
    cssSnippet: '.msp-theme { --msp-color-primary: #4f46e5; --msp-border-radius: 10px; }',
  },
  {
    id: 'amber',
    className: 'msp-theme-amber',
    title: { en: 'Amber Accent Theme', 'zh-CN': '琥珀暖色主题' },
    cssSnippet: '.msp-theme { --msp-color-primary: #b45309; --msp-border-radius: 6px; }',
  },
] as const;

function ThemingAndTooltipsView() {
  const { locale, t } = useStoryLocale();
  const localized = getMaterialsInputLocalizedProps(locale);
  const [values, setValues] = useState<Record<string, string>>({
    default: 'LiFePO4',
    emerald: 'SrTiO3',
    indigo: 'BaTiO3',
    amber: 'mp-149',
  });

  return (
    <StoryShell
      badge={t({
        en: 'Scoped CSS Tokens & Base UI Tooltip',
        'zh-CN': '作用域 CSS 变量主题与独立 Tooltip',
      })}
      title={t({
        en: 'Scoped Theming & Tooltip Primitive',
        'zh-CN': '主题变量覆盖与 Tooltip 原语',
      })}
      subtitle={t({
        en: 'All design tokens are scoped to `.msp-theme` / `.msp-root` without polluting global `:root`. Override CSS custom properties per container to match any host brand.',
        'zh-CN': '设计 token 仅作用在 `.msp-theme` / `.msp-root` 根节点上，不污染全局 `:root`。不同容器可独立覆盖配色与圆角，轻松适配宿主品牌。',
      })}
    >
      <div className="msp-story-stack">
        <div className="msp-story-grid-2">
          {THEME_DEMOS.map((theme) => (
            <section key={theme.id} className="msp-story-card">
              <div className="msp-story-card-header">
                <h2 className="msp-story-card-title">{t(theme.title)}</h2>
                <p className="msp-story-card-subtitle">
                  <code>{theme.cssSnippet}</code>
                </p>
              </div>
              <div className="msp-story-card-body">
                <div className={`msp-theme ${theme.className}`}>
                  <SearchBar
                    value={values[theme.id] ?? ''}
                    onChange={(next) =>
                      setValues((prev) => ({
                        ...prev,
                        [theme.id]: next,
                      }))
                    }
                    placeholder={localized.placeholder}
                    submitButtonText={localized.submitButtonText}
                    texts={localized.texts}
                    showTypeDropdown
                    showSubmitButton
                    allowedInputTypes={[
                      MaterialsInputType.FORMULA,
                      MaterialsInputType.ELEMENTS,
                      MaterialsInputType.CHEMICAL_SYSTEM,
                      MaterialsInputType.MID,
                    ]}
                  />
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="msp-story-card">
          <div className="msp-story-card-header">
            <h2 className="msp-story-card-title">
              {t({ en: 'Standalone Tooltip Primitive', 'zh-CN': '独立 Tooltip 组件原语' })}
            </h2>
            <p className="msp-story-card-subtitle">
              {t({
                en: 'Exported via `@zetamat-ai/matsci-search-periodic-kit/tooltip` and powered by `@base-ui/react`. Hover the triggers below.',
                'zh-CN': '通过 `@zetamat-ai/matsci-search-periodic-kit/tooltip` 按需导出，底层基于 `@base-ui/react`。将鼠标悬停在下方按钮查看效果。',
              })}
            </p>
          </div>
          <div className="msp-story-card-body">
            <div className="msp-tooltip-demo-grid">
              {(['top', 'right', 'bottom', 'left'] as const).map((place) => (
                <Tooltip
                  key={place}
                  place={place}
                  trigger={
                    <button type="button" className="msp-chip">
                      {t({
                        en: `Hover (${place})`,
                        'zh-CN': `悬停方向：${place}`,
                      })}
                    </button>
                  }
                >
                  {t({
                    en: `Tooltip positioned on the ${place} side.`,
                    'zh-CN': `显示在 ${place} 方向的轻量 Tooltip 提示。`,
                  })}
                </Tooltip>
              ))}
              <Tooltip
                place="top"
                multiline
                clickable
                trigger={
                  <button type="button" className="msp-chip is-active">
                    {t({ en: 'Multiline + Hoverable', 'zh-CN': '多行 + 可悬停交互' })}
                  </button>
                }
              >
                {t({
                  en: 'Useful for explaining chemical system notation such as Li-Fe-P-O or wildcard formulas like Fe*O*.',
                  'zh-CN': '适合用于解释化学体系写法（如 Li-Fe-P-O）或通配化学式（如 Fe*O*）。',
                })}
              </Tooltip>
            </div>
          </div>
        </section>
      </div>
    </StoryShell>
  );
}

export const ThemingAndTooltips: Story = {
  render: () => <ThemingAndTooltipsView />,
};
