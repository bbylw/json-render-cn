import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubMark } from "./primitives";

const COLS = [
  {
    title: "站内导航",
    links: [
      { label: "中文文档中心", href: "#docs" },
      { label: "在线演练场", href: "#playground" },
      { label: "表达式实验室", href: "#expressions" },
      { label: "多端渲染矩阵", href: "#renderers" },
      { label: "生态包索引", href: "#packages" },
    ],
  },
  {
    title: "上游仓库",
    links: [
      { label: "vercel-labs/json-render", href: "https://github.com/vercel-labs/json-render" },
      { label: "官方文档", href: "https://json-render.dev/docs" },
      { label: "更新日志 CHANGELOG", href: "https://github.com/vercel-labs/json-render/blob/main/CHANGELOG.md" },
      { label: "可运行示例 Examples", href: "https://github.com/vercel-labs/json-render/tree/main/examples" },
      { label: "Agent Skills", href: "https://json-render.dev/docs/skills" },
    ],
  },
  {
    title: "相关生态",
    links: [
      { label: "npm · @json-render", href: "https://www.npmjs.com/org/json-render" },
      { label: "Vercel Labs tui", href: "https://tui-sdk.dev" },
      { label: "Chat SDK", href: "https://chat-sdk.dev" },
      { label: "MCP Apps", href: "https://modelcontextprotocol.io/docs/extensions/apps" },
      { label: "Vercel AI SDK", href: "https://ai-sdk.dev" },
    ],
  },
];

export function SiteFooter({
  license,
  githubUrl,
}: {
  license: string;
  githubUrl: string;
}) {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-[#06080a]">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 size-[360px] rounded-full bg-lime/5 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 pt-14 sm:px-6">
        <div className="grid gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* CTA */}
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <span
                aria-hidden
                className="grid size-8 grid-cols-2 gap-[3px] rounded-lg border border-lime/40 bg-lime/10 p-[5px]"
              >
                <span className="rounded-[2px] bg-lime" />
                <span className="rounded-[2px] bg-lime/25" />
                <span className="rounded-[2px] bg-lime/25" />
                <span className="rounded-[2px] bg-lime/60" />
              </span>
              <span className="font-mono text-[14px] font-semibold tracking-tight">
                json-render
              </span>
              <span className="rounded border border-lime/25 bg-lime-soft px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
                中文站
              </span>
            </div>
            <h2 className="text-balance text-[30px] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-[38px]">
              提示词进，
              <span className="jr-text-gradient">界面出。</span>
            </h2>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
              把 Catalog 交给 AI，把渲染器留给自己。全部文档、演练场与本站页面，都是这套约定的证明。
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#docs"
                className="group inline-flex h-10 items-center gap-2 rounded-lg bg-lime px-4 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-lime-bright"
              >
                进入文档中心
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface-2 px-4 font-mono text-[11.5px] text-secondary-foreground transition-colors hover:border-lime/40 hover:text-lime"
              >
                <GithubMark className="size-3.5" />
                上游源码
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* 链接列 */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="mb-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5d6a76]">
                  {col.title}
                </div>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="text-[12px] leading-snug text-[#93a0ab] transition-colors hover:text-lime"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 巨幅字标 */}
        <div
          aria-hidden
          className="pointer-events-none select-none overflow-hidden border-t border-border/50 pt-6"
        >
          <div className="flex items-baseline justify-between gap-4 whitespace-nowrap font-mono text-[15.5vw] font-bold leading-[0.78] tracking-[-0.06em]">
            <span className="jr-outline-text">JSON</span>
            <span className="jr-text-lime">→</span>
            <span className="jr-outline-text">UI</span>
          </div>
        </div>

        {/* 版权条 */}
        <div className="flex flex-col gap-2 border-t border-border/50 py-5 font-mono text-[10px] text-[#5d6a76] sm:flex-row sm:items-center sm:justify-between">
          <span>
            {license} · 上游同步 v0.24.0 · 本页面由 json-render 自举渲染
          </span>
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-lime" />
              spec → registry → ui
            </span>
            <span className="text-[#3d4853]">|</span>
            <a
              href="https://json-render.ndjp.net"
              className="transition-colors hover:text-lime"
            >
              json-render.ndjp.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
