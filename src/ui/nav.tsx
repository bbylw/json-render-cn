import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn, GithubMark } from "./primitives";

const LINKS = [
  { href: "#docs", label: "文档", id: "docs" },
  { href: "#playground", label: "演练场", id: "playground" },
  { href: "#pipeline", label: "原理", id: "pipeline" },
  { href: "#expressions", label: "表达式", id: "expressions" },
  { href: "#renderers", label: "渲染矩阵", id: "renderers" },
  { href: "#packages", label: "生态", id: "packages" },
];

export function SiteNav({
  version,
  githubUrl,
}: {
  version: string;
  githubUrl: string;
}) {
  const [scrollPct, setScrollPct] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    for (const l of LINKS) {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/78 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-4 sm:px-6">
        {/* 品牌 */}
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 grid-cols-2 gap-[3px] rounded-lg border border-lime/40 bg-lime/10 p-[5px] transition-colors group-hover:border-lime/80"
          >
            <span className="rounded-[2px] bg-lime" />
            <span className="rounded-[2px] bg-lime/25" />
            <span className="rounded-[2px] bg-lime/25" />
            <span className="rounded-[2px] bg-lime/60" />
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">
            json-render
          </span>
          <span className="hidden rounded border border-lime/25 bg-lime-soft px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-lime sm:inline">
            中文
          </span>
        </a>

        {/* 桌面导航 */}
        <nav className="mx-auto hidden items-center gap-0.5 lg:flex" aria-label="主导航">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "relative rounded-md px-3 py-2 text-[13px] transition-colors",
                active === l.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
              {active === l.id && (
                <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-lime" />
              )}
            </a>
          ))}
        </nav>

        {/* 右侧操作 */}
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <span className="hidden items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[10.5px] text-muted-foreground md:inline-flex">
            <span className="size-1.5 rounded-full bg-lime jr-pulse" />
            v{version}
          </span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2.5 font-mono text-[11.5px] text-secondary-foreground transition-colors hover:border-lime/40 hover:text-lime"
          >
            <GithubMark className="size-3.5" />
            <span className="hidden sm:inline">GitHub</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>
          <button
            type="button"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* 阅读进度 */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-lime via-lime-bright to-cyan transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* 移动端菜单 */}
      {open && (
        <div className="border-t border-border/70 bg-background/96 px-4 py-3 backdrop-blur-xl lg:hidden">
          <nav className="grid grid-cols-2 gap-1.5" aria-label="移动端导航">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm",
                  active === l.id
                    ? "border-lime/30 bg-lime-soft text-lime"
                    : "border-border bg-surface-2 text-secondary-foreground",
                )}
              >
                {l.label}
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
