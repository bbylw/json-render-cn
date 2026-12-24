import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { cn, Icon, SectionHeader, Tag } from "./primitives";

const FEATURES = [
  {
    version: "0.24",
    icon: "Terminal",
    title: "TUI 原生终端渲染器",
    desc: "基于 Vercel Labs tui 的即时模式终端 UI：16 个标准组件、显式会话状态机、确认流程，并可编译原生二进制或通过 tui/agent 交给 MCP 控制。",
    pkg: "@json-render/tui",
    visual: "terminal",
  },
  {
    version: "0.24",
    icon: "Server",
    title: "服务端与 RSC 静态渲染",
    desc: "evaluateStaticSpec 一次遍历解析 visible、动态 props、repeat 与 slots；React / Vue / Svelte / Solid 新增 /server 入口，Next 与 TanStack Start 新增 renderPage。",
    pkg: "@json-render/core",
    visual: "server",
  },
  {
    version: "0.24",
    icon: "Plug",
    title: "MCP 协议能力补全",
    desc: "长任务、征求表单、事件流与 WebMCP 全部进入子路径导出，让 Claude、ChatGPT、Cursor 里的生成式 UI 真正可等待、可确认、可推送。",
    pkg: "@json-render/mcp",
    visual: "mcp",
  },
];

const MINOR = [
  {
    version: "0.23",
    icon: "AppWindow",
    title: "SwiftUI 渲染器",
    desc: "JSONRenderCore + JSONRenderSwiftUI 原生视图，与 React 渲染树做一致性对拍。",
  },
  {
    version: "0.22",
    icon: "MessageSquare",
    title: "Chat SDK 卡片",
    desc: "一个目录原生投递 Slack Block Kit、Teams Adaptive Cards、Discord 等平台卡片。",
  },
  {
    version: "0.24",
    icon: "Braces",
    title: "$value 与动作后续步骤",
    desc: "可见性条件左侧支持 $value 且操作数可用指令；onSuccess / onError 接受有序步骤数组。",
  },
];

export function ReleaseRadar({ githubUrl }: { githubUrl: string }) {
  return (
    <section id="releases" className="relative scroll-mt-16 py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="01"
          label="Upstream Sync · v0.24.0"
          title={
            <>
              上游更新了什么？
              <span className="ml-2 hidden font-mono text-[13px] font-normal tracking-normal text-muted-foreground md:inline">
                / 0.20 → 0.24
              </span>
            </>
          }
          lead="本站已与 vercel-labs/json-render 最新主线同步：从终端、服务端到消息平台，生成式 UI 的能力边界被整体推远。"
          aside={
            <a
              href={`${githubUrl}/blob/main/CHANGELOG.md`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-lime"
            >
              CHANGELOG
              <ArrowUpRight className="size-3.5" />
            </a>
          }
        />

        {/* 三个主特性 */}
        <div className="grid gap-3 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="jr-lift jr-rise group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-border bg-card p-5"
              style={{ "--d": i } as React.CSSProperties}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-lime/6 blur-3xl transition-opacity group-hover:bg-lime/10"
              />
              <div className="relative mb-4 flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl border border-lime/25 bg-lime-soft text-lime">
                  <Icon name={f.icon} size="md" />
                </span>
                <Tag tone="lime">v{f.version} · NEW</Tag>
              </div>
              <h3 className="relative text-[18px] font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="relative mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {f.desc}
              </p>

              {/* 视觉预览 */}
              <div className="relative mt-auto pt-5">
                {f.visual === "terminal" && (
                  <div className="rounded-lg border border-border/80 bg-[#06090c] p-3 font-mono text-[10.5px] leading-[1.8] text-[#a8b3be]">
                    <div className="flex items-center gap-2 text-[#53606c]">
                      <span className="size-1.5 rounded-full bg-lime" />
                      build-status — tui
                    </div>
                    <div className="mt-1 rounded border border-border/60 px-2.5 py-1.5">
                      <div className="text-lime">╭─ Build status ────────╮</div>
                      <div className="flex items-center gap-1.5 text-[#dbe4d7]">
                        <Check className="size-3 text-lime" />3 checks passed, 0 failed.
                      </div>
                      <div className="text-[#5f6c78]">╰──────────────────────╯</div>
                    </div>
                  </div>
                )}
                {f.visual === "server" && (
                  <div className="rounded-lg border border-border/80 bg-[#06090c] px-3 py-2.5 font-mono text-[10.5px] leading-[1.75]">
                    <div className="text-[#a8b3be]">
                      <span className="text-lime">const</span> tree = evaluateStaticSpec(spec, {"{"}
                    </div>
                    <div className="pl-4 text-[#a8b3be]">
                      state, <span className="text-lime">catalog</span>, maxNodes: <span className="text-cyan">5_000</span>
                    </div>
                    <div className="text-[#a8b3be]">{"});"}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[#66737f]">
                      <span className="size-1.5 rounded-full bg-cyan" />
                      {`{ status: "ok", nodeCount: 42 }`}
                    </div>
                  </div>
                )}
                {f.visual === "mcp" && (
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "/tasks",
                      "/elicitation",
                      "/events",
                      "/webmcp",
                    ].map((p) => (
                      <span
                        key={p}
                        className="rounded-md border border-iris/25 bg-iris/8 px-2 py-1 font-mono text-[10px] text-[#b9aaff]"
                      >
                        @json-render/mcp{p}
                      </span>
                    ))}
                    <div className="mt-1 flex w-full items-center gap-2 rounded-md border border-border/70 bg-[#06090c] px-2.5 py-1.5 font-mono text-[10px] text-[#7e8b96]">
                      <Sparkles className="size-3 text-lime" />
                      events/list · events/poll · events/stream
                    </div>
                  </div>
                )}
              </div>

              <div className="relative mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                <span className="font-mono text-[10.5px] text-[#93a0ab]">{f.pkg}</span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#53606c]">
                  stable
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 三个次级更新 */}
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {MINOR.map((m, i) => (
            <article
              key={m.title}
              className={cn(
                "jr-lift flex items-start gap-3 rounded-xl border border-border/80 bg-surface px-4 py-3.5",
                "jr-rise",
              )}
              style={{ "--d": i + 3 } as React.CSSProperties}
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-lime">
                <Icon name={m.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[13.5px] font-semibold tracking-tight">{m.title}</h3>
                  <Tag>v{m.version}</Tag>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {m.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
