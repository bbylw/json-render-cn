import { Component, useState, type ReactNode } from "react";
import type { Spec } from "@json-render/core";
import { JSONUIProvider, Renderer } from "@json-render/react";
import { RotateCcw } from "lucide-react";
import { cn, CodeBlock, SectionHeader, Tag } from "./primitives";
import { useSiteRegistry } from "./site-context";

/* ------------------------------------------------------------------ */
/* 微型预览挂载器                                                        */
/* ------------------------------------------------------------------ */

class MiniBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null as string | null };
  static getDerivedStateFromError(error: Error) {
    return { error: error.message };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="rounded-lg border border-destructive/30 bg-destructive/8 p-3 font-mono text-[11px] text-rose-300">
          渲染失败：{this.state.error}
        </div>
      );
    }
    return this.props.children;
  }
}

function MiniRenderer({
  spec,
  functions,
  runKey,
}: {
  spec: Spec;
  functions?: Record<string, (args: Record<string, unknown>) => unknown>;
  runKey: string;
}) {
  const registry = useSiteRegistry();
  return (
    <MiniBoundary key={runKey}>
      <JSONUIProvider
        key={runKey}
        registry={registry}
        initialState={spec.state ?? {}}
        functions={functions}
      >
        <Renderer spec={spec} registry={registry} />
      </JSONUIProvider>
    </MiniBoundary>
  );
}

/* ------------------------------------------------------------------ */
/* 六个表达式演示 Spec                                                   */
/* ------------------------------------------------------------------ */

const demoState: Spec = {
  root: "card",
  state: { user: { name: "林工程师", role: "平台架构师" } },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "状态读取",
        description: "路径 /user/* 直接映射状态模型；状态更新即触发重渲染",
      },
      children: ["s1", "s2"],
    },
    s1: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["s1a", "s1b"],
    },
    s1a: { type: "Text", props: { text: "姓名", variant: "caption" } },
    s1b: { type: "Text", props: { text: { $state: "/user/name" }, variant: "lead" } },
    s2: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["s2a", "s2b"],
    },
    s2a: { type: "Text", props: { text: "角色", variant: "caption" } },
    s2b: { type: "Text", props: { text: { $state: "/user/role" }, variant: "lead" } },
  },
};

const demoBindState: Spec = {
  root: "card",
  state: { profile: { name: "林工程师" } },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "双向绑定 $bindState",
        description: "输入框读取 /profile/name，并将每次输入写回状态",
      },
      children: ["input", "echo"],
    },
    input: {
      type: "Input",
      props: {
        label: "显示名称",
        name: "name",
        type: "text",
        value: { $bindState: "/profile/name" },
        placeholder: "输入新的显示名称",
      },
    },
    echo: {
      type: "Text",
      props: { text: { $state: "/profile/name" }, variant: "muted" },
    },
  },
};

const demoTemplate: Spec = {
  root: "card",
  state: { profile: { name: "林工程师" } },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "模板插值 $template",
        description: "把任意状态值嵌入字符串，缺失路径解析为空串",
      },
      children: ["input", "greeting"],
    },
    input: {
      type: "Input",
      props: {
        label: "你的名字",
        name: "name",
        type: "text",
        value: { $bindState: "/profile/name" },
      },
    },
    greeting: {
      type: "Text",
      props: {
        text: { $template: "你好，${/profile/name}！欢迎回到生成式工作台。" },
        variant: "lead",
      },
    },
  },
};

const demoCond: Spec = {
  root: "card",
  state: { user: { vip: true } },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "条件取值 $cond",
        description: "同一个属性随条件真假切换，无需编写分支逻辑",
      },
      children: ["sw", "tier", "hint"],
    },
    sw: {
      type: "Switch",
      props: {
        label: "VIP 会员",
        name: "vip",
        checked: { $bindState: "/user/vip" },
      },
    },
    tier: {
      type: "Text",
      props: {
        text: {
          $cond: { $state: "/user/vip" },
          $then: "尊贵会员 · 专属通道已开启",
          $else: "标准用户 · 升级解锁全部组件",
        },
        variant: "lead",
      },
    },
    hint: {
      type: "Text",
      props: { text: "切换开关，观察 $cond 的实时求值结果。", variant: "muted" },
    },
  },
};

const demoComputed: Spec = {
  root: "card",
  state: { cart: { amount: 1280 } },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "计算函数 $computed",
        description: "调用目录声明的函数，参数可以嵌套任意表达式",
      },
      children: ["amount", "total", "hint"],
    },
    amount: {
      type: "Input",
      props: {
        label: "订单金额",
        name: "amount",
        type: "number",
        value: { $bindState: "/cart/amount" },
      },
    },
    total: {
      type: "Text",
      props: {
        text: {
          $computed: "formatCny",
          args: { value: { $state: "/cart/amount" } },
        },
        variant: "lead",
      },
    },
    hint: {
      type: "Text",
      props: {
        text: "formatCny 通过 JSONUIProvider 的 functions 注入。",
        variant: "muted",
      },
    },
  },
};

const computedFunctions = {
  formatCny: (args: Record<string, unknown>) => {
    const n = Number(args.value ?? 0);
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      maximumFractionDigits: 2,
    }).format(Number.isFinite(n) ? n : 0);
  },
};

const demoRepeat: Spec = {
  root: "card",
  state: {
    todos: [
      { id: "1", title: "接入 SpecStream", done: true },
      { id: "2", title: "配置 Catalog 护栏", done: false },
      { id: "3", title: "发布到 GitHub Pages", done: false },
    ],
  },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "循环作用域 $item / $bindItem",
        description: "repeat 内的表单控件直接读写当前列表项字段",
      },
      children: ["list"],
    },
    list: {
      type: "Stack",
      props: { direction: "vertical", gap: "sm" },
      repeat: { statePath: "/todos", key: "id" },
      children: ["row"],
    },
    row: {
      type: "Checkbox",
      props: {
        label: { $item: "title" },
        name: "done",
        checked: { $bindItem: "done" },
      },
    },
  },
};

const SNIPPET_META: Record<string, { lang: "ts" | "json"; file: string }> = {
  computed: { lang: "ts", file: "functions.ts" },
  repeat: { lang: "json", file: "repeat.json" },
};

const EXPRESSIONS = [
  {
    id: "state",
    expr: "$state",
    title: "单向读取状态",
    desc: "从状态模型按 RFC 6901 JSON Pointer 读取任意路径。",
    snippet: [
      "{",
      '  "type": "Text",',
      '  "props": { "text": { "$state": "/user/name" } }',
      "}",
    ].join("\n"),
  },
  {
    id: "bindState",
    expr: "$bindState",
    title: "表单双向绑定",
    desc: "控件读取绑定路径，并把用户输入自动写回状态模型。",
    snippet: [
      "{",
      '  "type": "Input",',
      '  "props": {',
      '    "label": "显示名称",',
      '    "value": { "$bindState": "/profile/name" }',
      "  }",
      "}",
    ].join("\n"),
  },
  {
    id: "template",
    expr: "$template",
    title: "字符串模板插值",
    desc: "在文案里嵌入 ${/path}，实时拼接多个状态值。",
    snippet: [
      "{",
      '  "type": "Text",',
      '  "props": {',
      '    "text": { "$template": "你好，${/profile/name}！" }',
      "  }",
      "}",
    ].join("\n"),
  },
  {
    id: "cond",
    expr: "$cond",
    title: "条件取值",
    desc: "根据可见性条件在三元分支之间切换任意属性值。",
    snippet: [
      "{",
      '  "text": {',
      '    "$cond": { "$state": "/user/vip" },',
      '    "$then": "尊贵会员 · 专属通道已开启",',
      '    "$else": "标准用户 · 升级解锁全部组件"',
      "  }",
      "}",
    ].join("\n"),
  },
  {
    id: "computed",
    expr: "$computed",
    title: "注册计算函数",
    desc: "调用 JSONUIProvider 注入的函数，参数可嵌套其他表达式。",
    snippet: [
      "const functions = {",
      "  formatCny: (args) =>",
      "    new Intl.NumberFormat(\"zh-CN\", {",
      "      style: \"currency\",",
      "      currency: \"CNY\",",
      "    }).format(Number(args.value ?? 0)),",
      "};",
    ].join("\n"),
  },
  {
    id: "repeat",
    expr: "$item / $bindItem",
    title: "循环作用域",
    desc: "repeat 内读取当前项字段，并双向绑定列表项状态。",
    snippet: [
      "{",
      '  "repeat": { "statePath": "/todos", "key": "id" },',
      '  "children": ["row"]',
      "}",
      '// row 内部：$item 读取字段，$bindItem 双向绑定',
      '{ "label": { "$item": "title" }, "checked": { "$bindItem": "done" } }',
    ].join("\n"),
  },
];

function demoFor(active: number, runKey: string): ReactNode {
  if (active === 0) return <MiniRenderer runKey={runKey} spec={demoState} />;
  if (active === 1) return <MiniRenderer runKey={runKey} spec={demoBindState} />;
  if (active === 2) return <MiniRenderer runKey={runKey} spec={demoTemplate} />;
  if (active === 3) return <MiniRenderer runKey={runKey} spec={demoCond} />;
  if (active === 4) {
    return (
      <MiniRenderer
        runKey={runKey}
        spec={demoComputed}
        functions={computedFunctions}
      />
    );
  }
  return <MiniRenderer runKey={runKey} spec={demoRepeat} />;
}

export function ExpressionLab() {
  const [active, setActive] = useState(0);
  const [runId, setRunId] = useState(0);
  const item = EXPRESSIONS[active];

  return (
    <section
      id="expressions"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Expressions · Live Sandbox"
          title="数据绑定，动手才算数"
          lead="表达式全部在浏览器里真实求值：输入、切换开关或勾选待办，状态模型会立刻写回并驱动重渲染。"
          aside={
            <>
              <Tag tone="lime">真实交互</Tag>
              <Tag>8 表达式 · 6 组演示</Tag>
            </>
          }
        />

        <div className="grid gap-3 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="jr-panel flex flex-col rounded-2xl p-2.5">
            <div className="mb-1.5 flex items-center justify-between px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5b6874]">
              <span>表达式</span>
              <span>06 组</span>
            </div>
            <div className="space-y-1">
              {EXPRESSIONS.map((ex, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                      isActive
                        ? "border-lime/30 bg-lime-soft"
                        : "border-transparent hover:border-border hover:bg-surface-2/70",
                    )}
                  >
                    {isActive && (
                      <span className="absolute inset-y-2.5 left-0 w-[2px] rounded-full bg-lime" />
                    )}
                    <span
                      className={cn(
                        "mt-0.5 w-[118px] shrink-0 whitespace-nowrap font-mono text-[11px] font-medium transition-colors",
                        isActive ? "text-lime" : "text-[#9dbb4f] group-hover:text-lime",
                      )}
                    >
                      {ex.expr}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[13px] font-semibold tracking-tight",
                          isActive ? "text-foreground" : "text-[#c4ced5]",
                        )}
                      >
                        {ex.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-[#7e8b96]">
                        {ex.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-auto flex items-center gap-2 px-2.5 pb-1 pt-3 font-mono text-[10px] text-[#5b6874]">
              <span className="size-1.5 rounded-full bg-lime jr-pulse" />
              JSONUIProvider · Renderer 实时驱动
            </div>
          </div>

          <div className="jr-panel flex min-w-0 flex-col overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-[#0a0e12] px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2 rounded-full bg-[#ff5f56]/70" />
                  <span className="size-2 rounded-full bg-[#ffbd2e]/70" />
                  <span className="size-2 rounded-full bg-[#27c93f]/70" />
                </span>
                <span className="truncate font-mono text-[10.5px] text-muted-foreground">
                  live.sandbox
                </span>
                <span className="rounded border border-lime/25 bg-lime-soft px-1.5 py-0.5 font-mono text-[10.5px] text-lime">
                  {item.expr}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRunId((r) => r + 1)}
                className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-border bg-surface-2 px-2 font-mono text-[10px] text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
              >
                <RotateCcw className="size-3" />
                重置状态
              </button>
            </div>

            <div className="relative min-h-[300px] flex-1 bg-[#090d11] p-5 sm:p-6">
              <div className="pointer-events-none absolute inset-0 jr-dot-bg opacity-25" />
              <div className="relative">{demoFor(active, `${item.id}-${runId}`)}</div>
            </div>

            <div className="border-t border-border/70 bg-[#080b0e] p-3.5 sm:p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5b6874]">
                <span>{item.title}</span>
                <span>expression</span>
              </div>
              <CodeBlock
                code={item.snippet}
                lang={SNIPPET_META[item.id]?.lang ?? "json"}
                title={SNIPPET_META[item.id]?.file ?? `${item.id}.json`}
                showDots={false}
                bodyClassName="max-h-[188px] overflow-y-auto"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-[#5d6a76]">
          <span>以上演示均使用本站同一份 Registry 渲染</span>
          <span>docs/data-binding · computed-values</span>
        </div>
      </div>
    </section>
  );
}
