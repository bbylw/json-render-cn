import type { Spec } from "@json-render/react";

/**
 * json-render 官方中文文档与展示网站 —— 整站内容完全由 JSON Spec 描述驱动。
 * 由 src/registry.tsx 中的注册表进行自举渲染：36 个 shadcn/ui 组件 + 文档专用组件。
 */

const GITHUB = "https://github.com/vercel-labs/json-render";

/* ------------------------------------------------------------------ */
/* 整站 Spec                                                            */
/* ------------------------------------------------------------------ */

export const siteSpec: Spec = {
  root: "page",
  elements: {
    /* 根布局：垂直排列所有区块 */
    page: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: [
        "nav",
        "hero",
        "docs-sec",
        "play",
        "why",
        "how",
        "binding-sec",
        "streaming-sec",
        "rend",
        "feat",
        "pkg",
        "foot",
      ],
    },

    /* ---------------- 顶部导航栏 ---------------- */
    nav: {
      type: "NavBar",
      props: { version: "0.20.0", githubUrl: GITHUB },
      children: [
        "nav-l1",
        "nav-l2",
        "nav-l3",
        "nav-l4",
        "nav-l5",
        "nav-l6",
        "nav-l7",
      ],
    },
    "nav-l1": { type: "Link", props: { label: "文档中心", href: "#docs" } },
    "nav-l2": { type: "Link", props: { label: "在线演练", href: "#playground" } },
    "nav-l3": { type: "Link", props: { label: "核心理念", href: "#why" } },
    "nav-l4": { type: "Link", props: { label: "数据绑定", href: "#data-binding" } },
    "nav-l5": { type: "Link", props: { label: "流式协议", href: "#streaming" } },
    "nav-l6": { type: "Link", props: { label: "多端渲染", href: "#renderers" } },
    "nav-l7": { type: "Link", props: { label: "生态包", href: "#packages" } },

    /* ---------------- 首屏 HERO ---------------- */
    hero: {
      type: "Section",
      props: { id: "top", hero: true },
      children: ["hero-stack"],
    },
    "hero-stack": {
      type: "Stack",
      props: { direction: "vertical", gap: "lg", stagger: true },
      children: [
        "hero-badge",
        "hero-title",
        "hero-lead",
        "hero-code",
        "hero-btns",
        "hero-stats",
      ],
    },
    "hero-badge": {
      type: "HeroBadge",
      props: { text: "生成式 UI 框架 · Apache-2.0 开源 · 官方中文文档" },
    },
    "hero-title": {
      type: "HeroTitle",
      props: { line: "通过提示词生成 UI，", highlight: "不牺牲可靠性与安全性" },
    },
    "hero-lead": {
      type: "Lead",
      props: {
        text: "json-render 是专为大语言模型打造的 Generative UI 框架。AI 在你预定义的组件目录（Catalog）内组合生成界面，输出符合 Zod Schema 校验与 SpecStream 流式传输，安全、可靠且原生运行于 Web 及移动端。",
      },
    },
    "hero-code": {
      type: "CodeBlock",
      props: {
        title: "快速安装",
        lang: "bash",
        code: [
          "# React 核心与渲染器",
          "npm install @json-render/core @json-render/react",
          "",
          "# 推荐：官方预置 36 个 shadcn/ui 组件库",
          "npm install @json-render/shadcn",
          "",
          "# 或使用 bun / pnpm / yarn",
          "bun add @json-render/core @json-render/react @json-render/shadcn",
        ].join("\n"),
      },
    },
    "hero-btns": {
      type: "Stack",
      props: { direction: "horizontal", gap: "md" },
      children: ["hero-cta1", "hero-cta2", "hero-cta3"],
    },
    "hero-cta1": {
      type: "ButtonLink",
      props: { label: "阅读完整文档", href: "#docs", variant: "primary" },
    },
    "hero-cta2": {
      type: "ButtonLink",
      props: { label: "在线演练场", href: "#playground", variant: "secondary" },
    },
    "hero-cta3": {
      type: "ButtonLink",
      props: {
        label: "GitHub 源码",
        href: GITHUB,
        variant: "secondary",
        external: true,
      },
    },
    "hero-stats": {
      type: "Stack",
      props: { direction: "horizontal", gap: "xl" },
      children: ["hero-st1", "hero-st2", "hero-st3", "hero-st4"],
    },
    "hero-st1": { type: "Stat", props: { value: "36+", label: "内置 shadcn 组件" } },
    "hero-st2": { type: "Stat", props: { value: "8 种", label: "核心动态表达式" } },
    "hero-st3": { type: "Stat", props: { value: "15+", label: "多端渲染目标平台" } },
    "hero-st4": { type: "Stat", props: { value: "28 个", label: "官方生态包" } },

    /* ---------------- 全景中文文档中心 ---------------- */
    "docs-sec": {
      type: "Section",
      props: { id: "docs", index: "01" },
      children: ["docs-head", "docs-explorer"],
    },
    "docs-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["docs-badge", "docs-title", "docs-lead"],
    },
    "docs-badge": {
      type: "Badge",
      props: { text: "官方文档库 · 深度中文版", variant: "outline" },
    },
    "docs-title": {
      type: "SectionTitle",
      props: { text: "json-render 全景中文文档中心" },
    },
    "docs-lead": {
      type: "Lead",
      props: {
        text: "同步官方最新文档体系，涵盖起步架构、Catalog 护栏、扁平 Spec 规范、8 大数据绑定表达式、条件可见性、SpecStream 流式协议与 AI SDK 集成、多端渲染指南及 API 全景速查。",
      },
    },
    "docs-explorer": { type: "DocsExplorer", props: {} },

    /* ---------------- 在线演练场 ---------------- */
    play: {
      type: "Section",
      props: { id: "playground", index: "02" },
      children: ["play-head", "playground"],
    },
    "play-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["play-badge", "play-title", "play-lead"],
    },
    "play-badge": { type: "Badge", props: { text: "INTERACTIVE DEMO", variant: "outline" } },
    "play-title": { type: "SectionTitle", props: { text: "交互式 JSON Spec 演练场" } },
    "play-lead": {
      type: "Lead",
      props: {
        text: "本站的所有 UI 元素均由 json-render 渲染。编辑左侧 JSON，右侧即时响应——亲身体验大模型生成 JSON、你安全渲染的流畅流程。",
      },
    },
    playground: { type: "Playground", props: {} },

    /* ---------------- 为什么选择 json-render ---------------- */
    why: {
      type: "Section",
      props: { id: "why", index: "03" },
      children: ["why-head", "why-grid"],
    },
    "why-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["why-badge", "why-title", "why-lead"],
    },
    "why-badge": {
      type: "Badge",
      props: { text: "核心价值与差异", variant: "outline" },
    },
    "why-title": { type: "SectionTitle", props: { text: "AI 生成，你有护栏" } },
    "why-lead": {
      type: "Lead",
      props: {
        text: "生成式 UI 不等于失控的动态代码执行。通过类型安全的目录与架构设计，让 AI 在约束内发挥最大设计创意。",
      },
    },
    "why-grid": {
      type: "ResponsiveGrid",
      props: { cols: "bento", stagger: true },
      children: ["why-c1", "why-c2", "why-c3", "why-c4", "why-c5"],
    },
    "why-c1": {
      type: "FeatureCard",
      props: {
        icon: "Shield",
        title: "安全护栏（Guardrails）",
        description:
          "AI 只能调用 Catalog 声明的组件与动作，绝不执行不受信的字符串脚本，彻底杜绝 XSS 注入与模型越权风险。",
      },
    },
    "why-c2": {
      type: "FeatureCard",
      props: {
        icon: "FileJson",
        title: "强类型与 Schema 约束",
        description:
          "基于 Zod 定义 Props 类型，自动剔除非法属性，保证每一次大模型输出结构均 100% 符合预期。",
      },
    },
    "why-c3": {
      type: "FeatureCard",
      props: {
        icon: "Zap",
        title: "SpecStream 增量流式渲染",
        description:
          "基于 RFC 6902 JSON Patch 补丁流，随着大模型分块输出实时局部挂载渲染，无需等待完整返回即可呈现首屏。",
      },
    },
    "why-c4": {
      type: "FeatureCard",
      props: {
        icon: "Layers",
        title: "全平台跨端能力",
        description:
          "同一份 JSON Spec 可直接渲染到 React、Vue、Svelte、Solid、React Native、PDF、Email、Remotion 视频及终端 TUI。",
      },
    },
    "why-c5": {
      type: "FeatureCard",
      props: {
        icon: "Package",
        title: "开箱即用生态",
        description:
          "内置 36 个 shadcn/ui 组件、8 大数据绑定表达式、状态监听器、Devtools 调试面板与反向代码导出工具。",
      },
    },

    /* ---------------- 工作原理 ---------------- */
    how: {
      type: "Section",
      props: { id: "how", index: "04" },
      children: ["how-head", "how-flow", "how-grid"],
    },
    "how-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["how-badge", "how-title", "how-lead"],
    },
    "how-badge": { type: "Badge", props: { text: "工作流程", variant: "outline" } },
    "how-title": { type: "SectionTitle", props: { text: "四步跑通生成式 UI" } },
    "how-lead": {
      type: "Lead",
      props: {
        text: "从 Catalog 编译提示词，到 LLM 输出 SpecStream，再到客户端原生挂载——全链路安全透明。",
      },
    },
    "how-flow": {
      type: "FlowDiagram",
      props: {
        nodes: [
          { label: "1. 定义护栏目录 (Catalog)", icon: "ListChecks" },
          { label: "2. 自动编译 Prompt", icon: "Brain" },
          { label: "3. LLM 输出 SpecStream", icon: "FileJson" },
          { label: "4. 客户端原生安全渲染", icon: "Rocket" },
        ],
      },
      children: ["how-b1", "how-b2", "how-b3", "how-b4"],
    },
    "how-b1": { type: "Badge", props: { text: "Zod 类型约束", variant: "secondary" } },
    "how-b2": { type: "Badge", props: { text: "无代码注入", variant: "secondary" } },
    "how-b3": { type: "Badge", props: { text: "RFC 6902 Patch", variant: "secondary" } },
    "how-b4": { type: "Badge", props: { text: "毫秒级首帧", variant: "secondary" } },
    "how-grid": {
      type: "ResponsiveGrid",
      props: { cols: "4", stagger: true },
      children: ["how-s1", "how-s2", "how-s3", "how-s4"],
    },
    "how-s1": {
      type: "StepCard",
      props: {
        step: 1,
        icon: "ListChecks",
        title: "定义护栏目录",
        description: "使用 defineCatalog 与 Zod 声明 AI 可用的组件列表、属性约束与动作行为。",
      },
    },
    "how-s2": {
      type: "StepCard",
      props: {
        step: 2,
        icon: "Brain",
        title: "编译系统提示词",
        description: "调用 catalog.prompt() 自动生成给大语言模型的 System Prompt，包含所有组件 Schema 签名。",
      },
    },
    "how-s3": {
      type: "StepCard",
      props: {
        step: 3,
        icon: "Waves",
        title: "流式输出 SpecStream",
        description: "LLM 按照提示词输出以 JSONL 为载体的增量 Patch 补丁流，无需复杂嵌套包装。",
      },
    },
    "how-s4": {
      type: "StepCard",
      props: {
        step: 4,
        icon: "Rocket",
        title: "原生安全渲染",
        description: "Renderer 接收补丁流并即时挂载真实组件，支持动态状态插值、双向绑定与事件触发。",
      },
    },

    /* ---------------- 数据绑定与 8 大表达式 ---------------- */
    "binding-sec": {
      type: "Section",
      props: { id: "data-binding", index: "05" },
      children: ["binding-head", "binding-grid"],
    },
    "binding-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["binding-badge", "binding-title", "binding-lead"],
    },
    "binding-badge": {
      type: "Badge",
      props: { text: "动态计算与状态", variant: "outline" },
    },
    "binding-title": {
      type: "SectionTitle",
      props: { text: "数据绑定与 8 大表达式系统" },
    },
    "binding-lead": {
      type: "Lead",
      props: {
        text: "json-render 遵循 RFC 6901 JSON Pointer 规范，提供 8 大表达式满足状态读取、表单双向绑定、条件分支与模板插值。",
      },
    },
    "binding-grid": {
      type: "ResponsiveGrid",
      props: { cols: "2", stagger: true },
      children: ["bind-c1", "bind-c2", "bind-c3", "bind-c4"],
    },
    "bind-c1": {
      type: "CodeFeatureCard",
      props: {
        icon: "Braces",
        title: "$state 与 $template 状态插值",
        description: "$state 单向读取指定路径的状态值；$template 支持 ${/path} 动态字符串插值。",
        lang: "json",
        code: [
          "{",
          '  "type": "Text",',
          '  "props": {',
          '    "content": {',
          '      "$template": "尊敬的 ${/user/role}：${/user/name}，欢迎回来！"',
          "    }",
          "  }",
          "}",
        ].join("\n"),
      },
    },
    "bind-c2": {
      type: "CodeFeatureCard",
      props: {
        icon: "Sliders",
        title: "$bindState 表单双向绑定",
        description: "表单控件（Input/Switch/Select）绑定状态路径后，用户输入会自动同步回写状态模型。",
        lang: "json",
        code: [
          "{",
          '  "type": "Input",',
          '  "props": {',
          '    "label": "手机号码",',
          '    "value": { "$bindState": "/form/phone" },',
          '    "placeholder": "请输入 11 位手机号"',
          "  }",
          "}",
        ].join("\n"),
      },
    },
    "bind-c3": {
      type: "CodeFeatureCard",
      props: {
        icon: "Eye",
        title: "$cond 条件分支计算",
        description: "根据 $state 条件的真假状态，动态切换返回不同的属性值。",
        lang: "json",
        code: [
          "{",
          '  "type": "Badge",',
          '  "props": {',
          '    "text": {',
          '      "$cond": { "$state": "/server/isHealthy" },',
          '      "$then": "服务正常",',
          '      "$else": "服务异常"',
          "    },",
          '    "variant": {',
          '      "$cond": { "$state": "/server/isHealthy" },',
          '      "$then": "success",',
          '      "$else": "destructive"',
          "    }",
          "  }",
          "}",
        ].join("\n"),
      },
    },
    "bind-c4": {
      type: "CodeFeatureCard",
      props: {
        icon: "ListChecks",
        title: "$item / $bindItem / $index 列表循环",
        description: "配合 repeat 属性迭代数组时，可在子节点内访问当前项字段、双向绑定及序号索引。",
        lang: "json",
        code: [
          "{",
          '  "type": "Checkbox",',
          '  "props": {',
          '    "label": { "$item": "title" },',
          '    "checked": { "$bindItem": "completed" }',
          "  }",
          "}",
        ].join("\n"),
      },
    },

    /* ---------------- 流式协议与 AI SDK ---------------- */
    "streaming-sec": {
      type: "Section",
      props: { id: "streaming", index: "06" },
      children: ["streaming-head", "streaming-grid"],
    },
    "streaming-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["streaming-badge", "streaming-title", "streaming-lead"],
    },
    "streaming-badge": {
      type: "Badge",
      props: { text: "实时流式响应", variant: "outline" },
    },
    "streaming-title": {
      type: "SectionTitle",
      props: { text: "SpecStream 协议与 AI SDK 双生成模式" },
    },
    "streaming-lead": {
      type: "Lead",
      props: {
        text: "支持 Standalone（独立 UI 看板）与 Inline（对话内嵌 UI）两大生成模式，无缝对接 Vercel AI SDK。",
      },
    },
    "streaming-grid": {
      type: "ResponsiveGrid",
      props: { cols: "2", stagger: true },
      children: ["stream-c1", "stream-c2"],
    },
    "stream-c1": {
      type: "CodeFeatureCard",
      props: {
        icon: "Terminal",
        title: "Standalone 独立模式服务端",
        description: "模型直接输出 JSONL Patch 流，整个 API 返回纯 UI Spec，适合仪表盘构建器。",
        lang: "ts",
        code: [
          'import { streamText } from "ai";',
          'import { catalog } from "@/lib/catalog";',
          "",
          "export async function POST(req: Request) {",
          "  const { prompt } = await req.json();",
          "  const result = streamText({",
          '    model: "anthropic/claude-3-5-sonnet-latest",',
          "    system: catalog.prompt(),",
          "    prompt,",
          "  });",
          "  return result.toTextStreamResponse();",
          "}",
        ].join("\n"),
      },
    },
    "stream-c2": {
      type: "CodeFeatureCard",
      props: {
        icon: "Atom",
        title: "客户端 useUIStream 渐进渲染",
        description: "客户端使用 useUIStream Hook 连接 API 路由，随分块到达实时局部挂载渲染。",
        lang: "tsx",
        code: [
          '"use client";',
          'import { useUIStream, Renderer } from "@json-render/react";',
          'import { registry } from "@/lib/registry";',
          "",
          "export function Dashboard() {",
          "  const { spec, isStreaming, send } = useUIStream({",
          '    api: "/api/generate",',
          "  });",
          "  return (",
          "    <div>",
          '      <button onClick={() => send("生成本季度财务指标")}>生成</button>',
          "      <Renderer spec={spec} registry={registry} loading={isStreaming} />",
          "    </div>",
          "  );",
          "}",
        ].join("\n"),
      },
    },

    /* ---------------- 多端渲染目标 ---------------- */
    rend: {
      type: "Section",
      props: { id: "renderers", index: "07" },
      children: ["rend-head", "rend-grid"],
    },
    "rend-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["rend-badge", "rend-title", "rend-lead"],
    },
    "rend-badge": { type: "Badge", props: { text: "多端生态", variant: "outline" } },
    "rend-title": { type: "SectionTitle", props: { text: "一份 Spec，渲染到任何终端" } },
    "rend-lead": {
      type: "Lead",
      props: {
        text: "从现代 Web、移动端、SSR，到 PDF 报表、HTML 邮件与 3D 空间——统一的数据协议跨越任意介质。",
      },
    },
    "rend-grid": {
      type: "ResponsiveGrid",
      props: { cols: "3", stagger: true },
      children: [
        "rend-c1",
        "rend-c2",
        "rend-c3",
        "rend-c4",
        "rend-c5",
        "rend-c6",
        "rend-c7",
        "rend-c8",
        "rend-c9",
        "rend-c10",
        "rend-c11",
        "rend-c12",
        "rend-c13",
        "rend-c14",
        "rend-c15",
      ],
    },
    "rend-c1": {
      type: "RendererCard",
      props: {
        icon: "Atom",
        title: "React",
        description: "React 19 渲染器、上下文与 Hooks，支持 SpecStream 流式直出。",
        tag: "Web",
      },
    },
    "rend-c2": {
      type: "RendererCard",
      props: {
        icon: "Triangle",
        title: "Vue",
        description: "Vue 3 渲染器、组合式函数（composables）与 Pinia 状态绑定。",
        tag: "Web",
      },
    },
    "rend-c3": {
      type: "RendererCard",
      props: {
        icon: "Component",
        title: "Svelte",
        description: "基于 Svelte 5 Runes 细粒度响应式系统的官方渲染器。",
        tag: "Web",
      },
    },
    "rend-c4": {
      type: "RendererCard",
      props: {
        icon: "Boxes",
        title: "SolidJS",
        description: "无虚拟 DOM，细粒度信号（Signals）响应式上下文渲染器。",
        tag: "Web",
      },
    },
    "rend-c5": {
      type: "RendererCard",
      props: {
        icon: "PanelTop",
        title: "shadcn/ui",
        description: "36 个预构建组件（Radix UI + Tailwind CSS），即插即用。",
        tag: "组件库",
      },
    },
    "rend-c6": {
      type: "RendererCard",
      props: {
        icon: "PanelTop",
        title: "shadcn-svelte",
        description: "36 个 Svelte 5 + Tailwind CSS 预构建无障碍组件。",
        tag: "组件库",
      },
    },
    "rend-c7": {
      type: "RendererCard",
      props: {
        icon: "Smartphone",
        title: "React Native",
        description: "带 25+ 原生移动端组件的 iOS / Android 原生渲染器。",
        tag: "移动端",
      },
    },
    "rend-c8": {
      type: "RendererCard",
      props: {
        icon: "Globe",
        title: "Next.js",
        description: "JSON Spec 变成具备路由、布局、SSR 与元数据的全栈应用。",
        tag: "全栈",
      },
    },
    "rend-c9": {
      type: "RendererCard",
      props: {
        icon: "Clapperboard",
        title: "Remotion",
        description: "时间线 Schema 驱动的动态视频渲染器，输出高品质 MP4。",
        tag: "视频",
      },
    },
    "rend-c10": {
      type: "RendererCard",
      props: {
        icon: "FileText",
        title: "React PDF",
        description: "从 Spec 动态导出精确排版的高清 PDF 报表与凭证。",
        tag: "文档",
      },
    },
    "rend-c11": {
      type: "RendererCard",
      props: {
        icon: "Mail",
        title: "React Email",
        description: "从 Spec 导出兼容全球各邮件客户端的响应式 HTML / 文本邮件。",
        tag: "邮件",
      },
    },
    "rend-c12": {
      type: "RendererCard",
      props: {
        icon: "Image",
        title: "Image",
        description: "借助 Satori 生成 SVG / PNG（用于动态 OG 图与社交媒体卡片）。",
        tag: "图像",
      },
    },
    "rend-c13": {
      type: "RendererCard",
      props: {
        icon: "Orbit",
        title: "Three.js",
        description: "3D 场景与 GaussianSplatting 高斯溅射模型渲染器。",
        tag: "3D",
      },
    },
    "rend-c14": {
      type: "RendererCard",
      props: {
        icon: "SquareTerminal",
        title: "Ink",
        description: "带丰富 TUI 交互式组件的 Node.js 命令行终端渲染器。",
        tag: "终端",
      },
    },
    "rend-c15": {
      type: "RendererCard",
      props: {
        icon: "Bug",
        title: "Devtools",
        description: "可视化 Spec 树、实时状态修改、动作审查日志与 DOM 拾取器。",
        tag: "调试",
      },
    },

    /* ---------------- 核心特性卡片 ---------------- */
    feat: {
      type: "Section",
      props: { id: "features", index: "08" },
      children: ["feat-head", "feat-stack"],
    },
    "feat-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["feat-badge", "feat-title", "feat-lead"],
    },
    "feat-badge": { type: "Badge", props: { text: "核心能力", variant: "outline" } },
    "feat-title": { type: "SectionTitle", props: { text: "面向生产环境的设计" } },
    "feat-lead": {
      type: "Lead",
      props: {
        text: "流式渲染、条件可见性、状态监听器与代码反向导出——Spec 是高可用、可交互的生产级界面。",
      },
    },
    "feat-stack": {
      type: "Stack",
      props: { direction: "vertical", gap: "lg", stagger: true },
      children: [
        "feat-c1",
        "feat-c2",
        "feat-c3",
        "feat-c4",
      ],
    },
    "feat-c1": {
      type: "CodeFeatureCard",
      props: {
        icon: "Eye",
        title: "多条件组合可见性 (Visibility)",
        description: "元素根据状态动态显隐，支持与/或关系和多种比较操作符（eq, ne, gt, gte, lt, lte, in, not）。",
        lang: "json",
        code: [
          "{",
          '  "type": "Alert",',
          '  "props": { "message": "系统出现异常报警" },',
          '  "visible": [',
          '    { "$state": "/system/hasError" },',
          '    { "$state": "/system/dismissed", "not": true }',
          "  ]",
          "}",
        ].join("\n"),
      },
    },
    "feat-c2": {
      type: "CodeFeatureCard",
      props: {
        icon: "Activity",
        title: "Watchers 状态监听器",
        description: "监听指定状态路径变化并触发级联动作（如联动下拉菜单、自动计算汇总）。",
        lang: "json",
        code: [
          "{",
          '  "type": "Select",',
          '  "props": { "value": { "$bindState": "/filter/category" } },',
          '  "watch": {',
          '    "/filter/category": {',
          '      "action": "reloadProducts",',
          '      "params": { "cat": { "$state": "/filter/category" } }',
          "    }",
          "  }",
          "}",
        ].join("\n"),
      },
    },
    "feat-c3": {
      type: "CodeFeatureCard",
      props: {
        icon: "FileCode",
        title: "代码反向导出 (@json-render/codegen)",
        description: "将满意的 JSON Spec 反向编译为无运行时依赖的原生 React / JSX 源码，快速沉淀为静态代码资产。",
        lang: "ts",
        code: [
          'import { generateReactCode } from "@json-render/codegen";',
          "",
          "// 将 JSON Spec 编译为干净的 TSX 源码字符串",
          "const tsxCode = generateReactCode(spec, {",
          '  componentLibrary: "shadcn",',
          "});",
          'console.log(tsxCode); // 输出标准 React 函数组件',
        ].join("\n"),
      },
    },
    "feat-c4": {
      type: "CodeFeatureCard",
      props: {
        icon: "Sliders",
        title: "预构建指令库 (@json-render/directives)",
        description: "内置 $format、$math、$concat、$truncate、$pluralize、$join、$t 等高频格式化指令。",
        lang: "json",
        code: [
          "{",
          '  "type": "Text",',
          '  "props": {',
          '    "content": {',
          '      "$format": "currency",',
          '      "value": { "$state": "/order/amount" },',
          '      "currency": "CNY"',
          "    }",
          "  }",
          "}",
        ].join("\n"),
      },
    },

    /* ---------------- 生态包列表 ---------------- */
    pkg: {
      type: "Section",
      props: { id: "packages", index: "09" },
      children: ["pkg-head", "pkg-table-wrap", "pkg-note"],
    },
    "pkg-head": {
      type: "Stack",
      props: { direction: "vertical", gap: "sm", stagger: true },
      children: ["pkg-badge", "pkg-title", "pkg-lead"],
    },
    "pkg-badge": { type: "Badge", props: { text: "官方生态", variant: "outline" } },
    "pkg-title": { type: "SectionTitle", props: { text: "官方全量 npm 模块库 (28 Packages)" } },
    "pkg-lead": {
      type: "Lead",
      props: {
        text: "包含核心引擎、UI 渲染器、状态适配器、Devtools 调试套件与集成工具，均可在 npm 自由安装。",
      },
    },
    "pkg-table-wrap": { type: "ScrollX", props: {}, children: ["pkg-table"] },
    "pkg-table": {
      type: "Table",
      props: {
        columns: ["包名", "分类", "说明与核心功能"],
        rows: [
          ["@json-render/core", "Core", "Schema 体系、defineCatalog 目录声明、Prompt 编译器、底层 SpecStream 协议"],
          ["@json-render/react", "Renderer", "React 19 渲染器、JSONUIProvider、StateProvider、useUIStream Hook"],
          ["@json-render/shadcn", "Components", "36 个官方预制 shadcn/ui 组件（Radix UI + Tailwind CSS）"],
          ["@json-render/shadcn-svelte", "Components", "36 个官方预制 shadcn-svelte 组件（Svelte 5 + Tailwind CSS）"],
          ["@json-render/vue", "Renderer", "Vue 3 渲染器、组合式函数（Composables）与组件映射"],
          ["@json-render/svelte", "Renderer", "基于 Svelte 5 Runes 细粒度响应式的官方渲染器"],
          ["@json-render/solid", "Renderer", "基于 SolidJS 细粒度 Signals 响应式的官方渲染器"],
          ["@json-render/react-native", "Renderer", "支持 iOS/Android 原生移动端组件库的 React Native 渲染器"],
          ["@json-render/next", "Renderer", "Next.js 全栈渲染器——将 JSON 编译为具备路由、布局、SSR 的应用"],
          ["@json-render/react-pdf", "Renderer", "从 Spec 动态生成高清 PDF 文档与财务凭据"],
          ["@json-render/react-email", "Renderer", "从 Spec 生成兼容全平台的响应式 HTML / 纯文本邮件"],
          ["@json-render/image", "Renderer", "通过 Satori 将 Spec 渲染为 SVG / PNG 图像（动态 OG 封面图）"],
          ["@json-render/remotion", "Renderer", "基于时间轴 Schema 动态渲染 MP4 视频的 Remotion 渲染器"],
          ["@json-render/react-three-fiber", "Renderer", "3D 场景渲染器（含 GaussianSplatting 高斯溅射支持）"],
          ["@json-render/ink", "Renderer", "命令行终端 TUI 交互式界面渲染器"],
          ["@json-render/directives", "Directives", "内置格式化指令：$format, $math, $concat, $count, $truncate, $pluralize, $join, $t"],
          ["@json-render/codegen", "Codegen", "将 JSON Spec 反向编译导出为静态 React/JSX 源码"],
          ["@json-render/devtools", "Devtools", "框架无关的 Devtools 核心（Spec 树审查、事件日志、DOM 拾取器）"],
          ["@json-render/devtools-react", "Devtools", "React Devtools 适配器（开箱即用的 <JsonRenderDevtools />）"],
          ["@json-render/devtools-vue", "Devtools", "Vue 3 Devtools 调试适配器"],
          ["@json-render/devtools-svelte", "Devtools", "Svelte 5 Devtools 调试适配器"],
          ["@json-render/devtools-solid", "Devtools", "SolidJS Devtools 调试适配器"],
          ["@json-render/redux", "State Adapter", "StateStore 的 Redux / Redux Toolkit 外部状态适配器"],
          ["@json-render/zustand", "State Adapter", "StateStore 的 Zustand 外部状态适配器"],
          ["@json-render/jotai", "State Adapter", "StateStore 的 Jotai 原子状态适配器"],
          ["@json-render/xstate", "State Adapter", "StateStore 的 XState Store 适配器"],
          ["@json-render/mcp", "AI Integration", "面向 Claude、ChatGPT、Cursor、VS Code 的 Model Context Protocol Apps 集成"],
          ["@json-render/yaml", "Format", "带流式解析器、编辑模式与 AI SDK 转换的 YAML 格式支持"],
        ],
      },
    },
    "pkg-note": {
      type: "Text",
      props: {
        text: "所有包均发布于 npm，使用 MIT / Apache-2.0 开源许可。可根据技术栈选择按需引入。",
        variant: "caption",
      },
    },

    /* ---------------- 页脚 ---------------- */
    foot: {
      type: "Footer",
      props: { license: "Apache-2.0", githubUrl: GITHUB },
      children: ["foot-l1", "foot-l2", "foot-l3", "foot-l4", "foot-l5"],
    },
    "foot-l1": {
      type: "Link",
      props: { label: "GitHub 仓库", href: GITHUB },
    },
    "foot-l2": { type: "Link", props: { label: "文档中心", href: "#docs" } },
    "foot-l3": { type: "Link", props: { label: "在线演练", href: "#playground" } },
    "foot-l4": { type: "Link", props: { label: "数据绑定", href: "#data-binding" } },
    "foot-l5": { type: "Link", props: { label: "生态包列表", href: "#packages" } },
  },
};
