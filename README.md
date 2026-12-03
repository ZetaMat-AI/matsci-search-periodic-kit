# matsci-search-periodic-kit

`@zetamat-ai/matsci-search-periodic-kit` 是从 `matsci-ui` 中抽离出来的搜索栏与元素周期表组件包。

## GitHub Overview

`matsci-search-periodic-kit` is a reusable search bar and periodic table toolkit for materials search workflows. It is designed for host applications that need formula, element, chemical system, or material ID input together with an interactive periodic table.

If this project is useful to you, welcome to star the repository and open pull requests. Contributions for bug fixes, docs, and especially internationalization support are welcome.

## Package Availability

This package is currently not published to the public npm registry. It is only used inside our team's private registry and internal projects for now.

If you want to use it outside our internal environment, you need to build and pack it locally first, then consume the generated tarball in your own project.

Typical local packaging flow:

```bash
pnpm install
pnpm build
pnpm pack
```

它适合以下场景：

- 需要支持化学式、元素列表、化学体系、MID 等输入方式的材料搜索框
- 需要独立可交互的元素周期表
- 需要“搜索输入 + 周期表选择”组合工作流
- 需要较轻量、样式边界清晰、便于宿主覆盖的 CSS

## 安装

如果你已经接入团队内部私有 registry，可以按下面的包名安装。  
如果没有接入，需要先在本地自行打包后再使用。

```bash
pnpm add @zetamat-ai/matsci-search-periodic-kit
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

组合搜索 + 周期表：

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

仅搜索输入：

```tsx
import { SearchBar } from '@zetamat-ai/matsci-search-periodic-kit/searchbar';
import '@zetamat-ai/matsci-search-periodic-kit/styles/tokens.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/primitives.css';
import '@zetamat-ai/matsci-search-periodic-kit/styles/searchbar.css';
```

独立周期表：

```tsx
import { useState } from 'react';
import { PeriodicTable } from '@zetamat-ai/matsci-search-periodic-kit/periodic-table';
import { TableLayout } from '@zetamat-ai/matsci-search-periodic-kit/periodic-table';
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

## 输入模式

常见输入类型：

- `MaterialsInputType.FORMULA`
- `MaterialsInputType.ELEMENTS`
- `MaterialsInputType.CHEMICAL_SYSTEM`
- `MaterialsInputType.MID`
- `MaterialsInputType.SMILES`
- `MaterialsInputType.MOLECULE_FORMULA`
- `MaterialsInputType.TEXT`

`materialIdPrefixes` 只用于自动识别并切换到 `MaterialsInputType.MID`，不会作为
Material ID 模式本身的输入校验；显式选择 Material ID 后，前缀限制应由宿主侧处理。

常见周期表交互模式：

- `PeriodicTableMode.NONE`：只显示搜索输入框
- `PeriodicTableMode.TOGGLE`：点击按钮展开/收起周期表
- `PeriodicTableMode.FOCUS`：将周期表作为持续可见的编辑面板

常见周期表布局：

- `TableLayout.FULL`
- `TableLayout.COMPACT`
- `TableLayout.MINI`
- `TableLayout.MAP`

## 样式使用方式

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

这个包的设计 token 不会写到全局 `:root`，而是作用在自己的根节点上。你可以在这些选择器上覆盖变量：

- `.msp-theme`
- `.msp-root`
- `.msp-tooltip`

常用覆盖锚点：

- `data-slot="search-shell"`
- `data-slot="periodic-panel"`
- `data-slot="periodic-table"`
- `data-slot="periodic-grid"`
- `data-slot="tooltip"`

宿主样式覆盖示例：

```css
.msp-theme {
  --msp-color-primary: #0f766e;
  --msp-border-radius: 8px;
}

.msp-root [data-slot='periodic-grid'] {
  gap: 3px;
}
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

- tarball 大小大约 `60 kB`
- 最大的发布模块是周期表数据文件 `dist/data/periodic-table/table-v2.js`
- 这部分体积主要是功能性数据成本，因此实际更有效的优化方式是“按入口按需使用”，而不是在包内部继续做复杂拆分

## 开发命令

常用命令：

- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm storybook`
- `pnpm build-storybook`
- `pnpm release:pack`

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

`release:prepare` 会做这些事：

- 更新 `package.json` 里的版本号
- 在 `CHANGELOG.md` 顶部插入一条带日期的新版本记录
- 优先使用 `--notes` / `--notes-file`
- 如果没有手写说明，则在可用时退回到 git commit subject 生成 changelog 条目

`release:publish` 会做这些事：

- 运行 `typecheck`、`test`、`build`
- 按目标源（`--target npm` 或 `--target mirror`）通过临时目录发布，避免修改或污染仓库内的 `package.json` 与本地 `.npmrc`
- 使用包目录内的本地 npm cache，避免全局 cache 权限问题

## Contributing

欢迎提交 issue 和 PR。

适合直接贡献的方向包括：

- bug 修复
- 文档改进
- 示例补充
- 交互与可访问性优化
- 国际化与多语言支持

如果你计划引入较大的行为变更，建议先在 issue 里说明目标、约束和兼容性影响。
