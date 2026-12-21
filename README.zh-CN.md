# @zetamat-ai/matsci-search-periodic-kit

[中文](./README.zh-CN.md) | [English](./README.md)

[![npm version](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit.svg)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Live Demo](https://img.shields.io/badge/Storybook-%E5%9C%A8%E7%BA%BF%E6%BC%94%E7%A4%BA-ff4785.svg)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.zh-CN.md)

`@zetamat-ai/matsci-search-periodic-kit` 是一个面向材料科学检索场景的开源 React 搜索栏与交互式元素周期表组件包。

- **在线 Storybook 演示**：https://zetamat-ai.github.io/matsci-search-periodic-kit/

## 概览

`matsci-search-periodic-kit` 为材料数据库与科研应用提供可复用的搜索输入和元素周期表组件，适用于以下场景：

- 需要支持化学式、元素列表、化学体系、Material ID、SMILES 等输入方式的材料搜索框
- 需要独立可交互的元素周期表（支持多种布局与选择模式）
- 需要“搜索输入 + 周期表选择”联动组合工作流
- 需要轻量、支持子路径按需导入、样式边界清晰且易于宿主覆盖主题的 CSS

如果本项目对你有帮助，欢迎到 [GitHub](https://github.com/ZetaMat-AI/matsci-search-periodic-kit) 点个 **Star**，也非常欢迎提交 **Issue** 和 **Pull Request**！

## 来源与致谢

`@zetamat-ai/matsci-search-periodic-kit`（以及同系列组件包 [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit)）均是从 `matsci-ui` 中单独抽取出来的独立组件包，而 `matsci-ui` 是在 Materials Project 团队维护的 [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components) 基础上升级优化而来。

本组件包基本延续了 Materials Project（MP）的视觉风格与组件 API 设计，同时重点做了性能优化与现代化前端适配，包括：

- 面向现代 React（18/19）、TypeScript、ESM、Base UI 原语与独立 npm 包交付的工程化适配
- 清晰的子路径按需导出（`searchbar`、`periodic-table`、`composite`、`tooltip`），降低宿主打包含量
- 作用域隔离的 CSS 变量体系（不污染全局 `:root`，不依赖 Less 构建）
- 化学式解析、周期表交互细节优化与完整的 Vitest 自动化回归测试

衷心感谢 **Materials Project（MP）团队** 及 [`mp-react-components`](https://github.com/materialsproject/mp-react-components) 的所有贡献者在材料科学前端组件生态中的奠基性开源工作。上游项目的许可、版权声明和使用边界以其仓库中的最新说明为准。

## 安装

直接从 npm 公共仓库安装：

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
# 或
npm install @zetamat-ai/matsci-search-periodic-kit
```

Peer Dependencies：

- `react >=18 <20`
- `react-dom >=18 <20`

## 组件面

稳定的一层对外组件包括：

- `SearchBar`：仅搜索输入框
- `PeriodicTable`：独立元素周期表
- `SearchBarWithPeriodicTable`：搜索输入与周期表组合
- `Tooltip`：独立 Tooltip 原语

如果你需要更细粒度的集成，也可以使用较底层的导出，例如：

- `MaterialsInput`
- `SelectableTable`
- `PeriodicTableModeSwitcher`

## 快速开始

### 组合搜索 + 周期表

```tsx
import { useState } from 'react';
import {
  MaterialsInputType,
  PeriodicTableMode,
  SearchBarWithPeriodicTable,
} from '@zetamat-ai/matsci-search-periodic-kit';
import '@zetamat-ai/matsci-search-periodic-kit/style.css';

export function Example() {
  const [value, setValue] = useState('');

  return (
    <SearchBarWithPeriodicTable
      value={value}
      onChange={setValue}
      onSubmit={(_event, nextValue) => {
        console.log('submit', nextValue);
      }}
      periodicTableMode={PeriodicTableMode.TOGGLE}
      allowedInputTypes={[
        MaterialsInputType.FORMULA,
        MaterialsInputType.ELEMENTS,
        MaterialsInputType.CHEMICAL_SYSTEM,
        MaterialsInputType.MID,
      ]}
      materialIdPrefixes={['mp-', 'mvc-', 'custom-']}
      placeholder="搜索材料"
      showTypeDropdown
      showSubmitButton
    />
  );
}
```

### 仅搜索输入

```tsx
import { SearchBar } from '@zetamat-ai/matsci-search-periodic-kit/searchbar';
import '@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/searchbar.css';
```

### 独立周期表

```tsx
import { useState } from 'react';
import {
  PeriodicTable,
  TableLayout,
} from '@zetamat-ai/matsci-search-periodic-kit/periodic-table';
import '@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/periodic-table.css';

export function PeriodicTableExample() {
  const [enabledElements, setEnabledElements] = useState(['Li', 'Fe', 'O']);

  return (
    <PeriodicTable
      enabledElements={enabledElements}
      forceTableLayout={TableLayout.FULL}
      maxElementSelectable={6}
      onStateChange={(nextState) => {
        setEnabledElements(
          Array.isArray(nextState) ? nextState : nextState.enabledElements
        );
      }}
    />
  );
}
```

## 输入与布局模式

常见输入类型（`MaterialsInputType`）：

- `MaterialsInputType.FORMULA`
- `MaterialsInputType.ELEMENTS`
- `MaterialsInputType.CHEMICAL_SYSTEM`
- `MaterialsInputType.MID`
- `MaterialsInputType.SMILES`
- `MaterialsInputType.MOLECULE_FORMULA`
- `MaterialsInputType.TEXT`

> 说明：`materialIdPrefixes` 只用于自动识别并切换到 `MaterialsInputType.MID`，不会作为 Material ID 模式本身的输入校验；显式选择 Material ID 后，前缀限制应由宿主侧处理。

常见周期表交互模式（`PeriodicTableMode`）：

- `PeriodicTableMode.NONE`：只显示搜索输入框
- `PeriodicTableMode.TOGGLE`：点击按钮展开/收起周期表
- `PeriodicTableMode.FOCUS`：将周期表作为持续可见的编辑面板

常见周期表布局（`TableLayout`）：

- `TableLayout.FULL`
- `TableLayout.COMPACT`
- `TableLayout.MINI`
- `TableLayout.MAP`

## 样式、响应式与主题定制

完整样式入口：

```ts
import '@zetamat-ai/matsci-search-periodic-kit/style.css';
```

按需样式入口：

- `@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/searchbar.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/periodic-table.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/composite.css`

周期表核心样式统一使用 `:where(...)` 低权重作用域且不包含 `!important`，宿主覆盖样式无需再靠 `!important` 硬盖。设计 token 作用在包根节点上而非全局 `:root`：

- 作用域选择器：`.msp-theme`、`.msp-root`、`.msp-tooltip`
- 内置深色主题：支持 `theme="dark"` prop、`data-theme="dark"` 或 `.msp-theme-dark` / `.ms-theme-dark`
- 内置容器查询自适应：在 `PeriodicTable` / `SelectableTable` 开启 `responsive`（或在 `SearchBarWithPeriodicTable` / `MaterialsInput` 开启 `periodicTableResponsive`）即可自适应任意宽度的侧边栏或弹窗容器

常用覆盖锚点：

- `data-slot="search-shell"`
- `data-slot="periodic-panel"`
- `data-slot="periodic-table"`
- `data-slot="periodic-grid"`
- `data-slot="periodic-table-filter"`
- `data-slot="tooltip"`

宿主样式覆盖示例：

```css
.msp-theme {
  --msp-color-primary: #0f766e;
  --msp-border-radius: 8px;
  --ms-pt-cell-radius: 4px;
}

.msp-root [data-slot='periodic-grid'] {
  gap: 3px;
}
```

## 国际化（i18n）、无障碍与图标

- **Headless 文案 + 可按需摇树的语言预设**：支持通过 `texts` 覆写全部文案、`elementNames` 自定义元素名称（同步作用于元素格、悬停详情卡和 `aria-label`），并按需导出开箱即用的语言预设（`PERIODIC_KIT_PRESETS`、`PERIODIC_TABLE_ZH_NAMES`、`TABLE_FILTER_TEXTS_ZH_CN` 等）。
- **展示与选择能力可配置**：提供 `showElementName`、`showAtomicNumber`、`showDetailCard` 控制元素格与详情卡片显隐；支持 `defaultDisabledElements={[]}` 放开全部 118 个元素；提供 `onSelectionLimitReached` 回调响应上限提示。
- **键盘导航与 ARIA**：周期表支持 roving `tabIndex` 与方向键（`ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End`）网格导航，元素与筛选按钮支持 `aria-pressed`，模式切换器采用语义化 `<button role="tab">`。
- **零外部图标依赖**：内置图标全部为轻量内联 SVG（不再依赖 `lucide-react`），并支持通过 `icons` / `periodicTableToggleIcon` / `wildcardIcon` / `arrowIcon` 按需替换。

```tsx
import {
  PeriodicTable,
  PERIODIC_KIT_PRESETS,
} from '@zetamat-ai/matsci-search-periodic-kit/periodic-table';

<PeriodicTable
  responsive
  theme="dark"
  showElementName
  defaultDisabledElements={[]}
  elementNames={PERIODIC_KIT_PRESETS['zh-CN'].elementNames}
  texts={PERIODIC_KIT_PRESETS['zh-CN'].selectableTable}
/>;
```

## 体积与接入建议

如果你希望宿主侧尽量轻量：

- 只用某一个能力时，优先使用子路径导入：
  `@zetamat-ai/matsci-search-periodic-kit/searchbar`、
  `@zetamat-ai/matsci-search-periodic-kit/periodic-table`、
  `@zetamat-ai/matsci-search-periodic-kit/composite`、
  `@zetamat-ai/matsci-search-periodic-kit/tooltip`
- 样式也尽量按最小入口引入，不一定总是使用 `style.css`
- 只有在明确需要较完整组件集时，再用根入口

当前打包结果的主要特征：

- tarball 大小大约 `73 kB`
- 最大的发布模块是周期表数据文件 `dist/data/periodic-table/table-v2.js`
- 这部分体积主要是功能性数据成本，因此实际更有效的优化方式是“按入口按需使用”，而不是在包内部继续做复杂拆分

## 开发命令

常用命令：

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm check
pnpm storybook
pnpm build-storybook
pnpm release:pack
```

已经配置了 `prepack`，因此 `npm pack` 和 `npm publish` 时会自动先构建 `dist`，不需要手动先跑一次 `build`。

## 发布

常见发布命令：

```bash
pnpm release:prepare patch
pnpm release:prepare 0.2.0 --notes "Expose Tooltip entry point"
pnpm release:publish:npm
pnpm release:publish:mirror
pnpm release minor --notes-file ./release-notes.md
```

- **开源版发布到 npm（`@zetamat-ai/matsci-search-periodic-kit`）**：推荐通过 GitHub Actions（`.github/workflows/publish-npm.yml`）自动发布——推送与 `package.json` 版本一致的 tag（如 `v0.1.0`）或在 Actions 页面手动触发。
- **发布到自定义/私有镜像源**：复制 `.env.publish.example` 为 `.env.publish.local`（已被 `.gitignore` 忽略），配置 `MIRROR_REGISTRY`、`MIRROR_SCOPE`、`MIRROR_NPMRC` 后执行 `pnpm release:publish:mirror`。

## 参与贡献

非常欢迎 **Star**、**Issue** 和 **Pull Request**！

如果这个组件包对你的研究或产品有帮助，欢迎在 [GitHub 仓库](https://github.com/ZetaMat-AI/matsci-search-periodic-kit) 点个 Star 支持我们。

欢迎在以下方向直接参与贡献：

- bug 修复与回归测试补充
- 文档改进与使用示例补充
- 交互与可访问性优化
- 性能优化
- 国际化与多语言支持

提交代码前请先阅读 [中文贡献指南](./CONTRIBUTING.zh-CN.md)（[Contributing Guide](./CONTRIBUTING.md)），了解本地开发、检查命令与 PR 规范。如果你计划引入较大的行为或 API 变更，建议先提交 [Issue](https://github.com/ZetaMat-AI/matsci-search-periodic-kit/issues) 沟通目标与兼容性影响。

## 开源协议

本项目基于 [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)（`LicenseRef-MITNC-1.0`）发布。
部分组件设计与元素周期表数据/API 约定源自 [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components)，请同时遵守上游仓库的许可证与声明。
