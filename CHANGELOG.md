# Changelog

All notable changes to this package will be documented in this file.

## 0.2.0 - 2026-12-08

Package: `@zetamat-ai/matsci-search-periodic-kit`

- **Bug Fixes & Rendering Performance**:
  - Fix `TableFilter` category filtering mismatch (`ms-element-*` prefix) and decouple filter `id`/`value` from display `label` so localized labels never break filtering.
  - Fix `lastAction` prop defeating `React.memo` across all 118 element buttons, stabilize `PeriodicSelectionProvider` actions and default array props, lazily mount state/detail observers, reuse `DEFAULT_ELEMENT_MAP`, and eliminate 236 unused hidden name DOM spans per table.
  - Sync `MaterialsInput` periodic table visibility when `periodicTableMode` changes dynamically and avoid duplicate help text rendering.
- **Internationalization, Display & Selection Controls**:
  - Add tree-shakeable i18n presets (`PERIODIC_KIT_PRESETS`, `PERIODIC_TABLE_ZH_NAMES`, `SELECTABLE_TABLE_TEXTS_ZH_CN`, `TABLE_FILTER_TEXTS_ZH_CN`, `MODE_SWITCHER_TEXTS_ZH_CN`, `MATERIALS_INPUT_TEXTS_ZH_CN`).
  - Add `elementNames`, `showElementName`, `showAtomicNumber`, `showDetailCard`, `defaultDisabledElements` (pass `[]` or `null` to enable all 118 elements), and `onSelectionLimitReached`.
- **Accessibility & Keyboard Navigation**:
  - Add roving `tabIndex` and `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End` grid keyboard navigation on `SelectableTable` / `PeriodicTable`.
  - Add `aria-pressed` and descriptive `aria-label` on element tiles, semantic `<button type="button">` on `TableFilter`, and semantic `<button role="tab">` on `PeriodicTableModeSwitcher`.
- **Styling, Responsive Layout & Dark Theme**:
  - Scope periodic table CSS with low-specificity `:where(...)`, remove all `!important` overrides and legacy dead styles, use modern `aspect-ratio: 1`, and keep Full/Compact/Mini cells square.
  - Add built-in container-query responsive mode (`responsive` / `periodicTableResponsive`) and dark theme (`theme="dark"` / `data-theme="dark"` / `.msp-theme-dark`).
  - Fix portaled Base UI `Dropdown` and `InputHelp` popover scoping (`msp-root` + z-index) and polish dropdown and examples menu styles.
- **Zero External Icon Dependency & Modern Toolchain**:
  - Replace `lucide-react` with zero-dependency inline SVG icons (`KitIcons`) and support custom icon overrides (`icons`, `wildcardIcon`, `arrowIcon`).
  - Migrate build/test/docs toolchain to **Vite+ 1.9 (Rolldown / `vp pack`)**, **Vitest 5**, and **Storybook 11** with a top-toolbar Version Details popover and clean flat Story layouts.


## 0.1.0 - 2026-10-27

Package: `@zetamat-ai/matsci-search-periodic-kit`

- feat!: 底层原语从 Radix UI 迁移到 Base UI（`@base-ui/react`），移除全部 `@radix-ui/*` 依赖，修复 React 19 下 `element.ref` 警告
- fix(materials-input): 修复移除周期表元素时的化学式处理逻辑
- build(prepare-style-assets): 生成发布用的根目录style.css入口文件
- fix(materials-input): 修复从元素周期表添加元素时化学式计量比丢失的问题
- feat(selectable-table): 新增周期表参考轴配置并优化样式打包
- feat(materials-input): 支持自定义周期表输入类型与选项
- docs(readme): 补充并更新项目介绍、安装提示与贡献指南
- chore: 移除敏感的.npmrc文件并更新.gitignore
- refactor(components): 重命名材料ID输入枚举MPID为MID，保留公开值mId
- feat: 发布v0.0.5，新增配置Material ID自动检测前缀的功能
- feat(MaterialsInput): 新增materialIdPrefixes配置以支持自定义材料ID前缀的自动识别
- chore(package): 发布v0.0.4版本并更新变更日志
- feat(package, tooltip): 新增Tooltip组件，发布v0.0.3版本
- feat(package, tooltip): 开放Tooltip组件入口，完善包的样式与发布配置
- feat: 初始化材料科学搜索与周期表组件库


## 0.0.11 - 2026-09-16

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Preserve wildcard and parenthetical formula structure when periodic-table selections are removed.
- Remove only the deselected element and its attached stoichiometric suffix, including nested parenthetical groups that become empty.


## 0.0.10 - 2026-09-16

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Preserve each element's stoichiometric suffix when periodic-table selections are removed.
- Deselecting Ti from Ti2O now leaves O, while deselecting O leaves Ti2.


## 0.0.9 - 2026-09-16

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Fix formula stoichiometry being lost when adding elements from the periodic table.


## 0.0.8 - 2026-08-21

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Include all CSS dependencies in published style subpaths.
- Add configurable periodic table reference axes through `showAxes`.


## 0.0.7 - 2026-07-04

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Support custom periodic-table input type ids/options for exact and subset chemical-system modes


## 0.0.6 - 2026-06-22

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Rename Material ID input enum from MPID to MID while keeping the public value mId.


## 0.0.5 - 2026-06-18

Package: `@zetamat-ai/matsci-search-periodic-kit`

- Allow configurable Material ID auto-detection prefixes while keeping Material ID input validation permissive.


## 0.0.4 - 2026-05-13

Package: `@zetamat-ai/matsci-search-periodic-kit`

- feat(package, tooltip): 新增Tooltip组件，发布v0.0.3版本
- feat(package, tooltip): 开放Tooltip组件入口，完善包的样式与发布配置
- feat: 初始化材料科学搜索与周期表组件库


## 0.0.3 - 2026-05-12

Package: `@zetamat-ai/matsci-search-periodic-kit`

- feat(package, tooltip): 开放Tooltip组件入口，完善包的样式与发布配置
- feat: 初始化材料科学搜索与周期表组件库


## 0.0.2 - 2026-05-11

Package: `@zetamat-ai/matsci-search-periodic-kit`

- 修复 style.css 出包后的样式相对路径
- 开放 Tooltip 子入口
- 补齐搜索周期表样式资产


## 0.0.1 - 2026-05-11

Package: `@zetamat-ai/matsci-search-periodic-kit`

- 初始版本发布
- 开放 Tooltip 子入口
- 样式作用域与覆盖点完善
