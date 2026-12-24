import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Link2,
  Search,
  X,
} from "lucide-react";
import {
  docCategories,
  docTopics,
  readingMinutes,
  searchTopics,
  type DocCategory,
  type DocSection,
} from "../data/docs";
import { cn, CodeBlock, Icon, SectionHeader, Tag } from "./primitives";

/* ------------------------------------------------------------------ */
/* 行内 Markdown-lite：**粗体**、`行内代码`                              */
/* ------------------------------------------------------------------ */

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded border border-border/70 bg-[#131a21] px-1 py-px font-mono text-[0.86em] text-[#d9ff8a]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-2.5 text-[13.5px] leading-[1.82] text-[#b6c0c8]">
      {text.split("\n").map((line, i) =>
        line.trim() === "" ? null : (
          <p key={i} className="text-pretty">
            {inline(line)}
          </p>
        ),
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 提示框                                                               */
/* ------------------------------------------------------------------ */

const CALLOUT_STYLES = {
  note: {
    icon: "Info",
    label: "NOTE",
    cls: "border-cyan/25 bg-cyan/6",
    chip: "text-cyan",
  },
  tip: {
    icon: "Lightbulb",
    label: "TIP",
    cls: "border-lime/25 bg-lime/6",
    chip: "text-lime",
  },
  important: {
    icon: "CircleAlert",
    label: "IMPORTANT",
    cls: "border-amber/25 bg-amber/6",
    chip: "text-amber",
  },
  warning: {
    icon: "TriangleAlert",
    label: "WARNING",
    cls: "border-rose-500/25 bg-rose-500/6",
    chip: "text-rose-300",
  },
} as const;

function Callout({
  type,
  title,
  message,
}: {
  type: keyof typeof CALLOUT_STYLES;
  title: string;
  message: string;
}) {
  const cfg = CALLOUT_STYLES[type];
  return (
    <div className={cn("rounded-xl border px-4 py-3.5", cfg.cls)}>
      <div className="flex items-center gap-2">
        <Icon name={cfg.icon} size="sm" className={cfg.chip} />
        <span className={cn("font-mono text-[10px] font-semibold uppercase tracking-[0.14em]", cfg.chip)}>
          {cfg.label}
        </span>
        <span className="text-[13px] font-semibold text-foreground">{title}</span>
      </div>
      <p className="mt-1.5 pl-[22px] text-[12.5px] leading-relaxed text-[#b6c0c8]">
        {inline(message)}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 表格                                                                 */
/* ------------------------------------------------------------------ */

function DocTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="jr-scroll overflow-x-auto rounded-xl border border-border bg-[#080b0e]">
      <table className="w-full border-collapse text-left text-[12px]">
        <thead>
          <tr className="border-b border-border bg-surface-2/70">
            {columns.map((c) => (
              <th
                key={c}
                className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr
              key={r}
              className="border-b border-border/45 last:border-0 hover:bg-surface/60"
            >
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={cn(
                    "px-3.5 py-2.5 align-top leading-relaxed",
                    c === 0 ? "whitespace-nowrap font-medium text-lime" : "text-[#b6c0c8]",
                  )}
                >
                  {inline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 小节渲染                                                             */
/* ------------------------------------------------------------------ */

function SectionBlock({ section, index }: { section: DocSection; index: number }) {
  return (
    <div className="space-y-3.5">
      <h4 className="flex items-baseline gap-2.5 text-[16px] font-semibold tracking-tight text-foreground">
        <span className="font-mono text-[10.5px] font-medium text-lime">
          {String(index + 1).padStart(2, "0")}
        </span>
        {section.heading}
      </h4>
      {section.text && <RichText text={section.text} />}
      {section.bullets && (
        <ul className="space-y-1.5">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex gap-2.5 text-[13.5px] leading-[1.78] text-[#b6c0c8]">
              <span className="mt-[9px] size-1 shrink-0 rounded-full bg-lime/80" aria-hidden />
              <span className="min-w-0">{inline(b)}</span>
            </li>
          ))}
        </ul>
      )}
      {section.callout && (
        <Callout
          type={section.callout.type}
          title={section.callout.title}
          message={section.callout.message}
        />
      )}
      {section.table && (
        <DocTable columns={section.table.columns} rows={section.table.rows} />
      )}
      {section.code && (
        <CodeBlock
          code={section.code.code}
          lang={section.code.lang}
          title={section.code.title ?? null}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DocsHub                                                              */
/* ------------------------------------------------------------------ */

export function DocsHub() {
  const [activeId, setActiveId] = useState(docTopics[0].id);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<DocCategory | "all">("all");
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const searched = useMemo(() => searchTopics(query), [query]);
  const filtered = useMemo(
    () => (cat === "all" ? searched : searched.filter((t) => t.cat === cat)),
    [searched, cat],
  );

  const activeIdx = docTopics.findIndex((t) => t.id === activeId);
  const activeTopic = docTopics[activeIdx] ?? docTopics[0];
  const shownIdx = filtered.findIndex((t) => t.id === activeId);
  const prevTopic =
    shownIdx > 0 ? filtered[shownIdx - 1] : null;
  const nextTopic =
    shownIdx >= 0 && shownIdx < filtered.length - 1 ? filtered[shownIdx + 1] : null;

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((t) => t.id === activeId)) {
      setActiveId(filtered[0].id);
    }
  }, [filtered, activeId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [activeId]);

  const select = (id: string) => {
    setActiveId(id);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`#docs/${activeTopic.id}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const catLabel =
    docCategories.find((c) => c.id === activeTopic.cat)?.label ?? "文档";

  return (
    <section id="docs" className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="02"
          label="Documentation · 18 Topics"
          title="一本读懂生成式 UI"
          lead="精炼自上游官方文档体系，覆盖 Catalog 护栏、扁平 Spec、8 大表达式、流式协议、服务端渲染、TUI、Chat SDK、MCP 与 API 速查。"
          aside={
            <>
              <Tag tone="lime">SYNCED · 0.24.0</Tag>
              <Tag>中文精编</Tag>
            </>
          }
        />

        <div
          className="jr-panel grid overflow-hidden rounded-2xl lg:grid-cols-[292px_minmax(0,1fr)]"
          style={{ minHeight: 740 }}
        >
          {/* 左侧目录 */}
          <aside className="flex max-h-[820px] flex-col border-b border-border/70 bg-[#080c10] lg:border-b-0 lg:border-r">
            <div className="border-b border-border/60 p-3.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#5d6a76]" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索文档、表达式、API…"
                  aria-label="搜索文档"
                  className="h-9 w-full rounded-lg border border-border bg-surface pr-8 pl-8.5 text-[12.5px] text-foreground outline-none transition-colors placeholder:text-[#5d6a76] focus:border-lime/45"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="清空搜索"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <div className="jr-scroll mt-2.5 flex gap-1 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setCat("all")}
                  className={cn(
                    "shrink-0 rounded-md px-2 py-1 font-mono text-[10px] transition-colors",
                    cat === "all"
                      ? "bg-lime text-primary-foreground"
                      : "bg-surface-2 text-muted-foreground hover:text-foreground",
                  )}
                >
                  全部
                </button>
                {docCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCat(c.id)}
                    className={cn(
                      "shrink-0 rounded-md px-2 py-1 font-mono text-[10px] transition-colors",
                      cat === c.id
                        ? "bg-lime text-primary-foreground"
                        : "bg-surface-2 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5a6773]">
              <span>章节目录</span>
              <span>
                {filtered.length} / {docTopics.length}
              </span>
            </div>

            <nav className="jr-scroll flex-1 overflow-y-auto px-2 pb-3" aria-label="文档目录">
              {filtered.length === 0 && (
                <div className="mt-8 px-3 text-center">
                  <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full border border-border bg-surface-2">
                    <Search className="size-4 text-muted-foreground" />
                  </div>
                  <p className="text-[12.5px] text-muted-foreground">
                    未找到「{query}」相关文档
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCat("all");
                    }}
                    className="mt-2 font-mono text-[10.5px] text-lime hover:underline"
                  >
                    清除筛选
                  </button>
                </div>
              )}
              {filtered.map((t) => {
                const isActive = t.id === activeTopic.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => select(t.id)}
                    className={cn(
                      "group relative flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                      isActive
                        ? "bg-lime-soft text-foreground"
                        : "text-[#9ba7b1] hover:bg-surface-2 hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <span className="absolute inset-y-2 left-0 w-[2px] rounded-full bg-lime" />
                    )}
                    <span
                      className={cn(
                        "mt-px flex size-6 shrink-0 items-center justify-center rounded-md border",
                        isActive
                          ? "border-lime/35 bg-lime/10 text-lime"
                          : "border-border bg-surface-2 text-[#6f7d89]",
                      )}
                    >
                      <Icon name={t.icon} size="sm" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="font-mono text-[9.5px] text-[#5f6c78]">{t.badge}</span>
                        <span className="truncate text-[12.5px] font-medium">{t.title}</span>
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-[10.5px] text-[#64717d]">
                        {t.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center justify-between border-t border-border/60 px-4 py-2.5 font-mono text-[9.5px] text-[#586571]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-lime" />
                upstream main
              </span>
              <span>v0.24.0</span>
            </div>
          </aside>

          {/* 右侧阅读区 */}
          <div className="relative flex min-w-0 flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-card/80 px-5 py-2.5 sm:px-8">
              <div className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] text-[#71808c]">
                <BookOpen className="size-3.5 text-lime" />
                <span className="hidden sm:inline">docs</span>
                <ChevronRight className="hidden size-3 sm:inline" />
                <span>{catLabel}</span>
                <ChevronRight className="size-3" />
                <span className="truncate text-[#a8b3bd]">{activeTopic.title}</span>
              </div>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
              >
                {copied ? (
                  <>
                    <Check className="size-3 text-lime" />
                    已复制锚点
                  </>
                ) : (
                  <>
                    <Link2 className="size-3" />
                    链接
                  </>
                )}
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-12 text-center">
                <FileText className="size-8 text-[#4c5965]" />
                <p className="text-sm text-muted-foreground">
                  换个关键词试试，或者清空筛选后浏览全部 18 篇文档。
                </p>
              </div>
            ) : (
              <div ref={scrollRef} className="jr-scroll max-h-[740px] flex-1 overflow-y-auto">
                <article className="px-5 pb-6 pt-6 sm:px-8 sm:pt-7">
                  {/* 标题区 */}
                  <div className="mb-6 border-b border-border/60 pb-5">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Tag tone="lime">{activeTopic.badge}</Tag>
                      <Tag>{catLabel}</Tag>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#64717d]">
                        <Clock className="size-3" />
                        约 {readingMinutes(activeTopic)} 分钟
                      </span>
                      <span className="font-mono text-[10px] text-[#64717d]">
                        · {activeTopic.sections.length} 节
                      </span>
                    </div>
                    <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] sm:text-[30px]">
                      {activeTopic.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-[#98a4ae]">
                      {activeTopic.desc}
                    </p>
                  </div>

                  <div className="space-y-8">
                    {activeTopic.sections.map((section, i) => (
                      <SectionBlock key={section.heading} section={section} index={i} />
                    ))}
                  </div>

                  {/* 翻页 */}
                  <div className="mt-9 grid gap-2 border-t border-border/60 pt-5 sm:grid-cols-2">
                    {prevTopic ? (
                      <button
                        type="button"
                        onClick={() => select(prevTopic.id)}
                        className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left transition-colors hover:border-lime/35"
                      >
                        <ChevronLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-lime" />
                        <span className="min-w-0">
                          <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5f6c78]">
                            上一章 · {prevTopic.badge}
                          </span>
                          <span className="mt-0.5 block truncate text-[12.5px] text-[#c5cdd3]">
                            {prevTopic.title}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div className="hidden rounded-xl border border-dashed border-border/50 px-4 py-3 font-mono text-[10px] text-[#4e5b67] sm:flex sm:items-center">
                        已经是第一章
                      </div>
                    )}
                    {nextTopic ? (
                      <button
                        type="button"
                        onClick={() => select(nextTopic.id)}
                        className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-right transition-colors hover:border-lime/35"
                      >
                        <span className="min-w-0">
                          <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5f6c78]">
                            下一章 · {nextTopic.badge}
                          </span>
                          <span className="mt-0.5 block truncate text-[12.5px] text-[#c5cdd3]">
                            {nextTopic.title}
                          </span>
                        </span>
                        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-lime" />
                      </button>
                    ) : (
                      <div className="hidden rounded-xl border border-dashed border-border/50 px-4 py-3 text-right font-mono text-[10px] text-[#4e5b67] sm:flex sm:items-center sm:justify-end">
                        已读完最后一章
                      </div>
                    )}
                  </div>
                </article>
              </div>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-[#5d6a76]">
          <span>
            当前：{activeIdx + 1} / {docTopics.length} · {activeTopic.title}
          </span>
          <a
            href="https://json-render.dev/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-lime"
          >
            对照上游英文文档
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
