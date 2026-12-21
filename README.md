# @zetamat-ai/matsci-search-periodic-kit

[English](./README.md) | [中文](./README.zh-CN.md)

[![npm version](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit.svg)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Live Demo](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785.svg)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

`@zetamat-ai/matsci-search-periodic-kit` is an open-source React search bar and interactive periodic table component library built for materials science search workflows.

- **Interactive Storybook Demo**: https://zetamat-ai.github.io/matsci-search-periodic-kit/

## Overview

`matsci-search-periodic-kit` provides reusable UI building blocks for host applications that need chemical formula, element list, chemical system, SMILES, or material ID input paired with an interactive periodic table.

If you find this project helpful, please consider giving it a **Star** on [GitHub](https://github.com/ZetaMat-AI/matsci-search-periodic-kit) — **Issues** and **Pull Requests** are always welcome!

Ideal use cases:

- Materials search bars supporting chemical formula, element sets, chemical systems, material IDs, and SMILES
- Standalone interactive periodic tables with multiple layout modes
- Integrated "search input + periodic table selection" workflows
- Lightweight, subpath-importable components with scoped CSS tokens for easy host theming

## Origin and Acknowledgements

`@zetamat-ai/matsci-search-periodic-kit` (along with its companion package [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit)) was extracted independently from `matsci-ui`. `matsci-ui` itself was upgraded and optimized from [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components), maintained by the Materials Project team.

This package largely preserves the visual style and component API conventions of Materials Project while introducing performance optimizations and modern frontend adaptations, including:

- engineering modernization for React 18/19, TypeScript, ESM, Base UI primitives, and standalone npm delivery
- clean subpath entry points (`searchbar`, `periodic-table`, `composite`, `tooltip`) for smaller host bundles
- scoped CSS custom properties (no global `:root` pollution and no Less build requirement)
- interaction refinements, formula parsing improvements, and automated Vitest regression coverage

We extend our sincere gratitude to the **Materials Project team** and all contributors to [`mp-react-components`](https://github.com/materialsproject/mp-react-components) for their pioneering open-source work in materials science UI. Upstream copyright notices, license terms, and usage boundaries remain governed by the upstream repository.

## Installation

Install from the public npm registry:

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
# or
npm install @zetamat-ai/matsci-search-periodic-kit
```

Peer dependencies:

- `react >=18 <20`
- `react-dom >=18 <20`

## Public Components

Primary high-level components:

- `SearchBar`: standalone materials search input
- `PeriodicTable`: standalone interactive periodic table
- `SearchBarWithPeriodicTable`: integrated search input + periodic table composite
- `Tooltip`: standalone tooltip primitive

Lower-level exports for fine-grained integration:

- `MaterialsInput`
- `SelectableTable`
- `PeriodicTableModeSwitcher`

## Quick Start

### Composite Search Bar + Periodic Table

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
      placeholder="Search materials"
      showTypeDropdown
      showSubmitButton
    />
  );
}
```

### Standalone Search Bar

```tsx
import { SearchBar } from '@zetamat-ai/matsci-search-periodic-kit/searchbar';
import '@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/searchbar.css';
```

### Standalone Periodic Table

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

## Input & Layout Modes

Common input types (`MaterialsInputType`):

- `MaterialsInputType.FORMULA`
- `MaterialsInputType.ELEMENTS`
- `MaterialsInputType.CHEMICAL_SYSTEM`
- `MaterialsInputType.MID`
- `MaterialsInputType.SMILES`
- `MaterialsInputType.MOLECULE_FORMULA`
- `MaterialsInputType.TEXT`

> Note: `materialIdPrefixes` is only used to auto-detect and switch to `MaterialsInputType.MID`; it does not act as a strict validator once Material ID mode is explicitly selected. Prefix validation should be enforced by the host application.

Common periodic table interaction modes (`PeriodicTableMode`):

- `PeriodicTableMode.NONE`: search input only
- `PeriodicTableMode.TOGGLE`: expand/collapse periodic table via button
- `PeriodicTableMode.FOCUS`: keep periodic table visible as an active editor panel

Common periodic table layouts (`TableLayout`):

- `TableLayout.FULL`
- `TableLayout.COMPACT`
- `TableLayout.MINI`
- `TableLayout.MAP`

## Styling, Responsive Layout & Theming

Full stylesheet entry point:

```ts
import '@zetamat-ai/matsci-search-periodic-kit/style.css';
```

Granular stylesheet entry points:

- `@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/searchbar.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/periodic-table.css`
- `@zetamat-ai/matsci-search-periodic-kit/styles/composite.css`

All periodic table base rules are wrapped in `:where(...)` with zero `!important`, so host CSS overrides win naturally. Design tokens are scoped to package root selectors rather than global `:root`:

- `.msp-theme` / `.msp-root` / `.msp-tooltip`
- Built-in dark theme via `theme="dark"` prop, `data-theme="dark"`, or `.msp-theme-dark` / `.ms-theme-dark`
- Built-in container-query responsive mode via `responsive` on `PeriodicTable` / `SelectableTable` (or `periodicTableResponsive` on `SearchBarWithPeriodicTable` / `MaterialsInput`)

Common `data-slot` override hooks:

- `data-slot="search-shell"`
- `data-slot="periodic-panel"`
- `data-slot="periodic-table"`
- `data-slot="periodic-grid"`
- `data-slot="periodic-table-filter"`
- `data-slot="tooltip"`

Example host styling override:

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

## Internationalization (i18n), Accessibility & Icons

- **Headless i18n + optional tree-shakeable presets**: Customize all UI strings via `texts`, localize element names in tiles, hover detail cards, and `aria-label` via `elementNames`, or import ready-made presets (`PERIODIC_KIT_PRESETS`, `PERIODIC_TABLE_ZH_NAMES`, `TABLE_FILTER_TEXTS_ZH_CN`, etc.).
- **Display & selection controls**: Control tile display with `showElementName`, `showAtomicNumber`, and `showDetailCard`; override default unavailable elements with `defaultDisabledElements={[]}` (enables all 118 elements); handle selection caps with `onSelectionLimitReached`.
- **Keyboard & ARIA**: The periodic grid supports roving `tabIndex` and `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End` navigation, `aria-pressed` on element buttons and filter controls, and semantic `role="tab"` buttons on mode tabs.
- **Zero external icon dependency**: All built-in icons are lightweight inline SVGs (no `lucide-react` runtime dependency) and can be customized via `icons` / `periodicTableToggleIcon` / `wildcardIcon` / `arrowIcon`.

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

## Bundle Size & Integration Tips

To keep host bundles lean:

- Prefer subpath imports when only one capability is needed:
  - `@zetamat-ai/matsci-search-periodic-kit/searchbar`
  - `@zetamat-ai/matsci-search-periodic-kit/periodic-table`
  - `@zetamat-ai/matsci-search-periodic-kit/composite`
  - `@zetamat-ai/matsci-search-periodic-kit/tooltip`
- Import only the corresponding granular CSS files instead of the full `style.css` when applicable.
- The published tarball is ~`73 kB`, with the majority coming from the periodic table dataset (`dist/data/periodic-table/table-v2.js`), so subpath imports are the most effective bundle optimization.

## Development Commands

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm check
pnpm storybook
pnpm build-storybook
pnpm release:pack
```

`prepack` is configured so `npm pack` and `npm publish` automatically build `dist`.

## Release

Common release commands:

```bash
pnpm release:prepare patch
pnpm release:prepare 0.2.0 --notes "Expose Tooltip entry point"
pnpm release:publish:npm
pnpm release:publish:mirror
pnpm release minor --notes-file ./release-notes.md
```

- **Open-source npm release (`@zetamat-ai/matsci-search-periodic-kit`)**: Recommended via GitHub Actions (`.github/workflows/publish-npm.yml`) by pushing a version tag `v<version>` (matching `package.json`) or triggering the workflow manually.
- **Custom/private mirror release**: Copy `.env.publish.example` to `.env.publish.local` (gitignored), configure `MIRROR_REGISTRY` / `MIRROR_SCOPE` / `MIRROR_NPMRC`, and run `pnpm release:publish:mirror`.

## Contributing

We warmly welcome **Stars**, **Issues**, and **Pull Requests**!

If you enjoy using this package or find it useful in your research or product, please star the [GitHub repository](https://github.com/ZetaMat-AI/matsci-search-periodic-kit) to support the project.

Useful contribution areas include:

- bug fixes and regression tests
- documentation improvements and live examples
- accessibility and interaction polish
- performance enhancements
- internationalization (i18n) support

Please read our [Contributing Guide](./CONTRIBUTING.md) ([中文贡献指南](./CONTRIBUTING.zh-CN.md)) for development setup, code checks, commit conventions, and PR guidelines. For larger behavioral or API changes, opening an [Issue](https://github.com/ZetaMat-AI/matsci-search-periodic-kit/issues) first is recommended.

## License

This project is licensed under the [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) (`LicenseRef-MITNC-1.0`).
Portions of the component design and periodic table data/API conventions are derived from [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components); please also respect the upstream repository's license and notices.
