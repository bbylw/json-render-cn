export type RendererCat = "web" | "fullstack" | "media" | "terminal";

export type RendererTarget = {
  name: string;
  pkg: string;
  icon: string;
  cat: RendererCat;
  desc: string;
  badge?: "NEW" | "0.24" | "0.23" | "0.22";
};

export const rendererCats: Array<{ id: RendererCat | "all"; label: string }> = [
  { id: "all", label: "全部 18" },
  { id: "web", label: "Web 与组件库" },
  { id: "fullstack", label: "全栈与移动端" },
  { id: "media", label: "文档与媒体" },
  { id: "terminal", label: "终端" },
];

export const rendererTargets: RendererTarget[] = [
  {
    name: "React",
    pkg: "@json-render/react",
    icon: "Atom",
    cat: "web",
    desc: "React 19 渲染器、JSONUIProvider 与全套 Hooks；0.24 新增 /server 入口支持 RSC。",
  },
  {
    name: "Vue",
    pkg: "@json-render/vue",
    icon: "Triangle",
    cat: "web",
    desc: "Vue 3 渲染器，组合式函数与完整数据绑定、校验、循环作用域。",
  },
  {
    name: "Svelte",
    pkg: "@json-render/svelte",
    icon: "Component",
    cat: "web",
    desc: "基于 Svelte 5 Runes 细粒度响应式系统的官方渲染器。",
  },
  {
    name: "SolidJS",
    pkg: "@json-render/solid",
    icon: "Boxes",
    cat: "web",
    desc: "无虚拟 DOM，基于 Solid 细粒度 Signals 的上下文渲染器。",
  },
  {
    name: "shadcn/ui",
    pkg: "@json-render/shadcn",
    icon: "PanelTop",
    cat: "web",
    desc: "36 个预构建组件（Radix UI + Tailwind CSS），定义与实现开箱即用。",
  },
  {
    name: "shadcn-svelte",
    pkg: "@json-render/shadcn-svelte",
    icon: "Layers",
    cat: "web",
    desc: "36 个 Svelte 5 + Tailwind CSS 预构建无障碍组件。",
  },
  {
    name: "Next.js",
    pkg: "@json-render/next",
    icon: "Globe",
    cat: "fullstack",
    badge: "0.24",
    desc: "把 Spec 编译为带路由、布局、SSR 与元数据的全栈应用；新增 renderPage。",
  },
  {
    name: "TanStack Start",
    pkg: "@json-render/tanstack-start",
    icon: "Blocks",
    cat: "fullstack",
    badge: "NEW",
    desc: "Splat 路由、布局、SSR 加载器与 head 元数据；0.24 新增 renderPage。",
  },
  {
    name: "React Native",
    pkg: "@json-render/react-native",
    icon: "Smartphone",
    cat: "fullstack",
    desc: "面向 iOS / Android 的原生移动组件渲染器。",
  },
  {
    name: "Chat SDK",
    pkg: "@json-render/chat",
    icon: "MessageSquare",
    cat: "fullstack",
    badge: "0.22",
    desc: "一套目录原生投递到 Slack Block Kit、Teams Adaptive Cards 等平台。",
  },
  {
    name: "SwiftUI",
    pkg: "JSONRender (SwiftPM)",
    icon: "AppWindow",
    cat: "fullstack",
    badge: "0.23",
    desc: "JSONRenderCore + JSONRenderSwiftUI 原生视图与 macOS 示例，和 React 一致性对拍。",
  },
  {
    name: "Remotion",
    pkg: "@json-render/remotion",
    icon: "Clapperboard",
    cat: "media",
    desc: "时间线 Schema 驱动的视频渲染器：合成、轨道、转场与特效。",
  },
  {
    name: "React PDF",
    pkg: "@json-render/react-pdf",
    icon: "FileText",
    cat: "media",
    desc: "从 Spec 动态导出精确排版的 PDF 报表、发票与凭证。",
  },
  {
    name: "React Email",
    pkg: "@json-render/react-email",
    icon: "Mail",
    cat: "media",
    desc: "生成兼容主流邮件客户端的 HTML 与纯文本邮件；0.24 支持 functions/directives。",
  },
  {
    name: "Image",
    pkg: "@json-render/image",
    icon: "Image",
    cat: "media",
    desc: "通过 Satori 输出 SVG / PNG，用于 OG 封面图与社交卡片。",
  },
  {
    name: "React Three Fiber",
    pkg: "@json-render/react-three-fiber",
    icon: "Orbit",
    cat: "media",
    desc: "3D 场景渲染器，支持 Gaussian Splatting 高斯溅射模型。",
  },
  {
    name: "Ink",
    pkg: "@json-render/ink",
    icon: "SquareTerminal",
    cat: "terminal",
    desc: "基于 Ink 的 React 终端界面：表格、进度条、Spinner、Tabs 与焦点循环。",
  },
  {
    name: "TUI",
    pkg: "@json-render/tui",
    icon: "Terminal",
    cat: "terminal",
    badge: "0.24",
    desc: "Vercel Labs tui 原生终端渲染，16 组件、状态机、可编译原生二进制并通过 MCP 控制。",
  },
];

export type PackageCat =
  | "Core"
  | "Renderer"
  | "Components"
  | "Integration"
  | "Devtools"
  | "State"
  | "Tooling";

export type PackageEntry = {
  name: string;
  cat: PackageCat;
  desc: string;
  isNew?: boolean;
};

export const packageCats: Array<{ id: PackageCat | "all"; label: string }> = [
  { id: "all", label: "全部 31" },
  { id: "Core", label: "Core" },
  { id: "Renderer", label: "Renderer" },
  { id: "Components", label: "Components" },
  { id: "Integration", label: "Integration" },
  { id: "Devtools", label: "Devtools" },
  { id: "State", label: "State" },
  { id: "Tooling", label: "Tooling" },
];

export const packages: PackageEntry[] = [
  { name: "@json-render/core", cat: "Core", desc: "Schema、Catalog、Prompt 编译、动态 Props、SpecStream、evaluateStaticSpec" },
  { name: "@json-render/react", cat: "Renderer", desc: "React 渲染器、Providers、Hooks、/server RSC 入口" },
  { name: "@json-render/vue", cat: "Renderer", desc: "Vue 3 渲染器、Composables 与 Providers" },
  { name: "@json-render/svelte", cat: "Renderer", desc: "Svelte 5 Runes 响应式渲染器" },
  { name: "@json-render/solid", cat: "Renderer", desc: "SolidJS 细粒度信号渲染器" },
  { name: "@json-render/shadcn", cat: "Components", desc: "36 个预构建 shadcn/ui 组件定义与实现" },
  { name: "@json-render/shadcn-svelte", cat: "Components", desc: "36 个预构建 shadcn-svelte 组件" },
  { name: "@json-render/react-native", cat: "Renderer", desc: "iOS / Android 原生移动端渲染器" },
  { name: "@json-render/next", cat: "Renderer", desc: "Next.js 全栈应用渲染：路由、布局、SSR、元数据与 renderPage" },
  { name: "@json-render/tanstack-start", cat: "Renderer", desc: "TanStack Start 全栈应用渲染与 SSR 加载器", isNew: true },
  { name: "@json-render/remotion", cat: "Renderer", desc: "Remotion 时间线视频渲染器" },
  { name: "@json-render/react-pdf", cat: "Renderer", desc: "React PDF 文档渲染器" },
  { name: "@json-render/react-email", cat: "Renderer", desc: "React Email 邮件渲染器（HTML / 纯文本）" },
  { name: "@json-render/chat", cat: "Renderer", desc: "Chat SDK 消息卡片渲染器（Slack / Teams / Discord）", isNew: true },
  { name: "@json-render/ink", cat: "Renderer", desc: "Ink 命令行交互式终端界面渲染器" },
  { name: "@json-render/tui", cat: "Renderer", desc: "Vercel Labs tui 原生终端渲染器与 Session 状态机", isNew: true },
  { name: "@json-render/image", cat: "Renderer", desc: "Satori 图像渲染器（SVG / PNG）" },
  { name: "@json-render/react-three-fiber", cat: "Renderer", desc: "3D 场景与 Gaussian Splatting 渲染器" },
  { name: "@json-render/directives", cat: "Integration", desc: "预置指令：$format / $math / $concat / $count / $truncate / $pluralize / $join / $t" },
  { name: "@json-render/codegen", cat: "Tooling", desc: "遍历 Spec、收集组件、序列化 Props 的代码导出工具" },
  { name: "@json-render/mcp", cat: "Integration", desc: "MCP Apps：工具/资源注册、useJsonRenderApp，含 tasks / elicitation / events / webmcp 子路径" },
  { name: "@json-render/yaml", cat: "Integration", desc: "YAML 线格式、流式解析器与 AI SDK Transform" },
  { name: "@json-render/devtools", cat: "Devtools", desc: "框架无关调试核心：Spec 树、状态、事件、流、Catalog、DOM 拾取" },
  { name: "@json-render/devtools-react", cat: "Devtools", desc: "React Devtools 适配器与 <JsonRenderDevtools />" },
  { name: "@json-render/devtools-vue", cat: "Devtools", desc: "Vue 3 Devtools 适配器" },
  { name: "@json-render/devtools-svelte", cat: "Devtools", desc: "Svelte 5 Devtools 适配器" },
  { name: "@json-render/devtools-solid", cat: "Devtools", desc: "SolidJS Devtools 适配器" },
  { name: "@json-render/redux", cat: "State", desc: "Redux / Redux Toolkit 外部状态适配器" },
  { name: "@json-render/zustand", cat: "State", desc: "Zustand 外部状态适配器" },
  { name: "@json-render/jotai", cat: "State", desc: "Jotai 原子状态适配器" },
  { name: "@json-render/xstate", cat: "State", desc: "XState Store 状态适配器" },
];
