# json-render

<p>
  <a href="https://vercel.com/labs#labs-products"><img alt="Vercel Labs Product" src="https://img.shields.io/badge/LABS-PRODUCT-0a0a0a.svg?style=for-the-badge&amp;logo=Vercel&amp;labelColor=000000" height="28"></a>
  <a href="https://www.npmjs.com/package/@json-render/core"><img alt="npm version: @json-render/core" src="https://img.shields.io/npm/v/%40json-render%2Fcore.svg?style=for-the-badge&amp;labelColor=000000" height="28"></a>
  <a href="https://github.com/vercel-labs/json-render/blob/main/LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/github/license/vercel-labs/json-render.svg?style=for-the-badge&amp;labelColor=000000" height="28"></a>
  <a href="https://www.npmjs.com/package/@json-render/core"><img alt="npm downloads per month: @json-render/core" src="https://img.shields.io/npm/dm/%40json-render%2Fcore.svg?style=for-the-badge&amp;labelColor=000000&amp;label=npm%20downloads" height="28"></a>
</p>

json-render 是一个生成式 UI 框架。AI 根据自然语言生成界面，json-render 则把受组件与动作目录（catalog）约束的 JSON Spec 渲染为界面。这份目录让生成的 UI 保持可预期、类型安全，且不执行任意代码。

json-render 本身不调用任何模型。你可以用任意 AI SDK 生成 Spec 并流式送入渲染器；SpecStream 会在模型仍在响应时逐步渲染界面。同一份目录可通用于 React、Vue、Svelte、Solid 与 React Native。

## 安装

使用 npm 安装核心包与一个渲染器：

```console
$ npm install @json-render/core @json-render/react
```

React 渲染器需要 React 19 与 Zod 4。若使用模型生成 Spec，还需要安装 Vercel AI SDK（`ai`）。各目标平台的包与 peer 依赖见[安装](https://json-render.dev/docs/installation)。

## 软件包

每个渲染器都将受目录约束的 Spec 转换为面向某一平台或格式的输出。所有公开包均发布在 `@json-render` 作用域下：

| 包 | 说明 |
| --- | --- |
| `@json-render/core` | Schema、目录、AI 提示词、动态 props 与 SpecStream 工具 |
| `@json-render/react` | React 渲染器、上下文与 hooks |
| `@json-render/vue` | Vue 3 渲染器、组合式函数与 Provider |
| `@json-render/svelte` | 基于 runes 响应式的 Svelte 5 渲染器 |
| `@json-render/solid` | 具备细粒度响应式上下文的 SolidJS 渲染器 |
| `@json-render/shadcn` | 36 个预构建 shadcn/ui 组件（Radix UI + Tailwind CSS） |
| `@json-render/shadcn-svelte` | 36 个预构建 shadcn-svelte 组件（Svelte 5 + Tailwind CSS） |
| `@json-render/react-three-fiber` | 用于 3D 场景的 React Three Fiber 渲染器，支持高斯泼溅 |
| `@json-render/react-native` | 内置标准移动端组件的 React Native 渲染器 |
| `@json-render/next` | 用于完整应用的 Next.js 渲染器，支持路由、布局、SSR 与元数据 |
| `@json-render/tanstack-start` | 用于完整应用的 TanStack Start 渲染器，支持路由、布局、SSR 与 head 元数据 |
| `@json-render/remotion` | 带时间线 schema 的 Remotion 视频渲染器 |
| `@json-render/react-pdf` | 用于 PDF 文档的 React PDF 渲染器 |
| `@json-render/react-email` | 用于 HTML 与纯文本邮件的 React Email 渲染器 |
| `@json-render/chat` | 用于 Slack、Teams、Discord 与 Google Chat 卡片的 Chat SDK 渲染器 |
| `@json-render/ink` | 带内置组件的 Ink 终端渲染器，用于交互式 TUI |
| `@json-render/tui` | 基于 Vercel Labs `tui` 与 `tui/agent` 的可原生编译 TUI 渲染器 |
| `@json-render/image` | 通过 Satori 输出 SVG 与 PNG 的图像渲染器（OG 图、社交卡片） |
| `@json-render/directives` | 预置指令：`$format`、`$math`、`$concat`、`$count`、`$truncate`、`$pluralize`、`$join` 与 `$t`（i18n） |
| `@json-render/codegen` | 从 json-render UI 树生成代码的工具 |
| `@json-render/devtools` | 框架无关的 devtools 核心，含面板 UI、事件存储、拾取器与流式监听 |
| `@json-render/devtools-react` | `@json-render/devtools` 的 React 适配器，提供开箱即用的 `<JsonRenderDevtools />` 组件 |
| `@json-render/devtools-vue` | `@json-render/devtools` 的 Vue 适配器 |
| `@json-render/devtools-svelte` | `@json-render/devtools` 的 Svelte 适配器 |
| `@json-render/devtools-solid` | `@json-render/devtools` 的 SolidJS 适配器 |
| `@json-render/redux` | `StateStore` 的 Redux 与 Redux Toolkit 适配器 |
| `@json-render/zustand` | `StateStore` 的 Zustand 适配器 |
| `@json-render/jotai` | `StateStore` 的 Jotai 适配器 |
| `@json-render/xstate` | `StateStore` 的 XState Store atom 适配器 |
| `@json-render/mcp` | 面向 Claude、ChatGPT、Cursor 与 VS Code 的 MCP Apps 集成 |
| `@json-render/yaml` | 带流式解析器、编辑模式与 AI SDK 转换的 YAML 传输格式 |

## 构建界面

定义一个组件目录，声明 AI 可用的组件（`catalog.ts`）：

```typescript
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({ title: z.string() }),
      slots: ["default"],
      description: "Container for grouping content",
    },
    Button: {
      props: z.object({ label: z.string() }),
      description: "Clickable button that emits a press event",
    },
  },
});
```

用 `defineRegistry` 把目录里的每个类型映射到组件（`registry.tsx`）：

```tsx
import { defineRegistry } from "@json-render/react";
import { catalog } from "./catalog";

export const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <div className="card">
        <h3>{props.title}</h3>
        {children}
      </div>
    ),
    Button: ({ props, emit }) => (
      <button onClick={() => emit("press")}>{props.label}</button>
    ),
  },
});
```

AI 会生成这样的 JSON Spec：

```json
{
  "root": "card-1",
  "elements": {
    "card-1": {
      "type": "Card",
      "props": { "title": "Revenue" },
      "children": ["button-1"]
    },
    "button-1": {
      "type": "Button",
      "props": { "label": "Refresh" },
      "children": []
    }
  }
}
```

渲染这份 Spec：

```tsx
import { JSONUIProvider, Renderer, type Spec } from "@json-render/react";
import { registry } from "./registry";

export function GeneratedUI({ spec }: { spec: Spec }) {
  return (
    <JSONUIProvider registry={registry} initialState={spec.state}>
      <Renderer spec={spec} registry={registry} />
    </JSONUIProvider>
  );
}
```

`JSONUIProvider` 为 `Renderer` 与渲染出的组件提供状态、可见性、动作与校验上下文。[快速上手](https://json-render.dev/docs/quick-start)展示了如何接好各个 Provider 与自定义处理器。

## 用 AI 生成

创建一个流式 API 路由。`catalog.prompt()` 会返回一段系统提示词，描述你的组件、props schema、动作与 Spec 格式：

```typescript
// app/api/generate/route.ts
import { streamText } from "ai";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const result = streamText({
    model: "anthropic/claude-haiku-4.5",
    system: catalog.prompt(),
    prompt,
  });
  return result.toTextStreamResponse();
}
```

在客户端，`useUIStream` 负责发送提示词，并在数据块到达时构建 Spec：

```tsx
import { JSONUIProvider, Renderer, useUIStream } from "@json-render/react";
import { registry } from "./registry";

export function GeneratedUI() {
  const { spec, isStreaming, send } = useUIStream({ api: "/api/generate" });

  return (
    <>
      <button disabled={isStreaming} onClick={() => send("Show revenue")}>
        Generate
      </button>
      <JSONUIProvider registry={registry} initialState={spec?.state}>
        <Renderer spec={spec} registry={registry} loading={isStreaming} />
      </JSONUIProvider>
    </>
  );
}
```

## 使用预构建组件

`@json-render/shadcn` 为 36 个 shadcn/ui 组件提供定义及对应的实现，无需从零搭建：

```typescript
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";

const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Heading: shadcnComponentDefinitions.Heading,
    Button: shadcnComponentDefinitions.Button,
  },
  actions: {},
});
```

把它与 `@json-render/core`、`@json-render/react` 一同安装，再用 `defineRegistry` 以相同名称注册来自 `@json-render/shadcn` 的实现。需要 Tailwind CSS；详见 [shadcn API 参考](https://json-render.dev/docs/api/shadcn)。

## 文档

- [简介](https://json-render.dev/docs)：什么是生成式 UI，以及 json-render 如何工作。
- [快速上手](https://json-render.dev/docs/quick-start)：从目录到流式 UI 的完整应用。
- [目录（Catalog）](https://json-render.dev/docs/catalog)：定义 AI 可用的组件与动作。
- [渲染器](https://json-render.dev/docs/renderers)：支持的目标平台与平台配置。
- [流式渲染](https://json-render.dev/docs/streaming)：在模型响应时逐步渲染 Spec。
- [数据绑定](https://json-render.dev/docs/data-binding)：把 props 连接到状态，并串联动作。
- [Jev（实验性）](https://json-render.dev/docs/jev)：用决策模型组合 Spec。
- [API 参考](https://json-render.dev/docs/api/core)：各包 API，从 core 开始。
- [在线示例](https://json-render.dev/examples)：渲染器与集成的演示。
- [可运行示例](https://github.com/vercel-labs/json-render/tree/main/examples)：官方仓库中的应用。

要在本地运行示例，先安装依赖，再用 `pnpm install` 与 `pnpm dev` 启动工作区。`dev` 脚本需要 [portless](https://github.com/vercel-labs/portless)；文档与演练场运行在 http://json-render.localhost:1355。

## 贡献

本地开发方式、仓库结构与 Pull Request 规范见官方仓库的 [CONTRIBUTING.md](https://github.com/vercel-labs/json-render/blob/main/CONTRIBUTING.md)。问题反馈请提交到 [GitHub Issues](https://github.com/vercel-labs/json-render/issues)。
