export type DocCalloutType = "note" | "tip" | "important" | "warning";

export type DocSection = {
  heading: string;
  text?: string;
  bullets?: string[];
  code?: {
    title?: string;
    lang: "bash" | "ts" | "tsx" | "json" | "jsonl" | "yaml" | "text";
    code: string;
  };
  table?: { columns: string[]; rows: string[][] };
  callout?: { type: DocCalloutType; title: string; message: string };
};

export type DocCategory = "start" | "core" | "render" | "integrate" | "tools";

export type DocTopic = {
  id: string;
  cat: DocCategory;
  badge: string;
  icon: string;
  title: string;
  desc: string;
  sections: DocSection[];
};

export const docCategories: Array<{ id: DocCategory; label: string }> = [
  { id: "start", label: "起步" },
  { id: "core", label: "核心概念" },
  { id: "render", label: "渲染与流式" },
  { id: "integrate", label: "集成与协议" },
  { id: "tools", label: "工具与参考" },
];

export const docTopics: DocTopic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: "intro",
    cat: "start",
    badge: "01",
    icon: "Rocket",
    title: "生成式 UI 与整体架构",
    desc: "AI 生成界面，而非生成代码：目录（Catalog）定义护栏，JSON Spec 描述界面，原生渲染器负责安全落地。",
    sections: [
      {
        heading: "什么是 Generative UI",
        text: "多数 AI 集成把界面当作固定的容器：开发者预先写死布局，模型只负责填文本或数据。**生成式 UI** 则让模型决定「显示哪些组件、如何排布、绑定哪些数据、接哪些动作」，每一次回答都能生成独一无二的界面。\n\n直接让模型输出可执行代码或 HTML 会带来幻觉组件、XSS 与不可控结构。json-render 的答案是：你定义 **Catalog（组件与动作目录）**，AI 只能在该目录内生成 JSON Spec，宿主工程用原生组件渲染。",
        callout: {
          type: "important",
          title: "安全模型",
          message: "json-render 不在客户端 eval 或注入任意脚本。所有元素都由宿主注册的组件原生渲染；内置组件还会用 sanitizeUrl 拒绝 javascript:、data: 等危险 URL。",
        },
      },
      {
        heading: "三步工作流",
        text: "无论是 React Web、终端 TUI 还是 Slack 卡片，流程完全一致：",
        bullets: [
          "**定义目录**：用 defineCatalog 声明 AI 可用的组件、props（Zod）、动作、函数与指令。",
          "**生成 Spec**：catalog.prompt() 编译出系统提示词，任意模型输出扁平 JSON Spec 或 SpecStream 补丁流。",
          "**原生渲染**：defineRegistry 把目录类型映射到真实组件，Renderer 流式挂载并处理状态、可见性与校验。",
        ],
      },
      {
        heading: "安装组合",
        text: "核心库与渲染器分离，按目标平台按需安装（React 渲染器要求 React 19 与 Zod 4；0.24 起 React 18.0+ 也被兼容）：",
        code: {
          title: "install.sh",
          lang: "bash",
          code: `# React Web + 预置 shadcn/ui 组件
npm install @json-render/core @json-render/react @json-render/shadcn

# 其他渲染目标
npm install @json-render/vue       # Vue 3
npm install @json-render/svelte    # Svelte 5
npm install @json-render/solid     # SolidJS
npm install @json-render/next      # Next.js 全栈
npm install @json-render/tanstack-start
npm install @json-render/tui tui   # 原生终端（Node 24+）
npm install @json-render/chat chat # Slack / Teams 卡片

# AI 生成
npm install ai                     # Vercel AI SDK`,
        },
      },
      {
        heading: "最小可运行示例",
        text: "一份目录、一个注册表、一个 Renderer，即可把 AI 输出的 JSON 渲染成真实界面：",
        code: {
          title: "app.tsx",
          lang: "tsx",
          code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { defineRegistry, JSONUIProvider, Renderer } from "@json-render/react";
import { z } from "zod";

const catalog = defineCatalog(schema, {
  components: {
    Card: { props: z.object({ title: z.string() }) },
    Text: { props: z.object({ text: z.string() }) },
  },
  actions: {},
});

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <section className="card">
        <h3>{props.title}</h3>
        {children}
      </section>
    ),
    Text: ({ props }) => <p>{props.text}</p>,
  },
});

const spec = {
  root: "card-1",
  elements: {
    "card-1": { type: "Card", props: { title: "你好" }, children: ["text-1"] },
    "text-1": { type: "Text", props: { text: "由 JSON Spec 驱动的原生界面" } },
  },
};

export function App() {
  return (
    <JSONUIProvider registry={registry} initialState={spec.state}>
      <Renderer spec={spec} registry={registry} />
    </JSONUIProvider>
  );
}`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "catalog",
    cat: "core",
    badge: "02",
    icon: "Shield",
    title: "Catalog、Schema 与 Registry",
    desc: "Catalog 是应用与 AI 之间的契约：声明可用组件、动态动作、函数与指令，并自动编译为系统提示词。",
    sections: [
      {
        heading: "定义目录：defineCatalog",
        text: "每个组件定义包含 props（Zod schema）、可选 slots、events 与 description；actions 定义动作及其 params；functions 声明 $computed 可调用的函数：",
        code: {
          title: "lib/catalog.ts",
          lang: "ts",
          code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({
        title: z.string(),
        description: z.string().nullable(),
      }),
      slots: ["default"],
      description: "分组内容的卡片容器",
    },
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["default", "secondary", "outline"]).nullable(),
      }),
      events: ["press"],
      description: "可点击按钮，触发 press 事件",
    },
  },
  actions: {
    exportCsv: { params: z.object({ format: z.string() }) },
  },
  functions: {
    formatCny: { description: "把数值格式化为人民币金额" },
  },
});`,
        },
      },
      {
        heading: "Schema 与跨框架复用",
        text: "schema 决定 Spec 的 JSON 形态。@json-render/react/schema 提供 root + elements 扁平树；@json-render/vue、svelte、solid、tui、chat 各自导出 schema。\n\n**自定义 Schema**：用 defineSchema 定义完全不同的 Spec 结构（如 A2UI 邻接表、Adaptive Cards），再用自定义 Renderer 消费——核心引擎不绑定任何 UI 结构。",
        code: {
          title: "Prompt 与 JSON Schema",
          lang: "ts",
          code: `// 自动生成包含组件签名、动作、指令、输出格式的系统提示词
const system = catalog.prompt({
  mode: "standalone", // 或 "inline"：允许散文 + SpecStream
  customRules: ["表单场景优先使用 Card 作为根元素"],
  directives,         // 可选：把自定义指令写入提示词
});

// 导出 JSON Schema（strict 模式适配结构化输出 API）
const jsonSchema = catalog.jsonSchema({ strict: true });`,
        },
      },
      {
        heading: "注册表：defineRegistry",
        text: "defineRegistry 把目录类型绑定到平台组件。组件收到 props、children、slots、emit、on、bindings（$bindState / $bindItem 解析出的可写状态路径）与 loading：",
        code: {
          title: "lib/registry.tsx",
          lang: "tsx",
          code: `import { defineRegistry, useBoundProp } from "@json-render/react";
import { catalog } from "./catalog";

export const { registry, handlers } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children, slots }) => (
      <div>
        <h3>{props.title}</h3>
        {slots?.header}
        {children}
      </div>
    ),
    Button: ({ props, emit }) => (
      <button onClick={() => emit("press")}>{props.label}</button>
    ),
  },
  actions: {
    exportCsv: async (params, setState) => {
      // 动作处理器可读写状态
      setState("/export/format", params.format);
    },
  },
});`,
        },
      },
      {
        heading: "复用 shadcn/ui 预置组件",
        text: "直接从 shadcnComponentDefinitions 挑选需要的组件并入目录，再通过 shadcnComponents 注册同名实现，即可获得 36 个 Radix + Tailwind 组件：",
        code: {
          title: "catalog-shadcn.ts",
          lang: "ts",
          code: `import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";

const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Text: shadcnComponentDefinitions.Text,
    Button: shadcnComponentDefinitions.Button,
    Input: shadcnComponentDefinitions.Input,
  },
  actions: {},
});`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "specs",
    cat: "core",
    badge: "03",
    icon: "FileJson",
    title: "Spec 扁平树与元素结构",
    desc: "Spec 是描述 UI 的 JSON 文档。React 默认 schema 采用 root + elements 扁平字典，天然适合流式局部补丁。",
    sections: [
      {
        heading: "根与元素字典",
        text: "root 指向入口元素 ID，elements 以 ID 为键存储所有节点。元素通过 children 数组引用子节点；slots 为具名插槽（React 与 Vue 支持）：",
        code: {
          title: "spec.json",
          lang: "json",
          code: `{
  "root": "dashboard",
  "elements": {
    "dashboard": {
      "type": "Stack",
      "props": { "direction": "vertical", "gap": "md" },
      "children": ["revenue", "refresh"],
      "slots": { "header": ["title"] }
    },
    "title": { "type": "Heading", "props": { "text": "业务概览", "level": "h2" } },
    "revenue": {
      "type": "Text",
      "props": { "text": { "$state": "/metrics/revenue" }, "variant": "lead" },
      "visible": { "$state": "/auth/isSignedIn" }
    },
    "refresh": {
      "type": "Button",
      "props": { "label": "刷新" },
      "on": { "press": { "action": "reload" } }
    }
  },
  "state": { "metrics": { "revenue": "¥ 128,430" } }
}`,
        },
      },
      {
        heading: "元素顶级字段",
        text: "除 type 与 props 外，以下字段都位于元素对象顶层（**不要放进 props**）：",
        table: {
          columns: ["字段", "说明"],
          rows: [
            ["`children`", "默认插槽的子元素 ID 数组"],
            ["`slots`", "具名插槽映射（如 header / footer），React 与 Vue 支持"],
            ["`visible`", "可见性条件：布尔、比较、$and / $or、$item / $index；不满足时不渲染"],
            ["`repeat`", "数组迭代：`{ statePath, key }`，子元素在循环作用域内求值"],
            ["`watch`", "状态监听：路径 → 动作绑定，只在值变化时触发"],
            ["`on`", "事件绑定：press / change 等事件 → 动作（可为数组顺序执行）"],
          ],
        },
      },
      {
        heading: "校验与自动修复",
        text: "AI 常见错误（把 visible / on / repeat 放进 props、引用不存在的子元素）可以在服务端或客户端兜底处理：",
        code: {
          title: "validate.ts",
          lang: "ts",
          code: `import { validateSpec, autoFixSpec } from "@json-render/core";

const { valid, issues } = validateSpec(spec, { checkOrphans: true });
if (!valid) console.warn(issues);

// 修复 visible / on / repeat 放错位置等常见问题
const { spec: fixed, fixes } = autoFixSpec(spec);`,
        },
      },
      {
        heading: "Spec 的来源",
        bullets: [
          "**AI 实时生成**：由 catalog.prompt() 约束的模型输出。",
          "**数据库 / API**：Spec 只是纯 JSON，可按用户或上下文存取。",
          "**静态文件**：常见页面的手写或预生成 Spec。",
          "**服务端预计算**：0.24 的 evaluateStaticSpec 可把 Spec 求值为静态节点树再下发。",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "binding",
    cat: "core",
    badge: "04",
    icon: "Braces",
    title: "数据绑定与 8 大表达式",
    desc: "基于 RFC 6901 JSON Pointer 的状态寻址：读取、循环、双向绑定、条件取值、模板插值与自定义计算。",
    sections: [
      {
        heading: "状态模型与 JSON Pointer",
        text: "Spec 可携带可选 state 字段，也可在运行时通过 StateProvider 或外部 Store（Zustand / Redux / Jotai / XState）注入。所有路径均为 `/` 分隔的 JSON Pointer：",
        code: {
          title: "paths.ts",
          lang: "ts",
          code: `// state = { user: { name: "Alice" }, todos: [{ title: "Buy milk", done: false }] }
"/user/name"      // "Alice"
"/todos/0/title"  // "Buy milk"
"/todos/1/done"   // false`,
        },
      },
      {
        heading: "八大动态表达式",
        table: {
          columns: ["表达式", "语法", "生效位置", "作用"],
          rows: [
            ["`$state`", '`{ "$state": "/path" }`', "任意 props", "从状态模型单向读取"],
            ["`$item`", '`{ "$item": "field" }`', "repeat 作用域内", "读取当前数组项字段（`\"\"` 取整项）"],
            ["`$index`", '`{ "$index": true }`', "repeat 作用域内", "当前循环的零基索引"],
            ["`$bindState`", '`{ "$bindState": "/path" }`', "表单组件的 value/checked/pressed", "双向绑定：读取并回写状态"],
            ["`$bindItem`", '`{ "$bindItem": "field" }`', "repeat 内的表单组件", "双向绑定当前数组项字段"],
            ["`$cond`", '`{ "$cond": cond, "$then": a, "$else": b }`', "任意 props", "按可见性条件取不同值"],
            ["`$template`", '`{ "$template": "Hi, ${/user/name}" }`', "字符串 props", "插值状态值；缺失路径为空串"],
            ["`$computed`", '`{ "$computed": "fn", "args": { ... } }`', "任意 props", "调用目录中注册的计算函数"],
          ],
        },
      },
      {
        heading: "repeat 循环渲染",
        text: "repeat 是元素顶级字段。容器元素按状态数组重复渲染其 children；每个子节点可通过 $item / $index 访问当前项：",
        code: {
          title: "todo-list.json",
          lang: "json",
          code: `{
  "type": "Stack",
  "repeat": { "statePath": "/todos", "key": "id" },
  "children": ["todo-row"],
  "state": {
    "todos": [{ "id": "1", "title": "Buy milk", "done": false }]
  }
}
// todo-row 内部：
{
  "type": "Checkbox",
  "props": {
    "label": { "$item": "title" },
    "checked": { "$bindItem": "done" }
  }
}`,
        },
        callout: {
          type: "tip",
          title: "过滤列表",
          message: "把 $item 条件直接写在带 repeat 的容器上，可以只渲染状态数组中匹配的项（React 渲染器支持），例如看板按状态分列。",
        },
      },
      {
        heading: "条件取值与字符串插值",
        code: {
          title: "expressions.json",
          lang: "json",
          code: `{
  "type": "Badge",
  "props": {
    "label": {
      "$cond": { "$state": "/user/isVip" },
      "$then": "VIP 会员",
      "$else": "普通用户"
    }
  }
}
{
  "type": "Text",
  "props": {
    "text": { "$template": "欢迎回来，\${/user/name}！你有 \${/inbox/count} 条消息。" }
  }
}`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "computed",
    cat: "core",
    badge: "05",
    icon: "Calculator",
    title: "计算值、指令与格式化",
    desc: "用 $computed 注册函数、$template 插值文本，再通过 @json-render/directives 或 defineDirective 扩展 $ 前缀指令。",
    sections: [
      {
        heading: "$computed：注册函数",
        text: "函数在目录中声明（写入提示词），在运行时通过 JSONUIProvider 的 functions 注入。参数可混用任意表达式：",
        code: {
          title: "computed.tsx",
          lang: "tsx",
          code: `const catalog = defineCatalog(schema, {
  components: { /* ... */ },
  functions: {
    fullName: { description: "拼接姓与名" },
    formatCurrency: { description: "格式化货币金额" },
  },
});

const functions = {
  fullName: (args) => \`\${args.first ?? ""} \${args.last ?? ""}\`.trim(),
  formatCurrency: (args) =>
    new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: String(args.currency ?? "CNY"),
    }).format(Number(args.value ?? 0)),
};

<JSONUIProvider registry={registry} functions={functions}>
  <Renderer spec={spec} registry={registry} />
</JSONUIProvider>`,
        },
      },
      {
        heading: "预置指令库",
        text: "安装 @json-render/directives 后，把 standardDirectives 同时传给渲染器与 catalog.prompt()；指令可任意嵌套组合：",
        code: {
          title: "directives.json",
          lang: "json",
          code: `{
  "type": "Text",
  "props": {
    "text": {
      "$format": "currency",
      "value": {
        "$math": "multiply",
        "a": { "$state": "/price" },
        "b": { "$state": "/qty" }
      },
      "currency": "CNY"
    }
  }
}`,
        },
        table: {
          columns: ["指令", "用途"],
          rows: [
            ["`$format`", "货币、百分比、数字与日期格式化"],
            ["`$math`", "加减乘除与取整等数值运算"],
            ["`$concat` / `$join`", "字符串拼接与数组连接"],
            ["`$count`", "数组 / 字符串长度统计"],
            ["`$truncate`", "按 Unicode 码点安全截断文本（0.24 修复代理对）"],
            ["`$pluralize`", "单复数文案处理"],
            ["`$t`", "i18n 多语言翻译（createI18nDirective，0.24 起参数按字面量替换）"],
          ],
        },
      },
      {
        heading: "自定义指令：defineDirective",
        text: "指令 = $ 前缀名称 + Zod schema + resolver。用 resolvePropValue 解析输入即可自然支持组合；内置表达式（$state、$cond 等）优先级始终高于自定义指令：",
        code: {
          title: "double.ts",
          lang: "ts",
          code: `import { defineDirective, resolvePropValue } from "@json-render/core";
import { z } from "zod";

export const doubleDirective = defineDirective({
  name: "$double",
  description: "把数值乘以 2",
  schema: z.object({ $double: z.unknown() }),
  resolve(value, ctx) {
    return Number(resolvePropValue(value.$double, ctx)) * 2;
  },
});

// 运行时：<JSONUIProvider directives={[doubleDirective]} ... />
// 提示词：catalog.prompt({ directives: [doubleDirective] })`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "visibility",
    cat: "core",
    badge: "06",
    icon: "Eye",
    title: "条件可见性与逻辑组合",
    desc: "visible 字段让 AI 无需编写逻辑即可生成条件界面：比较、取反、与或组合、重复项过滤以及 0.24 的 $value 条件。",
    sections: [
      {
        heading: "状态条件与比较操作符",
        text: "单条件比较一次只使用一个操作符（优先级 eq > neq > gt > gte > lt > lte），可加 not 取反；比较值可以是字面量或另一个状态路径：",
        table: {
          columns: ["条件", "示例", "说明"],
          rows: [
            ["真值判断", '`{ "$state": "/form/hasErrors" }`', "状态为 truthy 时可见"],
            ["取反", '`{ "$state": "/welcome/seen", "not": true }`', "状态为 falsy 时可见"],
            ["相等 / 不等", '`{ "$state": "/role", "eq": "admin" }` / `neq`', "等于 / 不等于目标值"],
            ["数值比较", '`{ "$state": "/cart/total", "gte": 100 }`', "支持 gt / gte / lt / lte"],
            ["状态间比较", '`{ "$state": "/balance", "gte": { "$state": "/min" } }`', "比较值可为 $state"],
            ["0.24 新：$value", '`{ "$value": { "$format": ... }, "eq": "..." }`', "左侧来源支持 $value，操作数可用自定义指令"],
          ],
        },
      },
      {
        heading: "AND / OR 组合",
        code: {
          title: "logic.json",
          lang: "json",
          code: `// 隐式 AND：数组内全部满足
{ "visible": [
  { "$state": "/auth/isSignedIn" },
  { "$state": "/order/amount", "gt": 0 }
]}

// OR 与显式 AND 嵌套
{ "visible": { "$or": [
  { "$and": [
    { "$state": "/user/isVip" },
    { "$state": "/cart/total", "gt": 50 }
  ]},
  { "$state": "/promo/active" }
]}}

// 常量
{ "visible": true }   // 总是可见
{ "visible": false }  // 从不渲染`,
        },
      },
      {
        heading: "循环作用域内的条件与过滤",
        text: "在 repeat 内用 $item / $index 对单项判断；把 $item 条件放在声明 repeat 的**容器**上，则按状态数组过滤要渲染的项：",
        code: {
          title: "filtered-list.json",
          lang: "json",
          code: `{
  "type": "Stack",
  "repeat": { "statePath": "/tasks", "key": "id" },
  "visible": { "$item": "status", "eq": "todo" },
  "children": ["task-card"]
}
// 子元素内：
{ "type": "Badge", "props": { "label": "逾期" }, "visible": { "$item": "isOverdue" } }
{ "type": "Separator", "visible": { "$index": true, "gt": 0 } }`,
        },
        callout: {
          type: "note",
          title: "跨渲染器差异",
          message: "容器级 $item 过滤目前由 React 渲染器实现；其他渲染器在 repeat 作用域外求值容器条件。",
        },
      },
      {
        heading: "在 React 中使用",
        text: "JSONUIProvider 已内置 VisibilityProvider，Renderer 自动跳过不可见元素；也可以调用 useIsVisible 在自定义组件内求值条件。",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "watchers",
    cat: "core",
    badge: "07",
    icon: "Radio",
    title: "Watchers 与动作系统",
    desc: "watch 监听状态路径变化并级联触发动作；on 响应交互事件。0.24 起动作支持成功的后续步骤数组与确认弹窗。",
    sections: [
      {
        heading: "watch 字段",
        text: "watch 是元素顶级字段，把状态路径映射到一个或多个动作绑定。只在值发生变化时触发（初始渲染不触发），按引用比较；同一路径上的多个动作顺序执行：",
        code: {
          title: "watch.json",
          lang: "json",
          code: `{
  "type": "Select",
  "props": {
    "label": "国家/地区",
    "value": { "$bindState": "/form/country" },
    "options": ["US", "Canada", "UK"]
  },
  "watch": {
    "/form/country": [
      {
        "action": "loadCities",
        "params": { "country": { "$state": "/form/country" } }
      },
      { "action": "setState", "params": { "statePath": "/form/city", "value": "" } }
    ]
  }
}`,
        },
      },
      {
        heading: "联级下拉与动作处理器",
        text: "动作处理器在 defineRegistry 的 actions 中声明，接收 params 与 setState；异步结果可直接写回状态：",
        code: {
          title: "handlers.ts",
          lang: "ts",
          code: `const { registry, handlers } = defineRegistry(catalog, {
  components: { /* ... */ },
  actions: {
    loadCities: async (params, setState) => {
      const res = await fetch(\`/api/cities?country=\${params.country}\`);
      setState("/availableCities", await res.json());
    },
  },
});`,
        },
      },
      {
        heading: "watch 与 on 的边界",
        table: {
          columns: ["机制", "触发时机", "典型场景"],
          rows: [
            ["`on`", "用户交互（press / change / blur）", "按钮点击、表单提交"],
            ["`watch`", "状态值变化（任何来源）", "级联数据加载、跨字段同步、派生计算"],
          ],
        },
      },
      {
        heading: "0.24：动作后续步骤与确认",
        text: "onSuccess / onError 现在可以接收有序步骤数组，例如先写状态再调用动作或跳转；动作也可带 confirm 声明，由渲染器在 UI 层弹出确认（TUI 的确认流程同样基于此）。",
        code: {
          title: "follow-up.json",
          lang: "json",
          code: `{
  "on": {
    "press": {
      "action": "saveDraft",
      "onSuccess": [
        { "action": "setState", "params": { "statePath": "/ui/saved", "value": true } },
        { "action": "navigate", "params": { "to": "/dashboard" } }
      ],
      "onError": [
        { "action": "setState", "params": { "statePath": "/ui/error", "value": true } }
      ]
    }
  }
}`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "validation",
    cat: "core",
    badge: "08",
    icon: "CheckCheck",
    title: "表单校验",
    desc: "内置 14 个校验器，支持参数、跨字段比对、条件启用与 validateOn 时机控制；也可注册自定义校验函数。",
    sections: [
      {
        heading: "在 JSON 中使用 checks",
        text: "表单组件通过 $bindState 绑定值，并在 props.checks 中声明规则；校验针对绑定路径上的值执行：",
        code: {
          title: "form.json",
          lang: "json",
          code: `{
  "type": "Input",
  "props": {
    "label": "邮箱",
    "value": { "$bindState": "/form/email" },
    "checks": [
      { "type": "required", "message": "请输入邮箱" },
      { "type": "email", "message": "邮箱格式不正确" }
    ],
    "validateOn": "blur"
  }
}`,
        },
      },
      {
        heading: "内置校验器",
        table: {
          columns: ["校验器", "说明 / 参数"],
          rows: [
            ["`required`", "值非空"],
            ["`email` / `url`", "邮箱（忽略首尾空白）/ URL 格式"],
            ["`minLength` / `maxLength`", "字符串长度：`{ min }` / `{ max }`"],
            ["`pattern`", "正则匹配：`{ pattern }`"],
            ["`min` / `max` / `numeric`", "数值边界（接受有限小数字符串）/ 必须是数字"],
            ["`matches` / `equalTo`", "与另一字段相等：`{ other: { $state: \"...\" } }`"],
            ["`lessThan` / `greaterThan`", "与另一字段比较：`{ other: { $state: \"...\" } }`"],
            ["`requiredIf`", "另一字段为真时必填：`{ field: { $state: \"...\" } }`"],
          ],
        },
      },
      {
        heading: "跨字段、自定义与表单级校验",
        code: {
          title: "validation.tsx",
          lang: "tsx",
          code: `// 自定义校验器：同步返回 boolean
const validationFunctions = {
  isValidPhone: (value) => /^\\+?[1-9]\\d{1,14}$/.test(String(value ?? "")),
};

<JSONUIProvider
  registry={registry}
  validationFunctions={validationFunctions}
>
  <Renderer spec={spec} registry={registry} />
</JSONUIProvider>

// 组件内：useBoundProp + useFieldValidation 获取 errors / validate / touch`,
        },
        bullets: [
          "**跨字段规则**：confirmPassword 使用 matches 对比 /form/password；endDate 使用 greaterThan 对比 startDate。",
          "**条件校验**：useFieldValidation 的 enabled 选项支持传入可见性条件，只在条件满足时执行。",
          "**时机**：validateOn 支持 change / blur / submit。",
          "**表单级**：内置 validateForm 动作运行全部 validateAll() 并把 `{ valid }` 写入指定路径；0.24 的 onSuccess 步骤数组可在校验后编排后续动作。",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "streaming",
    cat: "render",
    badge: "09",
    icon: "Waves",
    title: "SpecStream 流式协议",
    desc: "JSONL 包裹 RFC 6902 JSON Patch：模型还在输出时，界面已经逐块挂载。",
    sections: [
      {
        heading: "格式与路径",
        text: "每一行是一个 JSON Patch 操作（add / remove / replace / move / copy / test），路径是 RFC 6901 JSON Pointer。相同路径被后续行覆盖即可实现增量更新：",
        code: {
          title: "stream.jsonl",
          lang: "jsonl",
          code: `{"op":"add","path":"/root","value":"root"}
{"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"实时收入"},"children":["rev"]}}
{"op":"add","path":"/elements/rev","value":{"type":"Text","props":{"text":{"$state":"/metrics/revenue"}},"children":[]}}
{"op":"add","path":"/state/metrics","value":{"revenue":"¥ 48,200"}}`,
        },
      },
      {
        heading: "服务端流式接口",
        text: "使用 Vercel AI SDK 的 streamText，把 catalog.prompt() 作为 system 提示词，直接返回文本流：",
        code: {
          title: "app/api/generate/route.ts",
          lang: "ts",
          code: `import { streamText } from "ai";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const result = streamText({
    model: "anthropic/claude-haiku-4.5",
    system: catalog.prompt(),
    prompt,
  });
  return result.toTextStreamResponse();
}`,
        },
      },
      {
        heading: "底层编译器",
        text: "不依赖任何框架即可消费 SpecStream：createSpecStreamCompiler 逐块 push 并返回当前 Spec 与新增补丁；compileSpecStream 可一次性编译整段 JSONL：",
        code: {
          title: "compiler.ts",
          lang: "ts",
          code: `import { createSpecStreamCompiler, compileSpecStream } from "@json-render/core";

const compiler = createSpecStreamCompiler<Spec>();
const { result, newPatches } = compiler.push(chunk);
// result 是当前已拼装出的部分 Spec，可立即渲染

const finalSpec = compileSpecStream<Spec>(wholeJsonl);`,
        },
      },
      {
        heading: "React：useUIStream",
        text: "useUIStream 封装了请求、编译、错误与中止；再次调用 send 会自动中止上一条流，clear 重置状态：",
        code: {
          title: "GeneratedDashboard.tsx",
          lang: "tsx",
          code: `const { spec, isStreaming, error, send, clear } = useUIStream({
  api: "/api/generate",
  onComplete: (spec) => console.log("done", spec),
});

<button disabled={isStreaming} onClick={() => send("生成本月收入看板")}>
  生成
</button>
<Renderer spec={spec} registry={registry} loading={isStreaming} />`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "modes",
    cat: "render",
    badge: "10",
    icon: "Layers",
    title: "两种生成模式：Standalone 与 Inline",
    desc: "同一套 JSONL 补丁协议，两种模型输出约定：独立生成整页 UI，或在对话文本中内嵌界面。",
    sections: [
      {
        heading: "Standalone 独立模式",
        text: "默认模式。模型只输出 JSONL 补丁，不包含散文或 Markdown；适合仪表盘构建器、表单生成器、Playground。客户端使用 useUIStream：",
        code: {
          title: "standalone.ts",
          lang: "ts",
          code: `const system = catalog.prompt(); // 默认即 standalone
const result = streamText({ model, system, prompt });
// 客户端：useUIStream({ api: "/api/generate" })`,
        },
      },
      {
        heading: "Inline 对话内嵌模式",
        text: "模型先正常回复文本，需要 UI 时再输出 JSONL 补丁；纯文本问答不生成 UI。服务端用 pipeJsonRender 把补丁行分流为 data-spec 部分，客户端用 useJsonRenderMessage 从消息 parts 中还原 Spec：",
        code: {
          title: "inline.tsx",
          lang: "tsx",
          code: `// 服务端
const system = catalog.prompt({ mode: "inline" });
const stream = createUIMessageStream({
  execute: async ({ writer }) => {
    writer.merge(pipeJsonRender(result.toUIMessageStream()));
  },
});
return createUIMessageStreamResponse({ stream });

// 客户端
import { useJsonRenderMessage } from "@json-render/react";
const { spec } = useJsonRenderMessage(message.parts);
{spec && <Renderer spec={spec} registry={registry} />}`,
        },
        callout: {
          type: "tip",
          title: "保留文本与 UI 的原始顺序",
          message: "useJsonRenderMessage 可配合逐 part 遍历渲染，把文本、工具调用与内嵌 UI 按模型输出的原始顺序排列。",
        },
      },
      {
        heading: "对比",
        table: {
          columns: ["维度", "Standalone", "Inline"],
          rows: [
            ["模型输出", "仅 JSONL", "文本 + JSONL（可纯文本）"],
            ["系统提示词", "`catalog.prompt()`", '`catalog.prompt({ mode: "inline" })`'],
            ["流工具", "`useUIStream`", "`pipeJsonRender` + `useJsonRenderMessage`"],
            ["典型场景", "Playground、表单/看板生成器", "聊天机器人、Copilot、教学助手"],
          ],
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "renderers",
    cat: "render",
    badge: "11",
    icon: "MonitorSmartphone",
    title: "多端渲染矩阵与安全",
    desc: "同一份 Catalog 与 Spec，原生落地到 Web、移动端、全栈框架、文档、媒体、终端与消息平台。",
    sections: [
      {
        heading: "渲染目标总览",
        table: {
          columns: ["目标", "包", "输出"],
          rows: [
            ["React / Vue / Svelte / Solid", "`@json-render/{react,vue,svelte,solid}`", "框架原生组件树"],
            ["shadcn/ui / shadcn-svelte", "`@json-render/shadcn*`", "36 个预构建组件"],
            ["Next.js / TanStack Start", "`@json-render/{next,tanstack-start}`", "带路由、布局、SSR 与元数据的应用"],
            ["React Native", "`@json-render/react-native`", "iOS / Android 原生视图"],
            ["Chat SDK", "`@json-render/chat`", "Slack Block Kit / Teams Adaptive Cards 等"],
            ["React PDF / React Email", "`@json-render/react-pdf` / `react-email`", "PDF 文档 / HTML 与纯文本邮件"],
            ["Remotion / Image", "`@json-render/remotion` / `image`", "MP4 视频 / SVG 与 PNG（Satori）"],
            ["React Three Fiber", "`@json-render/react-three-fiber`", "3D 场景与 Gaussian Splatting"],
            ["Ink / TUI", "`@json-render/ink` / `tui`", "终端 UI / 可编译的原生终端应用"],
            ["SwiftUI", "SwiftPM `JSONRender`", "原生 macOS / iOS 视图"],
          ],
        },
      },
      {
        heading: "自定义渲染器",
        text: "不被内置目标限制：先用 defineSchema 定义自己的 Spec 结构，实现对应的求值与挂载逻辑，就能接入任何介质。0.24 的 evaluateStaticSpec 把「求值」与「挂载」拆开，自定义渲染器可以直接复用静态求值器。",
      },
      {
        heading: "安全：把 Spec 当作不可信输入",
        text: "Spec 通常来自模型或用户分享。URL 属性（href、src、图片、3D 资源、字体）是最直接的攻击面，内置组件会通过 sanitizeUrl 校验；自定义组件必须做同样处理：",
        code: {
          title: "safe-link.tsx",
          lang: "tsx",
          code: `import { sanitizeUrl } from "@json-render/core";

function Link({ props }: { props: { href?: string; text: string } }) {
  const href = sanitizeUrl(props.href);
  return (
    <a
      href={href ?? "#"}
      onClick={href ? undefined : (e) => e.preventDefault()}
    >
      {props.text}
    </a>
  );
}
// 默认只允许 http/https/mailto/tel 与相对地址；
// 需要时显式放行：sanitizeUrl(url, { additionalSchemes: ["sms"] })`,
        },
        callout: {
          type: "note",
          title: "版本提示",
          message: "sanitizeUrl 已出现在 GitHub 源码与官方文档中，但 npm 上的 @json-render/core@0.24.0 尚未导出该函数。若当前使用 0.24.0，请先实现等价的 scheme 白名单校验，或等下一次发布后再直接导入。",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "server",
    cat: "render",
    badge: "12",
    icon: "Server",
    title: "服务端与 RSC 渲染（0.24）",
    desc: "新增 evaluateStaticSpec 与各框架 /server 入口：无需客户端运行时即可把 Spec 求值为静态树，用于 RSC、SSR、邮件与预算渲染。",
    sections: [
      {
        heading: "evaluateStaticSpec",
        text: "在 @json-render/core 中，一次遍历解析 visible、动态 props、repeat、slots 与目录校验，产出 StaticEvalResult（status、树、nodeCount、warnings / issue）。支持 state、functions、directives、catalog、hasComponent、clientFeatures、maxDepth、maxNodes：",
        code: {
          title: "evaluate.ts",
          lang: "ts",
          code: `import { evaluateStaticSpec, StaticEvalError } from "@json-render/core";

const result = evaluateStaticSpec(spec, {
  state: { user: { name: "Ada" } },
  catalog,                // 校验解析后的 props 与 slot 名
  maxNodes: 5_000,
});

if (result.status === "fatal") throw new StaticEvalError(result.issue);
console.log(result.nodeCount, result.warnings);`,
        },
      },
      {
        heading: "React Server Components：@json-render/react/server",
        text: "该入口不把客户端渲染器、Hooks、Contexts 或 Zod 打进浏览器包。renderSpec 先求值再物化；ServerRenderer 是它的 JSX 包装；materializeSpec 可复用已有求值结果：",
        code: {
          title: "page.tsx",
          lang: "tsx",
          code: `import { renderSpec, type ServerComponents } from "@json-render/react/server";
import { catalog } from "./catalog";

const components = {
  Card: ({ props, children }) => (
    <section>
      <h2>{props.title}</h2>
      {children}
    </section>
  ),
  BillingToggle, // 可以是 "use client" 岛
} satisfies ServerComponents<typeof catalog>;

export default function Page({ spec }) {
  return renderSpec(spec, { components, catalog, onError: () => null });
}`,
        },
        callout: {
          type: "warning",
          title: "客户端专属字段的处理",
          message: 'on、watch、$bindState、$bindItem 默认以 client_feature 错误失败。要渲染纯静态降级，可传 clientFeatures: "strip"（记录警告并输出静态内容）。',
        },
      },
      {
        heading: "全栈框架与各语言入口",
        bullets: [
          "**React / Vue / Svelte / Solid**：各自提供 `/server` 入口，共享 evaluateStaticSpec。",
          "**Next.js / TanStack Start**：服务端入口新增 renderPage，按路由 Spec 渲染整页。",
          "**Swift**：JSONRenderCore 与 React 渲染树通过一致性用例对拍，验证行为对齐。",
          "**RSC 注意**：server 组件不接收 emit / on；返回给客户端岛的值需可被 Flight 序列化。",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "tui",
    cat: "render",
    badge: "13",
    icon: "Terminal",
    title: "TUI：原生终端渲染器（0.24）",
    desc: "基于 Vercel Labs tui 的即时模式终端界面：16 个标准组件、会话状态机、原生编译与 MCP Agent 控制。",
    sections: [
      {
        heading: "安装与快速开始",
        text: "要求 Node.js 24+、tui >=0.5.0 <0.6.0 与 zod ^4。内置动作声明在 schema.builtInActions 上，因此 actions 默认可传空对象：",
        code: {
          title: "app.ts",
          lang: "ts",
          code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/tui/schema";
import { standardComponentDefinitions } from "@json-render/tui/catalog";
import { runTui } from "@json-render/tui";

const catalog = defineCatalog(schema, {
  components: standardComponentDefinitions,
  actions: {},
});

const app = runTui({ spec });
const outcome = await app.done(); // { exitCode, result, state }`,
        },
      },
      {
        heading: "16 个标准组件",
        text: "覆盖布局、输入、对话框、差异视图、仪表与画布：",
        table: {
          columns: ["类别", "组件"],
          rows: [
            ["布局", "`Stack`、`Tabs`、`ScrollArea`、`Dialog`"],
            ["文本", "`Text`、`Markdown`"],
            ["输入", "`Input`、`Textarea`、`CheckboxGroup`、`Listbox`、`Button`"],
            ["数据展示", "`Table`、`Meter`、`Sparkline`、`Chart`"],
            ["图形", "`Canvas`（blocks / braille 模式）"],
          ],
        },
      },
      {
        heading: "动作与确认",
        text: "内置动作：setState、pushState、removeState、exit。动作可带 confirm 定义，Session 会进入等待确认状态并绘制确认/取消按钮：",
        code: {
          title: "confirm.json",
          lang: "json",
          code: `{
  "action": "exit",
  "params": { "code": 0 },
  "confirm": {
    "title": "关闭应用",
    "message": "当前会话将结束。",
    "confirmLabel": "关闭",
    "cancelLabel": "留下",
    "variant": "danger"
  }
}`,
        },
      },
      {
        heading: "会话状态机与 Agent",
        text: "createSession 返回显式状态机（idle → streaming → ready / error → closed），reduceStatus 为纯转移函数；正在运行的 TUI 可通过 tui/agent 暴露给 MCP 客户端进行远程控制。\n\n**Ink vs TUI**：Ink 用 React 组件渲染终端，适合已有 React 团队；TUI 直接绘制终端、可编译为原生二进制并自带 Agent 通道。",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "chat",
    cat: "render",
    badge: "14",
    icon: "MessageSquare",
    title: "Chat SDK 消息卡片与 Adaptive Cards",
    desc: "0.22 新增 @json-render/chat：同一个目录把 Spec 原生投递为 Slack Block Kit、Teams Adaptive Cards 及其他 Chat SDK 平台卡片。",
    sections: [
      {
        heading: "目录与组件",
        text: "从 @json-render/chat 导入 schema 与 standardComponentDefinitions。根元素必须是 Card；内层 Card 渲染为带标题的 section：",
        code: {
          title: "chat-catalog.ts",
          lang: "ts",
          code: `import { defineCatalog } from "@json-render/core";
import { schema, standardComponentDefinitions } from "@json-render/chat";

const catalog = defineCatalog(schema, {
  components: standardComponentDefinitions,
});`,
        },
        bullets: [
          "**整卡组件**：Card、Section、Text（Markdown）、Fields / Field、Table、Chart（饼/柱/折线/面积）、Divider、Image。",
          "**交互组件**：Actions、Button、LinkButton、Select、RadioSelect。",
          "**弹窗表单**：modalSchema + modalComponentDefinitions，根为 Modal，字段包括 TextInput、DateInput、NumberInput、Select、RadioSelect。",
        ],
      },
      {
        heading: "流式发送卡片",
        text: "streamCard 在根元素出现时先发送消息，随元素到达持续 edit，最后用校验后的完整卡片收尾：",
        code: {
          title: "bot.ts",
          lang: "ts",
          code: `import { streamCard } from "@json-render/chat";
import { streamText } from "ai";

chat.onNewMention(async (thread, message) => {
  const result = streamText({
    model: "anthropic/claude-haiku-4.5",
    system: catalog.prompt(),
    prompt: message.text,
  });
  await streamCard(thread, result.textStream);
});`,
        },
      },
      {
        heading: "校验、审批与安全",
        bullets: [
          "`toCard(spec)` 按各组件 schema 与平台限制校验；`cardToSpec` 反向转换；`toModal` 处理弹窗 Spec。",
          "内置 **审批卡片** 与 **MCP elicitation** 支持（表单与 URL 征求，经由 @json-render/mcp/elicitation）。",
          "`visibleTo` 只在部分平台隐藏控件，**不是权限控制**；权限必须在服务端检查。",
        ],
        callout: {
          type: "warning",
          title: "不要信任 Spec 中的 callbackUrl",
          message: "Chat SDK 在交互回传前会向 callbackUrl 发起请求，模型生成的 URL 会带来 SSRF 与数据外泄风险。请在应用层校验后，把可信 webhook 地址附加到 CardElement / ModalElement。",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "mcp",
    cat: "integrate",
    badge: "15",
    icon: "Plug",
    title: "MCP Apps 集成",
    desc: "把 json-render 目录作为 MCP 工具暴露，让 Claude、ChatGPT、Cursor、VS Code 在沙箱 iframe 中渲染可交互 UI。",
    sections: [
      {
        heading: "服务端：createMcpApp",
        text: "一行配置即可创建完整 MCP 服务器，返回 Promise<McpServer>。提供 catalog + html（单 UI 工具），或用 mode 声明 image / 多工具模式：",
        code: {
          title: "server.ts",
          lang: "ts",
          code: `import { createMcpApp } from "@json-render/mcp";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import fs from "node:fs";

serveStdio(() =>
  createMcpApp({
    name: "My Dashboard",
    version: "1.0.0",
    catalog,
    html: fs.readFileSync("dist/index.html", "utf-8"),
  }),
);`,
        },
      },
      {
        heading: "客户端：useJsonRenderApp",
        text: "iframe 内的 React 应用通过 useJsonRenderApp 读取宿主传入的 Spec，并通过 callServerTool 调用服务端工具、把结果回写为新的 Spec：",
        code: {
          title: "app.tsx",
          lang: "tsx",
          code: `import { useJsonRenderApp } from "@json-render/mcp/app";

const { spec, callServerTool } = useJsonRenderApp({ registry });`,
        },
      },
      {
        heading: "0.24 新增子路径",
        table: {
          columns: ["子路径", "能力"],
          rows: [
            ["`@json-render/mcp/tasks`", "长任务工具：协作式取消、TTL 过期、input_required 暂停"],
            ["`@json-render/mcp/elicitation`", "表单与 URL 征求、客户端能力检查、签名的 MRTR 请求状态令牌"],
            ["`@json-render/mcp/events`", "SEP-3415 events/list、events/poll、events/stream，并桥接 2026-07-28 server/discover 与 subscriptions/listen"],
            ["`@json-render/mcp/webmcp`", "把带 Zod 校验与 AbortSignal 清理的客户端工具注册到 document.modelContext"],
          ],
        },
        callout: {
          type: "tip",
          title: "图像工具",
          message: "createMcpApp 也支持 image 模式与 registerJsonRenderImageTool，用 @json-render/image + @resvg/resvg-js 返回 SVG / PNG。",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "integrations",
    cat: "integrate",
    badge: "16",
    icon: "Workflow",
    title: "AI SDK 与协议生态",
    desc: "除 Vercel AI SDK 外，核心引擎的 schema 无关性让它原生适配 A2UI、AG-UI、Adaptive Cards、OpenAPI 与 YAML。",
    sections: [
      {
        heading: "AI SDK 关键配置",
        bullets: [
          "**提示词**：catalog.prompt({ mode, customRules, directives })；customRules 可注入业务约束，例如「表单用 Card 作为根元素」。",
          "**Standalone**：streamText(...).toTextStreamResponse() + useUIStream。",
          "**Inline**：createUIMessageStream + pipeJsonRender(result.toUIMessageStream()) + useJsonRenderMessage。",
          "**编辑模式**：buildEditUserPrompt / buildEditInstructions 支持对已有 Spec 做局部修改。",
        ],
      },
      {
        heading: "协议与格式适配",
        table: {
          columns: ["协议 / 格式", "思路"],
          rows: [
            ["A2UI", "邻接表 surfaceUpdate 结构可直接用自定义 Schema 与 Renderer 承接，无需转换层"],
            ["AG-UI", "把 CUSTOM 事件或工具调用参数解析为 json-render Spec；托管状态走 STATE_SNAPSHOT / STATE_DELTA"],
            ["Adaptive Cards", "定义与 Adaptive Cards JSON 同构的 Catalog，原生渲染 body / actions 元素"],
            ["OpenAPI", "从 OpenAPI 请求体与响应 schema 生成表单与结果展示 Spec"],
            ["YAML", "`@json-render/yaml` 提供 yamlPrompt、createYamlTransform、pipeYamlRender 与流式解析器"],
          ],
        },
      },
      {
        heading: "Skills：让编程 Agent 直接上手",
        text: "官方为每个包提供 Agent Skill，安装后 Cursor、Claude Code、Codex 等可自动生成符合规范的代码。0.24 新增 tui skill 并重写文档与贡献指南：",
        code: {
          title: "skills.sh",
          lang: "bash",
          code: `npx skills add vercel-labs/json-render --skill core
npx skills add vercel-labs/json-render --skill react
npx skills add vercel-labs/json-render --skill tui
npx skills add vercel-labs/json-render --skill chat
npx skills add vercel-labs/json-render --skill mcp
npx skills add vercel-labs/json-render --skill tanstack-start`,
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "tools",
    cat: "tools",
    badge: "17",
    icon: "Wand2",
    title: "Devtools、Codegen 与实验特性",
    desc: "调试面板检查 Spec、状态、动作与流；代码导出把满意的界面固化为静态组件；Jev 用决策模型实验性组合 Spec。",
    sections: [
      {
        heading: "Devtools",
        text: "安装 @json-render/devtools 及对应框架适配器（react / vue / svelte / solid），即可获得可拾取 DOM、检查 Spec 树、实时编辑状态、审查动作与流时间线的面板：",
        code: {
          title: "devtools.tsx",
          lang: "tsx",
          code: `import { JsonRenderDevtools } from "@json-render/devtools-react";

<JSONUIProvider registry={registry} initialState={state}>
  <Renderer spec={spec} registry={registry} />
  <JsonRenderDevtools />
</JSONUIProvider>`,
        },
        bullets: [
          "面板：Spec 树、State、Actions、Streams、Catalog、DOM Picker。",
          "生产安全：默认在生产环境关闭，需显式启用。",
          "支持命令式控制与服务端流 tap（subscribeDevtoolsActive / markDevtoolsActive）。",
        ],
      },
      {
        heading: "代码反向导出：@json-render/codegen",
        text: "codegen 提供构建自定义导出器的工具：traverseSpec 遍历 Spec 树、collectUsedComponents 收集使用到的组件、serializeProps 把 props 序列化为合法 JSX（0.23 修复引号、反斜杠与换行转义）。配合项目自己的组件模板即可导出无运行时依赖的 React 组件。",
        code: {
          title: "export.ts",
          lang: "ts",
          code: `import { traverseSpec, collectUsedComponents, serializeProps } from "@json-render/codegen";

for (const { key, element } of traverseSpec(spec)) {
  const used = collectUsedComponents(spec);
  const props = serializeProps(element.props);
}`,
        },
      },
      {
        heading: "Jev（实验性）",
        text: "用决策模型在目录约束内组合 UI：在服务端定义候选组件（catalog + candidates），由评估器逐轮选择并修改受应用约束的候选元素，产出可迭代、可校验的 v1 Spec；适合偏好捕获与多轮布局决策实验。",
        callout: {
          type: "note",
          title: "实验性 API",
          message: "正向 composeSpec 与实验性 Jev 能力可能随版本调整，生产使用前请阅读 docs/jev 与 API 参考中的 v1 限制。",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "api",
    cat: "tools",
    badge: "18",
    icon: "BookOpen",
    title: "API 速查",
    desc: "@json-render/core 与 @json-render/react 的核心导出与签名，覆盖 0.24 新增接口。",
    sections: [
      {
        heading: "@json-render/core 核心导出",
        table: {
          columns: ["导出", "签名 / 用途"],
          rows: [
            ["`defineCatalog`", "`(schema, { components, actions, functions })` 定义目录"],
            ["`catalog.prompt`", "`(options?) => string` 编译系统提示词（mode / customRules / directives）"],
            ["`catalog.jsonSchema`", "`(options?) => object` 导出 JSON Schema（strict 适配结构化输出）"],
            ["`catalog.validate`", "`(spec) => { success, data?, error? }` 按目录校验"],
            ["`validateSpec`", "`(spec, { checkOrphans? }) => { valid, issues }` 结构校验"],
            ["`autoFixSpec`", "`(spec) => { spec, fixes }` 修复放错位置的 visible / on / repeat"],
            ["`evaluateStaticSpec`", "`(spec, options?) => StaticEvalResult` 服务端静态求值（0.24）"],
            ["`compileSpecStream`", "`(jsonl) => Spec` 一次性编译"],
            ["`createSpecStreamCompiler`", "`() => { push, getResult, getPatches, reset }` 流式编译器"],
            ["`createJsonRenderTransform` / `pipeJsonRender`", "AI SDK 流转换：分离文本与 data-spec 部分"],
            ["`sanitizeUrl`", "`(url, options?) => string | null` URL 安全校验"],
            ["`defineDirective` / `resolvePropValue`", "自定义指令与属性解析"],
          ],
        },
      },
      {
        heading: "@json-render/react 核心导出",
        table: {
          columns: ["导出", "用途"],
          rows: [
            ["`<JSONUIProvider />`", "组合 State / Action / Visibility / Validation 上下文，支持 store、functions、directives、handlers"],
            ["`<Renderer />`", "`spec, registry, loading?, fallback?` 渲染核心"],
            ["`defineRegistry`", "`(catalog, { components, actions }) => { registry, handlers, executeAction }`"],
            ["`<StateProvider />` / `createStateStore`", "内置或受控外部状态（Redux / Zustand / Jotai / XState 适配）"],
            ["`useUIStream`", "流式生成 Hook：spec / isStreaming / error / send / clear"],
            ["`useJsonRenderMessage` / `useChatUI`", "从 Chat 消息 parts 提取 Spec / 构建聊天 UI"],
            ["`useStateStore` / `useStateValue`", "读取与订阅状态"],
            ["`useBoundProp` / `useFieldValidation`", "双向绑定与字段校验 Hooks"],
            ["`useActions` / `useAction` / `useIsVisible`", "动作执行与可见性求值"],
            ["`@json-render/react/server`", "`renderSpec`、`ServerRenderer`、`materializeSpec`（0.24 RSC）"],
          ],
        },
      },
    ],
  },
];

/** 文档全文搜索（标题、描述、小节全文） */
export function searchTopics(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return docTopics;
  return docTopics.filter((t) => {
    const haystack = [
      t.title,
      t.desc,
      ...t.sections.flatMap((s) => [
        s.heading,
        s.text ?? "",
        ...(s.bullets ?? []),
        s.callout?.message ?? "",
        ...(s.table?.rows.flat() ?? []),
      ]),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

/** 估算阅读时长（字 / 分钟） */
export function readingMinutes(topic: DocTopic) {
  const chars = [
    topic.title,
    topic.desc,
    ...topic.sections.map(
      (s) => `${s.heading} ${s.text ?? ""} ${(s.bullets ?? []).join(" ")}`,
    ),
  ].join("").length;
  return Math.max(1, Math.round(chars / 320));
}
