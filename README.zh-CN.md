<img src="https://raw.githubusercontent.com/ZetaMat-AI/matsci-search-periodic-kit/main/docs/assets/logo.svg" width="52" height="52" align="left" alt="@zetamat-ai/matsci-search-periodic-kit logo" />

# @zetamat-ai/matsci-search-periodic-kit

[简体中文](./README.zh-CN.md) · [English](./README.md)

[![npm](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit?style=flat-square)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Storybook](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785?style=flat-square)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License](https://img.shields.io/badge/License-MITNC--1.0-dc2626?style=flat-square)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-16a34a?style=flat-square)](./CONTRIBUTING.zh-CN.md)

面向材料科学应用的轻量 **React** 材料搜索栏与交互式元素周期表组件库，支持化学式、元素集合、化学体系、Material ID 与 SMILES 输入。

- **在线 Storybook 演示**：https://zetamat-ai.github.io/matsci-search-periodic-kit/

## 核心特性

- **多模式材料检索**：自动识别化学式、元素列表、化学体系、Material ID、SMILES 与自由文本（`MaterialsInputType`）。
- **自适应元素周期表**：支持独立展示或与搜索框联动（`NONE` / `TOGGLE` / `FOCUS`），提供 `FULL`、`COMPACT`、`MINI`、`MAP` 四种布局及容器查询自适应。
- **细粒度子路径与作用域主题**：按需引入 `/composite`、`/searchbar`、`/periodic-table` 及对应样式，内置 `light` / `dark` 主题、中英双语预设与完整键盘无障碍导航。

## 安装

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
```

Peer 依赖：`react >=18 <20`、`react-dom >=18 <20`。

## 快速上手

```tsx
import { useState } from "react";
import {
  MaterialsInputType,
  PeriodicTableMode,
  SearchBarWithPeriodicTable,
} from "@zetamat-ai/matsci-search-periodic-kit";
import "@zetamat-ai/matsci-search-periodic-kit/style.css";

export function MaterialsSearchBox() {
  const [value, setValue] = useState("");

  return (
    <SearchBarWithPeriodicTable
      value={value}
      onChange={setValue}
      onSubmit={(_e, next) => console.log("submit", next)}
      periodicTableMode={PeriodicTableMode.TOGGLE}
      allowedInputTypes={[
        MaterialsInputType.FORMULA,
        MaterialsInputType.ELEMENTS,
        MaterialsInputType.CHEMICAL_SYSTEM,
        MaterialsInputType.MID,
      ]}
      showTypeDropdown
      showSubmitButton
    />
  );
}
```

## 子路径导出

| 子路径                                                               | 导出内容                                                                                      |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `@zetamat-ai/matsci-search-periodic-kit`                             | 全量根导出（`SearchBarWithPeriodicTable`、`SearchBar`、`PeriodicTable`、`Tooltip`）           |
| `@zetamat-ai/matsci-search-periodic-kit/composite` · `/searchbar`    | `SearchBarWithPeriodicTable`、`SearchBar`、`MaterialsInput`                                   |
| `@zetamat-ai/matsci-search-periodic-kit/periodic-table` · `/tooltip` | `PeriodicTable`、`SelectableTable`、`PERIODIC_KIT_PRESETS`、`Tooltip`                         |
| `@zetamat-ai/matsci-search-periodic-kit/style.css`                   | 完整样式表（或按需引入 `/styles/{tokens,primitives,searchbar,periodic-table,composite}.css`） |

## ZetaMat-AI MatSci 开源矩阵与协议

- [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit) — 3D 晶体结构与声子动画查看器
- [`@zetamat-ai/matsci-plot-kit`](https://github.com/ZetaMat-AI/matsci-plot-kit) — 能带/态密度、声子谱、力学极坐标、光学谱与多元相图
- [`@zetamat-ai/matsci-hypergraph-kit`](https://github.com/ZetaMat-AI/matsci-hypergraph-kit) — WebGL2 材料知识图谱与超图组件库
- [`@zetamat-ai/matsci-device-viewer-kit`](https://github.com/ZetaMat-AI/matsci-device-viewer-kit) — 3D 多层薄膜与光电器件叠层结构查看器

部分周期表交互与数据约定演进自 [`materialsproject/mp-react-components`](https://github.com/materialsproject/mp-react-components)。详见 [贡献指南](./CONTRIBUTING.zh-CN.md) 与 [CHANGELOG.md](./CHANGELOG.md)。基于 [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) 开源。
