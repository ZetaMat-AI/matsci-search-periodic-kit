# @zetamat-ai/matsci-search-periodic-kit

[English](./README.md) | [中文](./README.zh-CN.md)

[![npm version](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit.svg)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Live Demo](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785.svg)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

Lightweight **React** materials search bar and interactive periodic table component kit supporting chemical formulas, element sets, chemical systems, material IDs, and SMILES input.

- **Interactive Storybook Demo**: https://zetamat-ai.github.io/matsci-search-periodic-kit/

## Features

- **Multi-Mode Materials Search**: Supports formula, element list, chemical system, material ID, SMILES, molecule formula, and free-text queries with auto-detection (`MaterialsInputType`).
- **Flexible Periodic Table**: Standalone or search-coupled (`NONE` / `TOGGLE` / `FOCUS`), with `FULL`, `COMPACT`, `MINI`, and `MAP` layouts plus container-query `responsive` mode.
- **Lean Subpath Exports**: Import only `/searchbar`, `/periodic-table`, `/composite`, or `/tooltip` together with matching granular CSS files (~`73 kB` full tarball).
- **Scoped CSS & Dark Theme**: All base rules use `:where(...)` with zero `!important` and package-scoped tokens (`.msp-theme` / `.msp-root`), plus built-in `theme="dark"` support.
- **Headless i18n, ARIA & Inline Icons**: Customizable `texts`, `elementNames`, ready-made `PERIODIC_KIT_PRESETS`, full arrow-key roving `tabIndex` navigation, and zero external icon dependencies.

## Installation

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
```

Peer dependencies: `react >=18 <20`, `react-dom >=18 <20`.

Import the full stylesheet (or granular subpath CSS files):

```ts
import '@zetamat-ai/matsci-search-periodic-kit/style.css';
```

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
      onSubmit={(_event, nextValue) => console.log('submit', nextValue)}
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
        setEnabledElements(Array.isArray(nextState) ? nextState : nextState.enabledElements);
      }}
    />
  );
}
```

## Subpath Exports & Modes

| Subpath | Exports |
| --- | --- |
| `@zetamat-ai/matsci-search-periodic-kit` | Full root re-export (`SearchBarWithPeriodicTable`, `SearchBar`, `PeriodicTable`, `Tooltip`, lower-level primitives) |
| `@zetamat-ai/matsci-search-periodic-kit/composite` | `SearchBarWithPeriodicTable` |
| `@zetamat-ai/matsci-search-periodic-kit/searchbar` | `SearchBar`, `MaterialsInput` |
| `@zetamat-ai/matsci-search-periodic-kit/periodic-table` | `PeriodicTable`, `SelectableTable`, `PeriodicTableModeSwitcher`, `PERIODIC_KIT_PRESETS` |
| `@zetamat-ai/matsci-search-periodic-kit/tooltip` | `Tooltip` |
| `@zetamat-ai/matsci-search-periodic-kit/style.css` | Full stylesheet (or granular `/styles/{tokens,primitives,searchbar,periodic-table,composite}.css`) |

- **Input types (`MaterialsInputType`)**: `FORMULA`, `ELEMENTS`, `CHEMICAL_SYSTEM`, `MID`, `SMILES`, `MOLECULE_FORMULA`, `TEXT` *(Note: `materialIdPrefixes` auto-detects `MID` mode and does not enforce strict prefix validation once `MID` is selected).*
- **Table interaction modes (`PeriodicTableMode`)**: `NONE` (input only), `TOGGLE` (expand/collapse button), `FOCUS` (always visible editor panel).
- **Table layouts (`TableLayout`)**: `FULL`, `COMPACT`, `MINI`, `MAP`.

## Theming, i18n & Customization

Override package-scoped tokens or `data-slot` hooks (`search-shell`, `periodic-panel`, `periodic-table`, `periodic-grid`, `periodic-table-filter`, `tooltip`):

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

Enable dark theme, container-query responsiveness, all 118 elements, and built-in Chinese presets:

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

All built-in icons are lightweight inline SVGs customizable via `icons` / `periodicTableToggleIcon` / `wildcardIcon` / `arrowIcon`.

## Origin & Acknowledgements

`@zetamat-ai/matsci-search-periodic-kit` (along with [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit)) builds upon the visual style and API conventions pioneered by the **Materials Project team** in [`materialsproject/mp-react-components`](https://github.com/materialsproject/mp-react-components), modernized for React 18/19, TypeScript, ESM subpaths, Base UI primitives, scoped CSS tokens, and Vitest regression tests. Upstream copyright notices and license terms remain governed by the upstream repository.

## Development & Release

```bash
pnpm install
pnpm storybook        # Storybook dev server (port 6007)
pnpm check            # TypeScript + Vitest + build
pnpm fmt && pnpm lint # Oxfmt & Oxlint
```

Releases are prepared via `pnpm release:prepare <patch|minor|major|version>` and published automatically to npm via `.github/workflows/publish-npm.yml` on `v<version>` tag push (private mirror publishing is configurable via `.env.publish.example`).

## Ecosystem, Contributing & License

Companion open-source packages under **ZetaMat-AI**:

- [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit) — Interactive 3D crystal structure & phonon animation viewer
- [`@zetamat-ai/matsci-plot-kit`](https://github.com/ZetaMat-AI/matsci-plot-kit) — Scientific charts (band/DOS, phonon, mechanical polar, optical, 2D/3D phase diagrams)

Stars, Issues, and PRs are always welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) ([中文](./CONTRIBUTING.zh-CN.md)) and [CHANGELOG.md](./CHANGELOG.md).

Licensed under the [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) (`LicenseRef-MITNC-1.0`). Portions of the component design and periodic table data/API conventions are derived from [materialsproject/mp-react-components](https://github.com/materialsproject/mp-react-components).
