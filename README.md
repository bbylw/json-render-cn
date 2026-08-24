# json-render

**生成式 UI 框架。**

通过提示词生成动态、个性化的 UI，同时不牺牲可靠性。预定义的组件和动作用以保证输出安全、可预期。

```bash
# React
npm install @json-render/core @json-render/react
# 使用预置 shadcn/ui 组件的 React
npm install @json-render/shadcn
# 或 React Native
npm install @json-render/core @json-render/react-native
# 或视频
npm install @json-render/core @json-render/remotion
# 或 PDF 文档
npm install @json-render/core @json-render/react-pdf
# 或 HTML 邮件
npm install @json-render/core @json-render/react-email @react-email/components @react-email/render
# 或 Vue
npm install @json-render/core @json-render/vue
# 或 Svelte
npm install @json-render/core @json-render/svelte
# 或 SolidJS
npm install @json-render/core @json-render/solid
# 或终端 UI
npm install @json-render/core @json-render/ink ink react
# 或完整的 Next.js 应用（路由、布局、SSR、元数据）
npm install @json-render/core @json-render/react @json-render/next
# 或 3D 场景（通过 GaussianSplat 组件支持高斯溅射）
npm install @json-render/core @json-render/react-three-fiber @react-three/fiber @react-three/drei three
```

## 为什么选择 json-render？

json-render 是一个**生成式 UI** 框架：AI 基于你定义的自然语言提示生成界面，并被限制在既定组件范围内。你设定护栏，AI 在其中生成：

- **有护栏** - AI 只能使用你目录中的组件
- **可预期** - JSON 输出每次都符合你的 schema
- **快速** - 随着模型响应流式地逐步渲染
- **跨平台** - 同一份目录可生成 React、Vue、Svelte、Solid（Web）以及 React Native（移动端）
- **开箱即用** - 内置 36 个预构建的 shadcn/ui 组件，即取即用

## 快速开始

### 1. 定义你的目录（Catalog）

```typescript
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({ title: z.string() }),
      description: "一个卡片容器",
    },
    Metric: {
      props: z.object({
        label: z.string(),
        value: z.string(),
        format: z.enum(["currency", "percent", "number"]).nullable(),
      }),
      description: "展示一个指标值",
    },
    Button: {
      props: z.object({
        label: z.string(),
        action: z.string(),
      }),
      description: "可点击按钮",
    },
  },
  actions: {
    export_report: { description: "导出仪表盘为 PDF" },
    refresh_data: { description: "刷新所有指标" },
  },
});
```

### 2. 定义你的组件

```tsx
import { defineRegistry, Renderer } from "@json-render/react";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <div className="card">
        <h3>{props.title}</h3>
        {children}
      </div>
    ),
    Metric: ({ props }) => (
      <div className="metric">
        <span>{props.label}</span>
        <span>{format(props.value, props.format)}</span>
      </div>
    ),
    Button: ({ props, emit }) => (
      <button onClick={() => emit("press")}>{props.label}</button>
    ),
  },
});
```

### 3. 渲染 AI 生成的 Spec

```tsx
function Dashboard({ spec }) {
  return <Renderer spec={spec} registry={registry} />;
}
```

**就这么简单。** AI 生成 JSON，你安全地渲染它。

---

## 包列表

| 包                           | 说明                                                                   |
| ---------------------------- | ---------------------------------------------------------------------- |
| `@json-render/core`          | Schema、目录、AI 提示、动态 props、SpecStream 工具                      |
| `@json-render/react`         | React 渲染器、上下文、Hooks                                            |
| `@json-render/vue`           | Vue 3 渲染器、组合式函数（composables）、提供者                        |
| `@json-render/svelte`        | 基于 runes 响应式的 Svelte 5 渲染器                                    |
| `@json-render/solid`         | 细粒度响应式上下文的 SolidJS 渲染器                                    |
| `@json-render/shadcn`        | 36 个预构建的 shadcn/ui 组件（Radix UI + Tailwind CSS）                |
| `@json-render/shadcn-svelte` | 36 个预构建的 shadcn-svelte 组件（Svelte 5 + Tailwind CSS）            |
| `@json-render/react-three-fiber` | 面向 3D 场景的 React Three Fiber 渲染器（20 个内置组件，含 GaussianSplat） |
| `@json-render/react-native`  | 带标准移动端组件的 React Native 渲染器                                 |
| `@json-render/next`          | Next.js 渲染器 —— JSON 变成含路由、布局、SSR 的完整应用               |
| `@json-render/remotion`      | Remotion 视频渲染器、时间线 schema                                     |
| `@json-render/react-pdf`     | 从 spec 生成 PDF 文档的 React PDF 渲染器                               |
| `@json-render/react-email`   | 从 spec 生成 HTML/纯文本邮件的 React Email 渲染器                      |
| `@json-render/ink`           | 带交互式 TUI 内置组件的 Ink 终端渲染器                                 |
| `@json-render/image`         | 通过 Satori 生成 SVG/PNG 的图像渲染器（OG 图、社交卡片）               |
| `@json-render/directives`    | 预构建的自定义指令 —— $format、$math、$concat、$count、$truncate、$pluralize、$join、$t（i18n） |
| `@json-render/codegen`       | 从 json-render UI 树生成代码的工具                                      |
| `@json-render/devtools`      | 与框架无关的 devtools 核心 —— 面板 UI、事件存储、拾取器、流监听        |
| `@json-render/devtools-react`    | `@json-render/devtools` 的 React 适配器（开箱即用的 `<JsonRenderDevtools />`） |
| `@json-render/devtools-vue`      | `@json-render/devtools` 的 Vue 适配器                                  |
| `@json-render/devtools-svelte`   | `@json-render/devtools` 的 Svelte 适配器                               |
| `@json-render/devtools-solid`    | `@json-render/devtools` 的 SolidJS 适配器                              |
| `@json-render/redux`         | `StateStore` 的 Redux / Redux Toolkit 适配器                           |
| `@json-render/zustand`       | `StateStore` 的 Zustand 适配器                                         |
| `@json-render/jotai`         | `StateStore` 的 Jotai 适配器                                           |
| `@json-render/xstate`        | `StateStore` 的 XState Store（atom）适配器                             |
| `@json-render/mcp`           | 面向 Claude、ChatGPT、Cursor、VS Code 的 MCP Apps 集成                 |
| `@json-render/yaml`          | 带流式解析器、编辑模式、AI SDK 转换的 YAML 传输格式                    |

## 渲染器

### React（UI）

```tsx
import { defineRegistry, Renderer } from "@json-render/react";
import { schema } from "@json-render/react/schema";

// 扁平 spec 格式（root 键 + elements 映射）
const spec = {
  root: "card-1",
  elements: {
    "card-1": {
      type: "Card",
      props: { title: "Hello" },
      children: ["button-1"],
    },
    "button-1": {
      type: "Button",
      props: { label: "Click me" },
      children: [],
    },
  },
};

// defineRegistry 创建类型安全的组件注册表
const { registry } = defineRegistry(catalog, { components });
<Renderer spec={spec} registry={registry} />;
```

### Vue（UI）

```typescript
import { h } from "vue";
import { defineRegistry, Renderer } from "@json-render/vue";
import { schema } from "@json-render/vue/schema";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) =>
      h("div", { class: "card" }, [h("h3", null, props.title), children]),
    Button: ({ props, emit }) =>
      h("button", { onClick: () => emit("press") }, props.label),
  },
});

// 在你的 Vue 组件模板中：
// <Renderer :spec="spec" :registry="registry" />
```

### Svelte（UI）

```typescript
import { defineRegistry, Renderer } from "@json-render/svelte";
import { schema } from "@json-render/svelte/schema";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => /* Svelte 5 代码片段 */,
    Button: ({ props, emit }) => /* Svelte 5 代码片段 */,
  },
});

// 在你的 Svelte 组件中：
// <Renderer spec={spec} registry={registry} />
```

### Solid（UI）

```tsx
import { defineRegistry, Renderer } from "@json-render/solid";
import { schema } from "@json-render/solid/schema";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: (renderProps) => <div>{renderProps.children}</div>,
    Button: (renderProps) => (
      <button onClick={() => renderProps.emit("press")}>
        {renderProps.element.props.label as string}
      </button>
    ),
  },
});

<Renderer spec={spec} registry={registry} />;
```

### shadcn/ui（Web）

```tsx
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { defineRegistry, Renderer } from "@json-render/react";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";
import { shadcnComponents } from "@json-render/shadcn";

// 从 36 个标准定义中挑选组件
const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Heading: shadcnComponentDefinitions.Heading,
    Button: shadcnComponentDefinitions.Button,
  },
  actions: {},
});

// 使用对应的实现
const { registry } = defineRegistry(catalog, {
  components: {
    Card: shadcnComponents.Card,
    Stack: shadcnComponents.Stack,
    Heading: shadcnComponents.Heading,
    Button: shadcnComponents.Button,
  },
});

<Renderer spec={spec} registry={registry} />;
```

### React Native（移动端）

```tsx
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react-native/schema";
import {
  standardComponentDefinitions,
  standardActionDefinitions,
} from "@json-render/react-native/catalog";
import { defineRegistry, Renderer } from "@json-render/react-native";

// 内置 25+ 标准组件
const catalog = defineCatalog(schema, {
  components: { ...standardComponentDefinitions },
  actions: standardActionDefinitions,
});

const { registry } = defineRegistry(catalog, { components: {} });
<Renderer spec={spec} registry={registry} />;
```

### Remotion（视频）

```tsx
import { Player } from "@remotion/player";
import {
  Renderer,
  schema,
  standardComponentDefinitions,
} from "@json-render/remotion";

// 时间线 spec 格式
const spec = {
  composition: {
    id: "video",
    fps: 30,
    width: 1920,
    height: 1080,
    durationInFrames: 300,
  },
  tracks: [{ id: "main", name: "Main", type: "video", enabled: true }],
  clips: [
    {
      id: "clip-1",
      trackId: "main",
      component: "TitleCard",
      props: { title: "Hello" },
      from: 0,
      durationInFrames: 90,
    },
  ],
  audio: { tracks: [] },
};

<Player
  component={Renderer}
  inputProps={{ spec }}
  durationInFrames={spec.composition.durationInFrames}
  fps={spec.composition.fps}
  compositionWidth={spec.composition.width}
  compositionHeight={spec.composition.height}
/>;
```

### React PDF（文档）

```typescript
import { renderToBuffer } from "@json-render/react-pdf";

const spec = {
  root: "doc",
  elements: {
    doc: {
      type: "Document",
      props: { title: "Invoice" },
      children: ["page-1"],
    },
    "page-1": {
      type: "Page",
      props: { size: "A4" },
      children: ["heading-1", "table-1"],
    },
    "heading-1": {
      type: "Heading",
      props: { text: "Invoice #1234", level: "h1" },
      children: [],
    },
    "table-1": {
      type: "Table",
      props: {
        columns: [
          { header: "Item", width: "60%" },
          { header: "Price", width: "40%", align: "right" },
        ],
        rows: [
          ["Widget A", "$10.00"],
          ["Widget B", "$25.00"],
        ],
      },
      children: [],
    },
  },
};

// 渲染为 buffer、流或文件
const buffer = await renderToBuffer(spec);
```

### React Email（邮件）

```typescript
import { renderToHtml } from "@json-render/react-email";
import { schema, standardComponentDefinitions } from "@json-render/react-email";
import { defineCatalog } from "@json-render/core";

const catalog = defineCatalog(schema, {
  components: standardComponentDefinitions,
});

const spec = {
  root: "html-1",
  elements: {
    "html-1": {
      type: "Html",
      props: { lang: "en", dir: "ltr" },
      children: ["head-1", "body-1"],
    },
    "head-1": { type: "Head", props: {}, children: [] },
    "body-1": {
      type: "Body",
      props: { style: { backgroundColor: "#f6f9fc" } },
      children: ["container-1"],
    },
    "container-1": {
      type: "Container",
      props: {
        style: { maxWidth: "600px", margin: "0 auto", padding: "20px" },
      },
      children: ["heading-1", "text-1"],
    },
    "heading-1": { type: "Heading", props: { text: "Welcome" }, children: [] },
    "text-1": {
      type: "Text",
      props: { text: "Thanks for signing up." },
      children: [],
    },
  },
};

const html = await renderToHtml(spec);
```

### Image（SVG/PNG）

```typescript
import { renderToPng } from "@json-render/image/render";

const spec = {
  root: "frame",
  elements: {
    frame: {
      type: "Frame",
      props: { width: 1200, height: 630, backgroundColor: "#1a1a2e" },
      children: ["heading"],
    },
    heading: {
      type: "Heading",
      props: { text: "Hello World", level: "h1", color: "#ffffff" },
      children: [],
    },
  },
};

// 渲染为 PNG（需要 @resvg/resvg-js）
const png = await renderToPng(spec, { fonts });

// 或渲染为 SVG 字符串
import { renderToSvg } from "@json-render/image/render";
const svg = await renderToSvg(spec, { fonts });
```

### Three.js（3D）

```tsx
import { defineCatalog } from "@json-render/core";
import { schema, defineRegistry } from "@json-render/react";
import {
  threeComponentDefinitions,
  threeComponents,
  ThreeCanvas,
} from "@json-render/react-three-fiber";

const catalog = defineCatalog(schema, {
  components: {
    Box: threeComponentDefinitions.Box,
    Sphere: threeComponentDefinitions.Sphere,
    AmbientLight: threeComponentDefinitions.AmbientLight,
    DirectionalLight: threeComponentDefinitions.DirectionalLight,
    GaussianSplat: threeComponentDefinitions.GaussianSplat,
    OrbitControls: threeComponentDefinitions.OrbitControls,
  },
  actions: {},
});

const { registry } = defineRegistry(catalog, {
  components: {
    Box: threeComponents.Box,
    Sphere: threeComponents.Sphere,
    AmbientLight: threeComponents.AmbientLight,
    DirectionalLight: threeComponents.DirectionalLight,
    GaussianSplat: threeComponents.GaussianSplat,
    OrbitControls: threeComponents.OrbitControls,
  },
});

<ThreeCanvas
  spec={spec}
  registry={registry}
  shadows
  camera={{ position: [5, 5, 5], fov: 50 }}
  style={{ width: "100%", height: "100vh" }}
/>;
```

### Next.js（完整应用）

```typescript
import type { NextAppSpec } from "@json-render/next";
import { createNextApp } from "@json-render/next/server";
import { NextAppProvider } from "@json-render/next";

const spec: NextAppSpec = {
  metadata: { title: { default: "My App", template: "%s | My App" } },
  layouts: {
    main: {
      root: "shell",
      elements: {
        shell: { type: "Container", props: {}, children: ["nav", "slot"] },
        nav: { type: "NavBar", props: {}, children: [] },
        slot: { type: "Slot", props: {}, children: [] },
      },
    },
  },
  routes: {
    "/": {
      layout: "main",
      metadata: { title: "Home" },
      page: {
        root: "hero",
        elements: {
          hero: { type: "Card", props: { title: "Welcome" }, children: [] },
        },
      },
    },
  },
};

// 服务端：生成 Page、generateMetadata、generateStaticParams
const app = createNextApp({ spec });

// 客户端：用 NextAppProvider 包裹你的布局
// <NextAppProvider registry={registry} handlers={handlers}>
//   {children}
// </NextAppProvider>
```

### shadcn-svelte（Svelte）

```typescript
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/svelte/schema";
import { defineRegistry, Renderer } from "@json-render/svelte";
import { shadcnComponentDefinitions } from "@json-render/shadcn-svelte/catalog";
import { shadcnComponents } from "@json-render/shadcn-svelte";

const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Heading: shadcnComponentDefinitions.Heading,
    Button: shadcnComponentDefinitions.Button,
  },
  actions: {},
});

const { registry } = defineRegistry(catalog, {
  components: {
    Card: shadcnComponents.Card,
    Stack: shadcnComponents.Stack,
    Heading: shadcnComponents.Heading,
    Button: shadcnComponents.Button,
  },
});

// 在你的 Svelte 组件中：
// <Renderer spec={spec} registry={registry} />
```

### Devtools

可即插即用的检查面板，适用于任意 json-render 应用。包含 spec 树、状态编辑器、动作日志、流日志、目录浏览器、DOM 拾取器。

```tsx
// React
import { JsonRenderDevtools } from "@json-render/devtools-react";

<JSONUIProvider registry={registry} handlers={handlers}>
  <Renderer spec={spec} registry={registry} />
  <JsonRenderDevtools spec={spec} catalog={catalog} messages={messages} />
</JSONUIProvider>;
```

浮动开关出现在右下角。快捷键：`Ctrl`/`Cmd` + `Shift` + `J`。在生产环境会摇树优化（tree-shake）为 `null`。

支持 React、Vue、Svelte 和 Solid —— 把 `@json-render/devtools-react` 换成与你的渲染器对应的适配器即可。

### Ink（终端）

```tsx
import { defineCatalog } from "@json-render/core";
import {
  schema,
  standardComponentDefinitions,
  standardActionDefinitions,
  defineRegistry,
  Renderer,
  JSONUIProvider,
} from "@json-render/ink";

const catalog = defineCatalog(schema, {
  components: { ...standardComponentDefinitions },
  actions: standardActionDefinitions,
});

const { registry } = defineRegistry(catalog, { components: {} });

const spec = {
  root: "card-1",
  elements: {
    "card-1": {
      type: "Card",
      props: { title: "Status" },
      children: ["status-1"],
    },
    "status-1": {
      type: "StatusLine",
      props: { label: "Build", status: "success" },
      children: [],
    },
  },
};

<JSONUIProvider initialState={{}}>
  <Renderer spec={spec} registry={registry} />
</JSONUIProvider>;
```

## 特性

### 流式（SpecStream）

逐步流式地输出 AI 响应：

```typescript
import { createSpecStreamCompiler } from "@json-render/core";

const compiler = createSpecStreamCompiler<MySpec>();

// 随着分块到达逐步处理
const { result, newPatches } = compiler.push(chunk);
setSpec(result); // 用部分结果更新 UI

// 获取最终结果
const finalSpec = compiler.getResult();
```

### AI 提示生成

从你的目录生成系统提示词：

```typescript
const systemPrompt = catalog.prompt();
// 包含组件描述、props schema、可用动作
```

### 条件可见性

```json
{
  "type": "Alert",
  "props": { "message": "Error occurred" },
  "visible": [
    { "$state": "/form/hasError" },
    { "$state": "/form/errorDismissed", "not": true }
  ]
}
```

### 动态 Props

任意 prop 值都可以通过表达式数据驱动：

```json
{
  "type": "Icon",
  "props": {
    "name": {
      "$cond": { "$state": "/activeTab", "eq": "home" },
      "$then": "home",
      "$else": "home-outline"
    },
    "color": {
      "$cond": { "$state": "/activeTab", "eq": "home" },
      "$then": "#007AFF",
      "$else": "#8E8E93"
    }
  }
}
```

表达式形式：

- **`{ "$state": "/state/key" }`** - 从状态模型读取一个值
- **`{ "$cond": <condition>, "$then": <value>, "$else": <value> }`** - 评估条件并选择分支
- **`{ "$template": "Hello, ${/user/name}!" }`** - 将状态值插值进字符串
- **`{ "$computed": "fn", "args": { ... } }`** - 调用已注册函数，传入已解析的参数

### 动作

组件可以触发动作，包括内置的 `setState` 动作：

```json
{
  "type": "Pressable",
  "props": {
    "action": "setState",
    "actionParams": { "statePath": "/activeTab", "value": "home" }
  },
  "children": ["home-icon"]
}
```

`setState` 动作直接更新状态模型，从而重新评估可见性条件与动态 prop 表达式。

### 状态监听器

通过触发动作来响应状态变化：

```json
{
  "type": "Select",
  "props": {
    "value": { "$bindState": "/form/country" },
    "options": ["US", "Canada", "UK"]
  },
  "watch": {
    "/form/country": {
      "action": "loadCities",
      "params": { "country": { "$state": "/form/country" } }
    }
  }
}
```

`watch` 是元素上的顶级字段（与 `type`/`props`/`children` 平级）。监听器在被监听的值发生变化时触发，而非在初次渲染时。

---

## 示例

```bash
git clone https://github.com/vercel-labs/json-render
cd json-render
pnpm install
pnpm dev
```

- http://json-render.localhost:1355 - 文档与 Playground
- http://dashboard-demo.json-render.localhost:1355 - 示例仪表盘
- http://react-email-demo.json-render.localhost:1355 - React Email 示例
- http://remotion-demo.json-render.localhost:1355 - Remotion 视频示例
- 聊天示例：在 `https://github.com/vercel-labs/json-render/tree/main/examples/chat` 中运行 `pnpm dev`
- Svelte 示例：在 `https://github.com/vercel-labs/json-render/tree/main/examples/svelte` 或 `https://github.com/vercel-labs/json-render/tree/main/examples/svelte-chat` 中运行 `pnpm dev`
- Vue 示例：在 `https://github.com/vercel-labs/json-render/tree/main/examples/vue` 中运行 `pnpm dev`
- Vite 渲染器（React + Vue + Svelte + Solid）：在 `https://github.com/vercel-labs/json-render/tree/main/examples/vite-renderers` 中运行 `pnpm dev`
- React Native 示例：在 `https://github.com/vercel-labs/json-render/tree/main/examples/react-native` 中运行 `npx expo start`
- 高斯溅射（R3F）：在 `https://github.com/vercel-labs/json-render/tree/main/examples/react-three-fiber-gsplat` 中运行 `pnpm dev`
- 高斯溅射（实验性独立 gsplat.js 示例）：在 `https://github.com/vercel-labs/json-render/tree/main/examples/gsplat` 中运行 `pnpm dev`

## 工作原理

```mermaid
flowchart LR
    A[用户提示] --> B[AI + 目录]
    B --> C[JSON Spec]
    C --> D[渲染器]

    B -.- E([有护栏])
    C -.- F([可预期])
    D -.- G([流式])
```

1. **定义护栏** - AI 可以使用的组件、动作和数据绑定
2. **提示** - 用自然语言描述你想要什么
3. **AI 生成 JSON** - 输出始终可预期，被限制在你的目录内
4. **快速渲染** - 随着模型响应流式地逐步渲染

## 许可证

Apache-2.0
