<img src="https://raw.githubusercontent.com/ZetaMat-AI/matsci-search-periodic-kit/main/docs/assets/logo.svg" width="52" height="52" align="left" alt="@zetamat-ai/matsci-search-periodic-kit logo" />

# @zetamat-ai/matsci-search-periodic-kit

[English](./README.md) · [简体中文](./README.zh-CN.md)

[![npm](https://img.shields.io/npm/v/%40zetamat-ai%2Fmatsci-search-periodic-kit?style=flat-square)](https://www.npmjs.com/package/@zetamat-ai/matsci-search-periodic-kit)
[![Storybook](https://img.shields.io/badge/Storybook-Live%20Demo-ff4785?style=flat-square)](https://zetamat-ai.github.io/matsci-search-periodic-kit/)
[![License](https://img.shields.io/badge/License-MITNC--1.0-dc2626?style=flat-square)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-16a34a?style=flat-square)](./CONTRIBUTING.md)

Lightweight **React** materials search bar and interactive periodic table component kit supporting chemical formulas, element sets, chemical systems, material IDs, and SMILES input.

- **Live Storybook Demo**: https://zetamat-ai.github.io/matsci-search-periodic-kit/

## Highlights

- **Multi-Mode Materials Search**: Auto-detects chemical formulas, element sets, chemical systems, material IDs, SMILES, and free-text queries (`MaterialsInputType`).
- **Responsive Periodic Table**: Standalone or search-coupled (`NONE` / `TOGGLE` / `FOCUS`), with `FULL`, `COMPACT`, `MINI`, and `MAP` layouts plus container-query responsiveness.
- **Lean Subpaths & Scoped Tokens**: Import `/composite`, `/searchbar`, `/periodic-table`, or `/tooltip` with `:where(...)` scoped CSS tokens, `light` / `dark` themes, `en` / `zh-CN` presets, and keyboard roving `tabIndex`.

## Installation

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
```

Peer dependencies: `react >=18 <20`, `react-dom >=18 <20`.

## Quick Start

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

## Subpath Exports

| Subpath                                                              | Exports                                                                                            |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `@zetamat-ai/matsci-search-periodic-kit`                             | Full root re-export (`SearchBarWithPeriodicTable`, `SearchBar`, `PeriodicTable`, `Tooltip`)        |
| `@zetamat-ai/matsci-search-periodic-kit/composite` · `/searchbar`    | `SearchBarWithPeriodicTable`, `SearchBar`, `MaterialsInput`                                        |
| `@zetamat-ai/matsci-search-periodic-kit/periodic-table` · `/tooltip` | `PeriodicTable`, `SelectableTable`, `PERIODIC_KIT_PRESETS`, `Tooltip`                              |
| `@zetamat-ai/matsci-search-periodic-kit/style.css`                   | Full stylesheet (or granular `/styles/{tokens,primitives,searchbar,periodic-table,composite}.css`) |

## ZetaMat-AI MatSci Ecosystem & License

- [`@zetamat-ai/matsci-crystal-viewer-kit`](https://github.com/ZetaMat-AI/matsci-crystal-viewer-kit) — 3D crystal structure & phonon animation viewer
- [`@zetamat-ai/matsci-plot-kit`](https://github.com/ZetaMat-AI/matsci-plot-kit) — Band/DOS, phonon, polar mechanical, optical & 2D/3D phase diagrams
- [`@zetamat-ai/matsci-hypergraph-kit`](https://github.com/ZetaMat-AI/matsci-hypergraph-kit) — WebGL2 materials knowledge hypergraph viewer
- [`@zetamat-ai/matsci-device-viewer-kit`](https://github.com/ZetaMat-AI/matsci-device-viewer-kit) — 3D layered thin-film & optoelectronic device stack viewer

Portions of the periodic table conventions build upon [`materialsproject/mp-react-components`](https://github.com/materialsproject/mp-react-components). See [CONTRIBUTING.md](./CONTRIBUTING.md) and [CHANGELOG.md](./CHANGELOG.md). Licensed under [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE).
