## Development

```bash
npm run dev      # docusaurus start，http://localhost:3000
npm run build    # 产物在 build/
npm run serve    # 本地预览生产构建
```

需要后台跑 dev server 时用 `npm run dev -- --no-open &`，或用 `run_in_background`。

## 结构约定

- **内容**只放在 `content/`。一个顶层文件夹 = 一个项目，`slug` 必须与 `src/data/projects.json` 对应。
- **每个项目是一个独立的 docs 插件实例**，在 `docusaurus.config.ts` 里由 `content/` 目录 + `projects.json` 自动生成，不要手写路由。
- 项目的 `README.md` 是项目首页（`/projects/<slug>/`），其余 `.md` 的路径即路由。
- 新增/删除内容用脚手架：`npm run add-project -- <slug>`、`npm run add-doc -- <project> <path>`。
- 主题只改 `src/css/custom.css`，尽量不要再 swizzle 组件；目前只有
  `src/theme/DocRoot/Layout/index.tsx` 一个「包装式」swizzle（内部仍用 `@theme-original`）。

## Documentation

- Docusaurus: https://docusaurus.io/docs
- docs 插件（多实例 / routeBasePath）: https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs
- 样式与主题变量: https://docusaurus.io/docs/styling-layout

## 验证要求

改动后至少跑一遍 `npm run build`，确认没有 broken link 报错、产物路由正确。
