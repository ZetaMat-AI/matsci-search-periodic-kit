# 贡献指南（@zetamat-ai/matsci-search-periodic-kit）

[中文](./CONTRIBUTING.zh-CN.md) | [English](./CONTRIBUTING.md)

感谢你关注并支持 `@zetamat-ai/matsci-search-periodic-kit`！我们非常欢迎社区的 **Star**、**Issue** 和 **Pull Request**。

## 参与方式

- **点亮 Star**：如果你觉得项目有帮助，欢迎在 GitHub 点 Star 支持。
- **反馈问题与建议**：欢迎提交 [GitHub Issue](https://github.com/ZetaMat-AI/matsci-search-periodic-kit/issues) 报告 bug、反馈兼容性问题或提出功能建议。
- **提交代码与文档**：欢迎提交 PR 参与 bug 修复、性能优化、测试补充、文档完善、可访问性提升或国际化支持。

## 本地开发环境

环境要求：

- Node.js `^20.19.0` 或 `^22.12.0`
- `pnpm`（`10.x`）

克隆仓库并安装依赖：

```bash
git clone https://github.com/ZetaMat-AI/matsci-search-periodic-kit.git
cd matsci-search-periodic-kit
pnpm install
```

常用开发与检查命令：

```bash
pnpm storybook     # 启动本地 Storybook 预览（端口 6007）
pnpm typecheck     # TypeScript 类型检查
pnpm test          # 运行 Vitest 单元测试
pnpm build         # 构建 ESM 产物、类型声明与 CSS
pnpm check         # 一键执行 typecheck + test + build
```

## Pull Request 规范

1. **重大变更先开 Issue 讨论**：涉及破坏性变更、新增公共导出或较大交互调整前，建议先在 Issue 中沟通设计方案。
2. **保持 PR 职责单一**：尽量让每个 PR 聚焦于单个 bug 修复、功能增强或文档改进。
3. **保持接口兼容性**：本包延续 Materials Project 的组件 API 约定，如非必要避免破坏现有宿主集成。
4. **补充测试**：修复 bug、完善化学式解析边界或新增交互时，请尽量补充或更新 Vitest 测试用例。
5. **提交前通过全量检查**：确保本地运行 `pnpm check` 全部通过。
6. **清晰的提交信息**：推荐使用 Conventional Commits 风格（如 `feat(periodic-table): ...`、`fix(materials-input): ...`、`docs: ...`）。

## 行为准则

请在 Issue、讨论和 Code Review 中保持友善、尊重与建设性的沟通氛围。

## 开源协议

提交贡献即表示你同意你的代码与文档按本仓库的 [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE) 发布。
