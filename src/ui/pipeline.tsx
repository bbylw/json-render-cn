import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { cn, CodeBlock, Icon, SectionHeader, Tag } from "./primitives";

type Step = {
  icon: string;
  tag: string;
  title: string;
  desc: string;
  title2: string;
  lang: "ts" | "tsx" | "jsonl";
  code: string;
  chips: string[];
};

const STEPS: Step[] = [
  {
    icon: "Shield",
    tag: "GUARDRAILS",
    title: "定义 Catalog 护栏",
    desc: "用 Zod 声明组件、动作与函数。AI 的创作空间由你亲手划定。",
    title2: "lib/catalog.ts",
    lang: "ts",
    code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    ...shadcnComponentDefinitions,
    Metric: {
      props: z.object({ label: z.string(), value: z.string() }),
      description: "指标卡片",
    },
  },
  actions: {
    refresh: { params: z.object({ scope: z.string() }) },
  },
});`,
    chips: ["Zod 类型校验", "36 个 shadcn 预置", "actions · functions · slots"],
  },
  {
    icon: "Sparkles",
    tag: "COMPILE",
    title: "自动编译系统提示词",
    desc: "组件签名、动作参数、Spec 格式与表达式规则全部自动写入 Prompt。",
    title2: "generate.ts",
    lang: "ts",
    code: `const system = catalog.prompt({
  mode: "standalone",          // 或 "inline" 对话内嵌
  customRules: [
    "表单场景优先使用 Card 作为根元素",
    "需要二次确认时使用动作 confirm 配置",
  ],
});

// 结构化输出 API 可直接消费
const jsonSchema = catalog.jsonSchema({ strict: true });`,
    chips: ["System Prompt", "JSON Schema strict", "可注入自定义指令"],
  },
  {
    icon: "Activity",
    tag: "SPECSTREAM",
    title: "模型流式输出补丁",
    desc: "每行一个 RFC 6902 Patch。元素一到就能挂载，无需等完整 JSON 返回。",
    title2: "response.jsonl",
    lang: "jsonl",
    code: `{"op":"add","path":"/state","value":{"m":{"revenue":"128,430"}}}
{"op":"add","path":"/root","value":"root"}
{"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"实时收入"},"children":["rev"]}}
{"op":"add","path":"/elements/rev","value":{"type":"Text","props":{"text":{"$template":"¥ \${/m/revenue}"}}}}`,
    chips: ["RFC 6902 JSON Patch", "边到边渲染", "Standalone / Inline"],
  },
  {
    icon: "Monitor",
    tag: "RENDER",
    title: "原生安全渲染",
    desc: "Renderer 只实例化你注册过的组件；0.24 起还可先在服务端求值为静态树。",
    title2: "dashboard.tsx",
    lang: "tsx",
    code: `import { JSONUIProvider, Renderer } from "@json-render/react";
import { registry } from "@/lib/registry";

export function Dashboard({ spec }: { spec: Spec }) {
  return (
    <JSONUIProvider registry={registry} initialState={spec.state}>
      <Renderer spec={spec} registry={registry} loading={isStreaming} />
    </JSONUIProvider>
  );
}

// 0.24 · RSC / Node SSR：不把渲染器打进浏览器包
// import { renderSpec } from "@json-render/react/server";`,
    chips: ["18 个渲染目标", "RSC / SSR", "/server 入口 · 0.24"],
  },
];

export function PipelineSection() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section
      id="pipeline"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="04"
          label="Architecture · The Loop"
          title="从一句话，到可交互界面"
          lead="四步闭环贯穿所有渲染目标：目录是契约，Prompt 是编译产物，SpecStream 是传输协议，原生组件是最后的安全边界。"
          aside={
            <>
              <Tag tone="lime">0 代码注入</Tag>
              <Tag>核心流程</Tag>
            </>
          }
        />

        <div className="jr-panel grid overflow-hidden rounded-2xl lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* 左侧步骤 */}
          <div className="relative border-b border-border/70 bg-[#080c10] p-3 lg:border-b-0 lg:border-r">
            <div className="mb-3 flex items-center justify-between px-2 pt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5b6874]">
              <span>流程步骤</span>
              <span>
                0{active + 1} / 0{STEPS.length}
              </span>
            </div>
            <div className="space-y-1.5">
              {STEPS.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.tag}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left transition-all",
                      isActive
                        ? "border-lime/30 bg-lime-soft"
                        : "border-transparent hover:border-border hover:bg-surface-2/70",
                    )}
                  >
                    {isActive && (
                      <span className="absolute inset-y-3 left-0 w-[2px] rounded-full bg-lime" />
                    )}
                    <span
                      className={cn(
                        "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isActive
                          ? "border-lime/35 bg-lime/12 text-lime"
                          : "border-border bg-surface-2 text-[#7d8a96] group-hover:text-[#b7c1c9]",
                      )}
                    >
                      <Icon name={s.icon} size="md" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#5b6874]">
                          0{i + 1} · {s.tag}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[13.5px] font-semibold tracking-tight",
                          isActive ? "text-foreground" : "text-[#c2ccd3]",
                        )}
                      >
                        {s.title}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-relaxed text-[#7d8a96]">
                        {s.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 连接示意 */}
            <div className="mt-3 rounded-xl border border-border/60 bg-surface/60 px-3 py-2.5 font-mono text-[9.5px] leading-relaxed text-[#5f6c78]">
              <span className="text-lime">catalog</span> → prompt →{" "}
              <span className="text-cyan">spec.stream</span> →{" "}
              <span className="text-iris">Renderer</span>
              <div className="mt-1 text-[#495560]">
                同一份目录跨 React / TUI / PDF / Slack 复用
              </div>
            </div>
          </div>

          {/* 右侧详情 */}
          <div className="flex min-w-0 flex-col bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="size-1.5 rounded-full bg-lime" />
                <span className="jr-label text-[9.5px]">{step.tag}</span>
                <span className="text-[13px] font-medium text-[#c6cfd6]">
                  {step.title}
                </span>
              </div>
              <span className="shrink-0 rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[9.5px] text-[#697683]">
                step {active + 1}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
              <CodeBlock
                code={step.code}
                lang={step.lang}
                title={step.title2}
                className="border-border/80"
              />
              <div className="flex flex-wrap gap-2">
                {step.chips.map((c, i) => (
                  <span
                    key={c}
                    className="jr-rise inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2/70 px-2.5 py-1.5 font-mono text-[10.5px] text-[#a9b4bd]"
                    style={{ "--d": i } as CSSProperties}
                  >
                    <Check className="size-3 text-lime" />
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 px-5 py-3 font-mono text-[10px] text-[#5f6c78]">
              <span>{step.desc}</span>
              <a
                href="https://json-render.dev/docs"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-lime"
              >
                官方架构文档
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
