import { useState, type CSSProperties } from "react";
import { ArrowRight, Wand2 } from "lucide-react";
import {
  rendererCats,
  rendererTargets,
  type RendererCat,
} from "../data/ecosystem";
import { cn, Icon, SectionHeader, Tag } from "./primitives";

const CAT_LABEL: Record<RendererCat, string> = {
  web: "Web / 组件",
  fullstack: "全栈 / 移动",
  media: "文档 / 媒体",
  terminal: "终端",
};

export function RendererAtlas() {
  const [cat, setCat] = useState<RendererCat | "all">("all");
  const list = rendererTargets.filter((t) => cat === "all" || t.cat === cat);

  return (
    <section
      id="renderers"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="06"
          label="Renderers · One Spec, Anywhere"
          title="一份 Spec，18 种落点"
          lead="从浏览器到原生终端、PDF、视频、3D 与 Slack 卡片。渲染器只负责最后一步，Catalog 与 Spec 在全部目标间复用。"
          aside={
            <>
              <Tag tone="lime">0.24 · TUI</Tag>
              <Tag tone="iris">0.23 · SwiftUI</Tag>
            </>
          }
        />

        {/* 筛选 */}
        <div className="mb-4 flex flex-wrap items-center gap-1.5">
          {rendererCats.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors",
                  active
                    ? "border-lime bg-lime font-semibold text-primary-foreground"
                    : "border-border bg-surface/70 text-muted-foreground hover:border-lime/35 hover:text-foreground",
                )}
              >
                {c.label}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[10px] text-[#5d6a76]">
            {list.length} / {rendererTargets.length}
          </span>
        </div>

        {/* 卡片矩阵 */}
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {list.map((t, i) => (
            <article
              key={`${cat}-${t.name}`}
              className="jr-lift jr-rise group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-4"
              style={{ "--d": Math.min(i, 8) } as CSSProperties}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-lime transition-colors group-hover:border-lime/35">
                    <Icon name={t.icon} size="md" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-semibold tracking-tight">
                      {t.name}
                    </h3>
                    <div className="truncate font-mono text-[10px] text-[#6d7a86]">
                      {t.pkg}
                    </div>
                  </div>
                </div>
                {t.badge && (
                  <Tag
                    tone={
                      t.badge === "NEW"
                        ? "lime"
                        : t.badge === "0.24"
                          ? "cyan"
                          : "iris"
                    }
                  >
                    {t.badge === "NEW" ? "NEW" : `v${t.badge}`}
                  </Tag>
                )}
              </div>
              <p className="text-[12.5px] leading-relaxed text-[#9aa6af]">{t.desc}</p>
              <div className="mt-auto flex items-center justify-between border-t border-border/55 pt-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5c6975]">
                  {CAT_LABEL[t.cat]}
                </span>
                <span className="font-mono text-[9.5px] text-[#55616d] transition-colors group-hover:text-lime">
                  renderer
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 自定义提示 */}
        <div className="mt-3 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-border bg-surface/50 px-4 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-iris">
              <Wand2 className="size-4" />
            </span>
            <div>
              <div className="text-[13px] font-semibold">还能自定义渲染器？</div>
              <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">
                用 <code className="font-mono text-[11px] text-[#d9ff8a]">defineSchema</code>{" "}
                定义自己的 Spec 形态，再复用{" "}
                <code className="font-mono text-[11px] text-[#d9ff8a]">
                  evaluateStaticSpec
                </code>{" "}
                做服务端求值——任何介质都能成为目标。
              </p>
            </div>
          </div>
          <a
            href="#docs"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-[11px] text-secondary-foreground transition-colors hover:border-lime/40 hover:text-lime"
          >
            阅读自定义 Schema
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
