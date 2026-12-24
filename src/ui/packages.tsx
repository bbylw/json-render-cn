import { useMemo, useState } from "react";
import { Package, Search, X } from "lucide-react";
import {
  packageCats,
  packages,
  type PackageCat,
} from "../data/ecosystem";
import { cn, CopyButton, SectionHeader, Tag } from "./primitives";

const CAT_TONE: Partial<Record<PackageCat, string>> = {
  Core: "text-lime border-lime/25 bg-lime/8",
  Renderer: "text-cyan border-cyan/25 bg-cyan/8",
  Components: "text-[#b9aaff] border-iris/25 bg-iris/8",
  Integration: "text-amber border-amber/25 bg-amber/8",
  Devtools: "text-[#e7a8ff] border-fuchsia-400/25 bg-fuchsia-400/8",
  State: "text-[#7fe0b0] border-emerald-400/25 bg-emerald-400/8",
  Tooling: "text-[#c9d3dc] border-border bg-surface-2",
};

export function PackagesSection() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<PackageCat | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      const okCat = cat === "all" || p.cat === cat;
      const okQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q);
      return okCat && okQuery;
    });
  }, [query, cat]);

  return (
    <section
      id="packages"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="08"
          label="Packages · Ecosystem"
          title="31 个包，按需拼装"
          lead="核心引擎、渲染器、组件库、状态适配、Devtools 与 MCP 集成全部发布于 @json-render 作用域，同一版本号 (0.24.0) 同步发布。"
          aside={
            <>
              <Tag tone="lime">全量 0.24.0</Tag>
              <Tag>Apache-2.0</Tag>
            </>
          }
        />

        <div className="jr-panel overflow-hidden rounded-2xl">
          {/* 工具条 */}
          <div className="flex flex-col gap-3 border-b border-border/70 bg-surface-2/50 p-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-[280px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#5d6a76]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索包名或功能，如 tui / mcp…"
                aria-label="搜索生态包"
                className="h-9 w-full rounded-lg border border-border bg-surface pr-8 pl-8.5 text-[12.5px] outline-none transition-colors placeholder:text-[#5d6a76] focus:border-lime/45"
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
            <div className="jr-scroll flex flex-1 gap-1 overflow-x-auto pb-0.5">
              {packageCats.map((c) => {
                const active = cat === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCat(c.id)}
                    aria-pressed={active}
                    className={cn(
                      "shrink-0 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] transition-colors",
                      active
                        ? "border-lime bg-lime font-semibold text-primary-foreground"
                        : "border-border bg-surface text-muted-foreground hover:border-lime/35 hover:text-foreground",
                    )}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <span className="hidden shrink-0 font-mono text-[10px] text-[#5d6a76] lg:inline">
              {filtered.length} 个结果
            </span>
          </div>

          {/* 表格 */}
          <div className="jr-scroll max-h-[480px] overflow-auto">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-[#0a0e12]/95 backdrop-blur">
                <tr className="border-b border-border/70">
                  {["包名", "分类", "说明与核心能力", "复制"].map((h, i) => (
                    <th
                      key={h}
                      className={cn(
                        "px-3 py-2.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#697683] sm:px-4",
                        i === 1 && "hidden sm:table-cell",
                        i === 2 && "hidden sm:table-cell",
                        i === 3 && "w-[48px] text-right sm:w-[56px]",
                      )}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.name}
                    className="group border-b border-border/40 transition-colors last:border-0 hover:bg-lime/4"
                  >
                    <td className="whitespace-nowrap px-3 py-2.5 sm:px-4">
                      <div className="flex items-center gap-2">
                        <Package className="size-3.5 shrink-0 text-[#53606c] transition-colors group-hover:text-lime" />
                        <code className="font-mono text-[11.5px] text-[#d5ddd5]">
                          {p.name}
                        </code>
                        {p.isNew && <Tag tone="lime">NEW</Tag>}
                      </div>
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-2.5 sm:table-cell">
                      <span
                        className={cn(
                          "inline-flex rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]",
                          CAT_TONE[p.cat] ?? "border-border bg-surface-2 text-muted-foreground",
                        )}
                      >
                        {p.cat}
                      </span>
                    </td>
                    <td className="hidden px-4 py-2.5 text-[12px] leading-relaxed text-[#98a4ae] sm:table-cell">
                      {p.desc}
                    </td>
                    <td className="px-2 py-2 text-right sm:px-4">
                      <CopyButton text={p.name} compact className="opacity-50 group-hover:opacity-100" />
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-12 text-center">
                      <p className="text-[13px] text-muted-foreground">
                        没有匹配「{query}」的包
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
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 底栏 */}
          <div className="flex flex-col gap-2 border-t border-border/70 bg-surface-2/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11.5px] leading-relaxed text-[#7b8894]">
              <span className="font-mono text-[10.5px] text-[#b9c3cb]">SwiftPM</span>：
              JSONRender（JSONRenderCore · JSONRenderSwiftUI · JSONRenderCatalog，0.23+）
            </p>
            <a
              href="https://www.npmjs.com/org/json-render"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 font-mono text-[10.5px] text-muted-foreground transition-colors hover:text-lime"
            >
              npmjs.com/org/json-render ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
