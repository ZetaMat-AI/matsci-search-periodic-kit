# @zetamat-ai/matsci-search-periodic-kit

[English](./README.md) | [中文](./README.zh-CN.md)

[![npm version](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit.svg)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Live Demo](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785.svg)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.zh-CN.md)

面向材料科学检索场景的轻量 **React** 搜索栏与交互式元素周期表组件库，支持化学式、元素列表、化学体系、材料 ID 与 SMILES 输入。

- **在线 Storybook 演示**：https://zetamat-ai.github.io/matsci-search-periodic-kit/

## 核心特性

- **多模式材料检索**：支持化学式、元素集、化学体系、材料 ID、SMILES、分子式与自由文本输入及自动识别（`MaterialsInputType`）。
- **灵活周期表布局**：支持独立使用或与搜索栏组合（`NONE` / `TOGGLE` / `FOCUS`），内置 `FULL`、`COMPACT`、`MINI`、`MAP` 四种布局与容器查询自适应 `responsive` 模式。
- **精细子路径按需导入**：支持 `/searchbar`、`/periodic-table`、`/composite`、`/tooltip` 与对应分片 CSS（完整压缩包约 `73 kB`）。
- **作用域 CSS 与深色主题**：全部基础规则包裹在 `:where(...)` 且零 `!important`，Token 限定在 `.msp-theme` / `.msp-root`，内置 `theme="dark"` 深色模式。
- **无头国际化、无障碍与零图标依赖**：支持 `texts`、`elementNames` 与开箱即用的 `PERIODIC_KIT_PRESETS`，完整方向键漫游焦点与 ARIA 语义，内置轻量内联 SVG 图标。

## 安装

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
```

Peer 依赖：`react >=18 <20`、`react-dom >=18 <20`。

引入完整样式表（或按子路径引入分片 CSS）：

```ts
import '@zetamat-ai/matsci-search-periodic-kit/style.css';
```

## 快速开始

### 组合式搜索栏 + 元素周期表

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
      onSubmit={(_event, nextValue) => console.log('submit', nextValue)}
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

### 独立元素周期表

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
        setEnabledElements(Array.isArray(nextState) ? nextState : nextState.enabledElements);
      }}
    />
  );
}
```

## 子路径导出与模式

| 子路径 | 主要导出 |
| --- | --- |
| `@zetamat-ai/matsci-search-periodic-kit` | 完整根导出（`SearchBarWithPeriodicTable`、`SearchBar`、`PeriodicTable`、`Tooltip` 及底层原语） |
| `@zetamat-ai/matsci-search-periodic-kit/composite` | `SearchBarWithPeriodicTable` |
| `@zetamat-ai/matsci-search-periodic-kit/searchbar` | `SearchBar`、`MaterialsInput` |
| `@zetamat-ai/matsci-search-periodic-kit/periodic-table` | `PeriodicTable`、`SelectableTable`、`PeriodicTableModeSwitcher`、`PERIODIC_KIT_PRESETS` |
| `@zetamat-ai/matsci-search-periodic-kit/tooltip` | `Tooltip` |
| `@zetamat-ai/matsci-search-periodic-kit/style.css` | 完整样式表（或分片 `/styles/{tokens,primitives,searchbar,periodic-table,composite}.css`） |

- **输入类型（`MaterialsInputType`）**：`FORMULA`、`ELEMENTS`、`CHEMICAL_SYSTEM`、`MID`、`SMILES`、`MOLECULE_FORMULA`、`TEXT`（注：`materialIdPrefixes` 仅用于自动识别并切换至 `MID`，手动选定后不做前缀强校验）。
- **周期表交互模式（`PeriodicTableMode`）**：`NONE`（仅搜索框）、`TOGGLE`（按钮展开/收起）、`FOCUS`（常驻交互面板）。
- **周期表布局（`TableLayout`）**：`FULL`、`COMPACT`、`MINI`、`MAP`。

## 主题定制与国际化

可通过作用域 CSS Token 或 `data-slot` 钩子（`search-shell`、`periodic-panel`、`periodic-table`、`periodic-grid`、`periodic-table-filter`、`tooltip`）轻松覆写样式：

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

快速开启深色主题、容器查询自适应、全 118 号元素可选与内置中文预设：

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

所有内置图标均为轻量内联 SVG，可通过 `icons` / `periodicTableToggleIcon` / `wildcardIcon` / `arrowIcon` 自定义替换。

## 来源与致谢

`@zetamat-ai/matsci-search-periodic-kit`（与配套包 [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit)）在视觉风格与 API 约定上继承自 **Materials Project 团队** 开创的 [`materialsproject/mp-react-components`](https://github.com/materialsproject/mp-react-components)，并围绕 React 18/19、TypeScript、ESM 子路径、Base UI 原语、作用域 CSS Token 与 Vitest 回归测试进行了现代化重构。上游项目的版权声明与协议约束仍以上游仓库为准。

## 开发与发布

```bash
pnpm install
pnpm storybook        # 启动 Storybook（端口 6007）
pnpm check            # TypeScript + Vitest + 构建
pnpm fmt && pnpm lint # Oxfmt & Oxlint 校验
```

发布通过 `pnpm release:prepare <patch|minor|major|version>` 准备版本并推送 `v<version>` tag，由 `.github/workflows/publish-npm.yml` 自动发包至 npm；私有镜像发布参考 `.env.publish.example`。

## 生态、贡献与协议

**ZetaMat-AI** 配套开源组件库：

- [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit) — 交互式 3D 晶体结构与声子动画查看器
- [`@zetamat-ai/matsci-plot-kit`](https://github.com/ZetaMat-AI/matsci-plot-kit) — 材料科学图表组件库（能带/DOS、声子、力学极坐标、光学光谱、2D/3D 相图）

欢迎 **Star**、提交 **Issue** 与 **Pull Request**，详见 [中文贡献指南](./CONTRIBUTING.zh-CN.md)（[English](./CONTRIBUTING.md)）及 [CHANGELOG.md](./CHANGELOG.md)。

本项目基于 [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)（`LicenseRef-MITNC-1.0`）开源。部分组件设计与元素周期表数据/API 约定源自 [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components)。
