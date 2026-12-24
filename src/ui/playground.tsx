import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type UIEvent,
} from "react";
import type { Spec } from "@json-render/core";
import { validateSpec } from "@json-render/core";
import { JSONUIProvider, Renderer } from "@json-render/react";
import {
  Braces,
  Check,
  Copy,
  LayoutGrid,
  ListChecks,
  RotateCcw,
  Sliders,
  ToggleLeft,
  TriangleAlert,
  Wand2,
} from "lucide-react";
import { playgroundPresets } from "../data/presets";
import { cn, SectionHeader, Tag } from "./primitives";
import { useSiteRegistry } from "./site-context";

const PRESET_ICONS: Record<string, typeof LayoutGrid> = {
  LayoutGrid,
  ToggleLeft,
  Sliders,
  ListChecks,
};

class PlaygroundBoundary extends Component<
  { children: ReactNode },
  { error: string | null }
> {
  state = { error: null as string | null };
  static getDerivedStateFromError(error: Error) {
    return { error: error.message };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="rounded-xl border border-destructive/35 bg-destructive/8 p-4">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-rose-300">
            Renderer error
          </div>
          <p className="break-words font-mono text-[11.5px] leading-relaxed text-rose-200">
            {this.state.error}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

type Parsed = {
  spec: Spec | null;
  parseError: string | null;
  issues: Array<{ severity: string; message: string; elementKey?: string }>;
};

function parseSpec(text: string): Parsed {
  try {
    const spec = JSON.parse(text) as Spec;
    const result = validateSpec(spec);
    return { spec, parseError: null, issues: result.issues };
  } catch (e) {
    return { spec: null, parseError: (e as Error).message, issues: [] };
  }
}

export function PlaygroundSection() {
  const registry = useSiteRegistry();
  const [active, setActive] = useState(0);
  const [runId, setRunId] = useState(0);
  const initialSpec = playgroundPresets[0].spec as Spec;
  const [text, setText] = useState(() => JSON.stringify(initialSpec, null, 2));
  const [lastValid, setLastValid] = useState<Spec>(initialSpec);
  const [copied, setCopied] = useState(false);
  const gutterRef = useRef<HTMLDivElement>(null);

  const parsed = useMemo(() => parseSpec(text), [text]);
  const lineNumbers = useMemo(
    () => text.split("\n").map((_, i) => i + 1),
    [text],
  );

  /* 合法 JSON 成为下一次解析失败时的回退基准 */
  useEffect(() => {
    if (parsed.spec) setLastValid(parsed.spec);
  }, [parsed.spec]);
  const liveSpec = parsed.spec ?? lastValid;

  const errors = parsed.issues.filter((i) => i.severity === "error");
  const warnings = parsed.issues.filter((i) => i.severity !== "error");

  const applyPreset = (i: number) => {
    setActive(i);
    const spec = playgroundPresets[i].spec as Spec;
    const formatted = JSON.stringify(spec, null, 2);
    setText(formatted);
    setLastValid(spec);
    setRunId((r) => r + 1);
  };

  const format = () => {
    try {
      setText(JSON.stringify(JSON.parse(text), null, 2));
    } catch {
      /* 非法 JSON 时不格式化 */
    }
  };

  const reset = () => {
    const spec = playgroundPresets[active].spec as Spec;
    setText(JSON.stringify(spec, null, 2));
    setLastValid(spec);
    setRunId((r) => r + 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const syncScroll = (e: UIEvent<HTMLTextAreaElement>) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = `${text.slice(0, start)}  ${text.slice(end)}`;
      setText(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
  };

  return (
    <section
      id="playground"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="03"
          label="Playground · Live JSON"
          title="改 JSON，右侧立刻变"
          lead="这不是截图。左侧每一行都交由 JSONUIProvider 与 Renderer 实时解析，右侧运行真实的 shadcn 组件与状态绑定。"
          aside={
            <>
              <Tag tone="lime">实时渲染</Tag>
              <Tag>4 套预设</Tag>
            </>
          }
        />

        <div className="jr-panel overflow-hidden rounded-2xl">
          {/* 预设切换栏 */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border/70 bg-surface-2/60 px-3 py-2.5">
            <span className="mr-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5b6874]">
              预设场景
            </span>
            {playgroundPresets.map((p, i) => {
              const IconCmp = PRESET_ICONS[p.icon] ?? LayoutGrid;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(i)}
                  aria-pressed={i === active}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors",
                    i === active
                      ? "border-lime/40 bg-lime-soft font-semibold text-lime"
                      : "border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <IconCmp className="size-3" />
                  {p.label}
                  <span
                    className={cn(
                      "hidden rounded px-1 py-px text-[9px] sm:inline",
                      i === active
                        ? "bg-lime/15 text-lime"
                        : "bg-surface text-[#586571]",
                    )}
                  >
                    {p.hint}
                  </span>
                </button>
              );
            })}
            <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] text-[#5d6a76] md:inline-flex">
              <Braces className="size-3" />
              基于 v0.24.0 组件目录
            </span>
          </div>

          {/* 编辑器 + 预览 */}
          <div className="grid lg:grid-cols-2">
            {/* 左：编辑器 */}
            <div className="flex min-w-0 flex-col border-b border-border/70 lg:border-b-0 lg:border-r">
              <div className="flex h-10 items-center gap-2 border-b border-border/60 bg-[#0a0e12] px-3.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2 rounded-full bg-[#ff5f56]/70" />
                  <span className="size-2 rounded-full bg-[#ffbd2e]/70" />
                  <span className="size-2 rounded-full bg-[#27c93f]/70" />
                </span>
                <span className="font-mono text-[10.5px] text-muted-foreground">
                  playground.spec.json
                </span>
                <div className="ml-auto flex items-center gap-1">
                  <button
                    type="button"
                    onClick={format}
                    title="格式化 JSON"
                    className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface-2 px-2 font-mono text-[10px] text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
                  >
                    <Wand2 className="size-3" />
                    格式化
                  </button>
                  <button
                    type="button"
                    onClick={copy}
                    title="复制 Spec"
                    aria-label="复制 Spec"
                    className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
                  >
                    {copied ? (
                      <Check className="size-3 text-lime" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    title="重置为当前预设"
                    aria-label="重置为当前预设"
                    className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
                  >
                    <RotateCcw className="size-3" />
                  </button>
                </div>
              </div>

              <div className="relative flex min-h-[430px] flex-1 bg-[#06090c]">
                {/* 行号 */}
                <div
                  ref={gutterRef}
                  aria-hidden
                  className="jr-scroll h-[430px] max-h-[430px] w-11 shrink-0 overflow-hidden border-r border-border/50 bg-[#080b0e] py-4 pr-2.5 text-right font-mono text-[11.5px] leading-[1.7] text-[#394652] select-none"
                >
                  {lineNumbers.map((n) => (
                    <div key={n}>{n}</div>
                  ))}
                </div>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onScroll={syncScroll}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  aria-label="JSON Spec 编辑器"
                  className="jr-scroll h-[430px] min-h-[430px] w-full flex-1 resize-none bg-transparent p-4 font-mono text-[12px] leading-[1.7] text-[#d3dbd3] caret-lime outline-none"
                />
              </div>

              {/* 状态栏 */}
              <div
                className={cn(
                  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t px-3.5 py-2 font-mono text-[10px]",
                  parsed.parseError
                    ? "border-destructive/30 bg-destructive/8 text-rose-300"
                    : errors.length > 0
                      ? "border-amber/25 bg-amber/6 text-amber"
                      : "border-border/60 bg-surface-2/50 text-muted-foreground",
                )}
              >
                {parsed.parseError ? (
                  <>
                    <TriangleAlert className="size-3.5" />
                    <span className="truncate">JSON 语法错误：{parsed.parseError}</span>
                  </>
                ) : errors.length > 0 ? (
                  <>
                    <TriangleAlert className="size-3.5" />
                    <span>
                      validateSpec：{errors.length} 个结构错误
                      {warnings.length > 0 ? ` · ${warnings.length} 个警告` : ""}
                    </span>
                    <span className="hidden truncate text-amber/80 sm:inline">
                      {errors[0].message}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-lime">
                      <Check className="size-3.5" />
                      JSON 合法
                    </span>
                    <span>validateSpec 通过</span>
                    {warnings.length > 0 && (
                      <span className="text-amber">{warnings.length} 条提示</span>
                    )}
                  </>
                )}
                <span className="ml-auto text-[#5b6874]">
                  {lineNumbers.length} 行 · {text.length} 字符
                </span>
              </div>
            </div>

            {/* 右：实时预览 */}
            <div className="relative flex min-w-0 flex-col bg-[#090d11]">
              <div className="flex h-10 items-center justify-between gap-2 border-b border-border/60 bg-[#0a0e12] px-3.5">
                <div className="flex items-center gap-2">
                  <span className="jr-label text-[9.5px]">Live Preview</span>
                  <span className="font-mono text-[10px] text-[#5d6a76]">
                    Renderer · registry
                  </span>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]",
                    parsed.parseError
                      ? "border-amber/30 bg-amber/8 text-amber"
                      : "border-lime/30 bg-lime-soft text-lime",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      parsed.parseError ? "bg-amber" : "bg-lime jr-pulse",
                    )}
                  />
                  {parsed.parseError ? "保持上次有效 Spec" : "实时"}
                </span>
              </div>

              <div className="relative min-h-[430px] flex-1 p-5 sm:p-6">
                <div className="pointer-events-none absolute inset-0 jr-dot-bg opacity-25" />
                <div className="relative">
                  <PlaygroundBoundary key={`${runId}-${JSON.stringify(liveSpec)}`}>
                    <JSONUIProvider
                      key={`${runId}-${active}`}
                      registry={registry}
                      initialState={liveSpec.state ?? {}}
                    >
                      <Renderer spec={liveSpec} registry={registry} />
                    </JSONUIProvider>
                  </PlaygroundBoundary>
                </div>
              </div>

              <div className="border-t border-border/60 bg-surface-2/40 px-4 py-2.5 font-mono text-[10px] text-[#5f6c78]">
                {errors[0]?.elementKey
                  ? `问题元素：${errors[0].elementKey} · ${errors[0].message}`
                  : "提示：尝试删掉某个子元素引用，观察 validateSpec 与预览的差异。"}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] text-[#5d6a76]">
          <span>输入即解析 · 非法 JSON 时保留上一次合法预览</span>
          <a
            href="https://json-render.dev/playground"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-lime"
          >
            对照上游 Playground ↗
          </a>
        </div>
      </div>
    </section>
  );
}
