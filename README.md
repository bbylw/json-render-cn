# json-render

[vercel-labs/json-render](https://github.com/vercel-labs/json-render) 的文档与交互演示站，已同步至 **v0.24.0**。

- 在线站点：<https://json-render.ndjp.net>
- GitHub 仓库：<https://github.com/vercel-labs/json-render>
- 本站仓库：<https://github.com/bbylw/json-render-cn>

本站自身就是一份 json-render 应用：整页由一份 `siteSpec` 加一个 `registry` 经 `Renderer` 渲染；首屏流式演示、演练场与表达式实验室都通过嵌套 `JSONUIProvider + Renderer` 运行真实的官方包。

## 站点内容

| 区块 | 说明 |
| --- | --- |
| Hero · SpecForge | 用真实 `createSpecStreamCompiler()` 驱动 3 个 SpecStream 场景，逐条 RFC 6902 补丁实时渲染 |
| 01 · 版本更新 | 0.24.0 亮点：TUI、服务端 / RSC 静态渲染、MCP 协议能力，以及 0.22–0.24 的次要特性 |
| 02 · 文档 | 18 篇精编文档，5 大分类，全文搜索、分类筛选、小节目录与上下章翻页 |
| 03 · 演练场 | 左侧手写 JSON Spec，右侧实时预览；内置 4 套预设，带 `JSON.parse` 与 `validateSpec` 双重提示 |
| 04 · 原理 | Catalog → 提示词 → SpecStream → Renderer 四步循环，逐步展示编译器输出 |
| 05 · 表达式实验室 | 6 组可交互沙盒：`$state`、`$bindState`、`$template`、`$cond`、`$computed`、`$item / $bindItem` |
| 06 · 渲染矩阵 | 18 个渲染目标，可按 Web / 全栈 / 文档媒体 / 终端筛选 |
| 07 · 生成模式 | Standalone 与 Inline 两种模式的代码与对话界面对照 |
| 08 · 生态 | 31 个官方 npm 包，可按分类或关键字筛选，一键复制包名 |
| Footer | 站内导航、官方与关联生态链接、巨幅 `JSON → UI` 字标 |

## 技术栈

| 层 | 选型 |
| --- | --- |
| 运行时 / 包管理 | Bun 1.5 |
| 构建 | Vite 8.4 + `@vitejs/plugin-react` 6 |
| 框架 | React 19.3 + TypeScript 7.1 |
| 样式 | Tailwind CSS 4.3（`@tailwindcss/vite`，`@source` 扫描 shadcn 组件类名） |
| 渲染引擎 | `@json-render/core`、`@json-render/react`、`@json-render/shadcn`，均为 `0.24.0` |
| 校验 / 图标 | Zod 4.6、lucide-react 1.96 |
| 字体 | Space Grotesk Variable、JetBrains Mono（本地打包） |

## 架构

**混合自举**：整站由 `siteSpec` 驱动，各区块拆成独立 React 组件，并作为自定义目录类型注册到 `catalog` 与 `registry`；区块内部的演示再通过嵌套 `Renderer` 复用同一份 `registry`。

```
src/
├── App.tsx                  # SiteRegistryContext + JSONUIProvider + Renderer(siteSpec)
├── catalog.ts               # defineCatalog：shadcn 组件 + 11 个站点组件
├── registry.tsx             # defineRegistry：shadcn 实现 + 站点组件包装
├── specs/site.ts            # 整站 Spec（root Stack + 11 个区块节点）
├── data/
│   ├── docs.ts              # 18 篇文档、5 个分类、搜索与阅读时长
│   ├── ecosystem.ts         # 18 个渲染目标、31 个 npm 包
│   └── presets.ts           # 演练场 4 套预设 Spec
├── ui/
│   ├── site-context.ts      # SiteRegistryContext：避免 registry 与 UI 循环依赖
│   ├── primitives.tsx       # Icon、CodeBlock、CopyButton、SectionHeader、Tag、highlight
│   ├── nav.tsx              # 导航、滚动进度、章节高亮、移动菜单
│   ├── hero.tsx             # SpecForge 流式首屏
│   ├── releases.tsx         # 01 版本更新
│   ├── docs.tsx             # 02 文档
│   ├── playground.tsx       # 03 演练场
│   ├── pipeline.tsx         # 04 原理
│   ├── expression-lab.tsx   # 05 表达式实验室
│   ├── renderer-atlas.tsx   # 06 渲染矩阵
│   ├── modes.tsx            # 07 生成模式
│   ├── packages.tsx         # 08 生态
│   └── footer.tsx
└── index.css                # 设计令牌、工具类与动效
```

设计语言（SpecForge）：深空黑 `#07090b` + 信号青柠 `#c8f751`，辅以离子紫 `#9182ff`、青色 `#5be2ff` 与琥珀 `#ffb454`；细网格、点阵、扫描线、shimmer、marquee 与巨型描边字标。支持 `prefers-reduced-motion`。

## 本地开发

```bash
bun install
bun run dev        # 开发服务器
bun run typecheck  # tsc --noEmit
bun run build      # 生产构建到 dist/
bun run preview    # 预览构建产物
```

## 文档体系

| 分类 | 篇目 |
| --- | --- |
| 起步（1） | 生成式 UI 与整体架构 |
| 核心概念（7） | Catalog / Schema / Registry、Spec 扁平树、数据绑定与 8 大表达式、计算值与指令、条件可见性、Watchers 与动作、表单校验 |
| 渲染与流式（6） | SpecStream 流式协议、Standalone 与 Inline、多端渲染矩阵与安全、服务端与 RSC 渲染、TUI 原生终端渲染器、Chat SDK 消息卡片 |
| 集成与协议（2） | MCP Apps 集成、AI SDK 与协议生态 |
| 工具与参考（2） | Devtools / Codegen、API 速查 |

## 生态概览

**18 个渲染目标**：React、Vue、Svelte、SolidJS、shadcn/ui、shadcn-svelte、Next.js、TanStack Start（0.24）、React Native、Chat SDK（0.22）、SwiftUI（0.23）、Remotion、React PDF、React Email、Image、React Three Fiber、Ink、TUI（0.24）。

**31 个 npm 包**：核心（core）、渲染器（react / vue / svelte / solid / react-native / next / tanstack-start / remotion / react-pdf / react-email / chat / ink / tui / image / react-three-fiber）、组件库（shadcn / shadcn-svelte）、能力（directives / codegen / mcp / yaml）、Devtools（devtools 及 react / vue / svelte / solid 适配）、状态（redux / zustand / jotai / xstate）。

**SwiftPM**：JSONRender（JSONRenderCore · JSONRenderSwiftUI · JSONRenderCatalog，0.23+）。

## 版本同步要点（0.21 → 0.24）

- **0.24**：`@json-render/tui` 原生终端渲染器（16 组件、`runTui`、显式 Session 状态机、`tui/agent` MCP 控制）；`evaluateStaticSpec`；React / Vue / Svelte / Solid 的 `/server` 入口与 `renderPage`（Next.js、TanStack Start）；`@json-render/mcp` 新增 `/tasks`、`/elicitation`、`/events`、`/webmcp`；`onSuccess` / `onError` 支持步骤数组；`$value` 与含指令的比较操作数。
- **0.23**：SwiftUI JSONRender 渲染器。
- **0.22**：`@json-render/chat`（Chat SDK 卡片）；shadcn 组件集扩展至 36 个。
- **0.21**：TanStack Start 渲染器；React peer 兼容 18 / 19；`$t` / `$truncate` 修复。

### 已知版本差异

`sanitizeUrl` 已出现在 GitHub 源码（`packages/core/src/url.ts`）与官方文档，但 npm 上的 `@json-render/core@0.24.0` 尚未导出该函数（exports 只有 `.` 与 `./store-utils`）。站点「自定义渲染器」一节的文档已用提示说明，请暂时自行实现 scheme 白名单校验。

## 部署

推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages，自定义域名见 `public/CNAME`（`json-render.ndjp.net`）。

## 版本同步流程

1. 拉取官方仓库最新提交，核对 `packages/*/package.json` 版本与 `apps/web/content/docs` 文档变更。
2. 升级 `@json-render/*` 与其余依赖，按官方变更更新 `src/data/*`、`src/ui/*`。
3. `bun run typecheck && bun run build`，并用 `bun run dev` 检查流式首屏、演练场、表达式实验室与移动端布局。
4. 更新本 README 的版本号与同步要点，提交并推送。

## 许可与致谢

- 本站代码以 Apache-2.0 发布。
- 文档与设计源自官方仓库 [vercel-labs/json-render](https://github.com/vercel-labs/json-render)（Apache-2.0），演示组件来自官方 `@json-render/*` 包。
