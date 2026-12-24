import {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Spec } from "@json-render/core";
import { createSpecStreamCompiler } from "@json-render/core";
import { JSONUIProvider, Renderer } from "@json-render/react";
import {
  ArrowRight,
  Check,
  Copy,
  LayoutGrid,
  ListChecks,
  Play,
  RotateCcw,
  ToggleLeft,
} from "lucide-react";
import { cn, GithubMark, highlight } from "./primitives";
import { useSiteRegistry } from "./site-context";

/* ------------------------------------------------------------------ */
/* 首屏数据                                                             */
/* ------------------------------------------------------------------ */

const INSTALL_CMD =
  "npm install @json-render/core @json-render/react @json-render/shadcn";

const METRICS = [
  { value: "0.24.0", label: "同步上游版本" },
  { value: "31", label: "官方 npm 包" },
  { value: "18", label: "渲染目标" },
  { value: "8", label: "动态表达式" },
  { value: "0", label: "任意代码执行" },
];

type ForgePreset = {
  id: string;
  label: string;
  icon: string;
  lines: string[];
};

const FORGE_PRESETS: ForgePreset[] = [
  {
    id: "dashboard",
    label: "数据看板",
    icon: "LayoutGrid",
    lines: [
      '{"op":"add","path":"/state","value":{"dashboard":{"revenue":"128,430","growth":"+18.2%"}}}',
      '{"op":"add","path":"/root","value":"root"}',
      '{"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"实时收入","description":"SpecStream 逐行挂载 · 非录屏"},"children":[]}}',
      '{"op":"add","path":"/elements/revLabel","value":{"type":"Text","props":{"text":"今日总收入","variant":"caption"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"revLabel"}',
      '{"op":"add","path":"/elements/revValue","value":{"type":"Text","props":{"text":{"$template":"¥ ${/dashboard/revenue}"},"variant":"lead"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"revValue"}',
      '{"op":"add","path":"/elements/growth","value":{"type":"Text","props":{"text":"月环比 +18.2% · 活跃用户 8,192","variant":"muted"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"growth"}',
    ],
  },
  {
    id: "visibility",
    label: "条件显隐",
    icon: "ToggleLeft",
    lines: [
      '{"op":"add","path":"/state","value":{"form":{"notify":true}}}',
      '{"op":"add","path":"/root","value":"root"}',
      '{"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"通知偏好","description":"$bindState 双向绑定 · visible 条件渲染"},"children":[]}}',
      '{"op":"add","path":"/elements/sw","value":{"type":"Switch","props":{"label":"启用实时安全推送","name":"notify","checked":{"$bindState":"/form/notify"}}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"sw"}',
      '{"op":"add","path":"/elements/alert","value":{"type":"Alert","props":{"title":"推送已开启","message":"异常告警将在 10 秒内送达企业微信。","type":"success"},"visible":{"$state":"/form/notify"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"alert"}',
      '{"op":"add","path":"/elements/hint","value":{"type":"Alert","props":{"title":"条件渲染","message":"关闭开关，上方卡片会被自动卸载。","type":"info"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"hint"}',
    ],
  },
  {
    id: "binding",
    label: "表单绑定",
    icon: "ListChecks",
    lines: [
      '{"op":"add","path":"/state","value":{"profile":{"name":"林工程师","email":"dev@json-render.dev"}}}',
      '{"op":"add","path":"/root","value":"root"}',
      '{"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"申请接入凭证","description":"输入即回写状态，$template 实时插值"},"children":[]}}',
      '{"op":"add","path":"/elements/i1","value":{"type":"Input","props":{"label":"显示名称","name":"name","type":"text","value":{"$bindState":"/profile/name"}}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"i1"}',
      '{"op":"add","path":"/elements/i2","value":{"type":"Input","props":{"label":"通知邮箱","name":"email","type":"email","value":{"$bindState":"/profile/email"}}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"i2"}',
      '{"op":"add","path":"/elements/t","value":{"type":"Text","props":{"text":{"$template":"将以 ${/profile/name}（${/profile/email}）身份创建密钥"},"variant":"muted"}}}',
      '{"op":"add","path":"/elements/root/children/-","value":"t"}',
    ],
  },
];

const FORGE_ICONS: Record<string, typeof LayoutGrid> = {
  LayoutGrid,
  ToggleLeft,
  ListChecks,
};

/* ------------------------------------------------------------------ */
/* 预览错误边界                                                         */
/* ------------------------------------------------------------------ */

class PreviewBoundary extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="rounded-lg border border-amber/30 bg-amber/10 p-3 font-mono text-[11px] text-amber">
          等待完整 Spec…
        </div>
      );
    }
    return this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* SpecForge：真实的 SpecStream 流式渲染                                */
/* ------------------------------------------------------------------ */

function SpecForge() {
  const registry = useSiteRegistry();
  const [active, setActive] = useState(0);
  const [runId, setRunId] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const [spec, setSpec] = useState<Spec | null>(null);
  const [streaming, setStreaming] = useState(true);
  const [patches, setPatches] = useState(0);
  const autoRef = useRef(true);
  const streamRef = useRef<HTMLDivElement>(null);
  const preset = FORGE_PRESETS[active];

  useEffect(() => {
    setLines([]);
    setSpec(null);
    setStreaming(true);
    setPatches(0);

    const compiler = createSpecStreamCompiler<Spec>();
    let index = 0;
    let nextTimer = 0;

    const interval = window.setInterval(() => {
      const line = preset.lines[index];
      if (!line) {
        window.clearInterval(interval);
        setStreaming(false);
        if (autoRef.current) {
          nextTimer = window.setTimeout(() => {
            setActive((a) => (a + 1) % FORGE_PRESETS.length);
            setRunId((r) => r + 1);
          }, 3600);
        }
        return;
      }
      index += 1;
      const { result } = compiler.push(`${line}\n`);
      setLines((prev) => [...prev, line]);
      setPatches(index);
      const next = result as Spec | undefined;
      // 流式补丁在首个 /root 之后才逐步产生 /elements，
      // 过早交给 Renderer 会因 spec.elements 缺失而崩溃，这里等元素表就绪再渲染。
      if (
        next?.root &&
        next.elements &&
        Object.keys(next.elements).length > 0
      ) {
        setSpec(next);
      }
    }, 440);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(nextTimer);
    };
  }, [active, runId, preset.lines]);

  useEffect(() => {
    const el = streamRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const pick = (i: number) => {
    autoRef.current = false;
    if (i === active) setRunId((r) => r + 1);
    else setActive(i);
  };

  const restart = () => {
    autoRef.current = false;
    setRunId((r) => r + 1);
  };

  return (
    <div className="relative">
      {/* 外层装饰框 */}
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[22px] border border-lime/10 bg-gradient-to-br from-lime/6 via-transparent to-iris/10"
      />
      <div className="jr-panel relative overflow-hidden rounded-2xl shadow-[0_32px_80px_-40px_rgba(0,0,0,0.95)]">
        {/* 标题栏 */}
        <div className="flex h-11 items-center gap-2.5 border-b border-border/80 bg-[#0a0e12]/95 px-3.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
            <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
          </span>
          <span className="font-mono text-[11px] text-[#c3cbc2]">spec.stream</span>
          <span className="hidden font-mono text-[10px] text-[#4f5c68] sm:inline">
            POST /api/generate
          </span>
          <span className="ml-auto flex items-center gap-2">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
              {patches} patches
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em]",
                streaming
                  ? "border-lime/35 bg-lime-soft text-lime"
                  : "border-cyan/30 bg-cyan/10 text-cyan",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  streaming ? "bg-lime jr-pulse" : "bg-cyan",
                )}
              />
              {streaming ? "streaming" : "ready"}
            </span>
          </span>
        </div>

        {/* 场景切换 */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-border/70 bg-surface-2/70 px-3 py-2">
          <span className="mr-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5b6874]">
            场景
          </span>
          {FORGE_PRESETS.map((p, i) => {
            const IconCmp = FORGE_ICONS[p.icon] ?? LayoutGrid;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => pick(i)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[10.5px] transition-colors",
                  i === active
                    ? "bg-lime font-semibold text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <IconCmp className="size-3" />
                {p.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={restart}
            title="重新播放流"
            aria-label="重新播放流"
            className="ml-auto inline-flex size-6.5 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
          >
            <RotateCcw className="size-3" />
          </button>
        </div>

        {/* JSONL 流 */}
        <div className="relative border-b border-border/70 bg-[#06090c]">
          <div className="pointer-events-none absolute left-3.5 top-2 z-10 font-mono text-[9px] uppercase tracking-[0.16em] text-[#4e5a66]">
            jsonl · rfc 6902 patch
          </div>
          <div
            ref={streamRef}
            className="jr-scroll h-[196px] overflow-y-auto px-3.5 pb-3 pt-7 font-mono text-[10px] leading-[1.72] text-[#aeb8c2]"
          >
            {lines.length === 0 && (
              <div className="flex items-center gap-2 text-[#5e6b77]">
                <span className="size-1.5 rounded-full bg-lime jr-pulse" />
                等待第一个 patch…
              </div>
            )}
            {lines.map((line, i) => (
              <div key={i} className="flex gap-2 whitespace-pre-wrap break-all">
                <span className="w-4 shrink-0 select-none text-right text-[#36424e]">
                  {i + 1}
                </span>
                <span className="min-w-0">{highlight(line)}</span>
              </div>
            ))}
            {streaming && lines.length > 0 && (
              <div className="mt-0.5 flex gap-2">
                <span className="w-4 shrink-0 text-right text-[#36424e]">·</span>
                <span className="jr-cursor h-[1.05em] w-[0.45em]" aria-hidden />
              </div>
            )}
          </div>
          {streaming && (
            <div
              aria-hidden
              className="jr-scanline pointer-events-none absolute inset-x-0 top-6 h-14 bg-gradient-to-b from-lime/8 to-transparent"
            />
          )}
        </div>

        {/* 实时预览 */}
        <div className="relative min-h-[178px] overflow-hidden bg-[#090d11] p-4">
          <div className="pointer-events-none absolute inset-0 jr-dot-bg opacity-30" />
          <div className="pointer-events-none absolute right-3.5 top-2.5 z-10 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#5c6975]">
            <span className="size-1.5 rounded-full bg-lime jr-pulse" />
            live render · 0.24
          </div>
          <div className="relative pt-3">
            <PreviewBoundary key={`${active}-${runId}`}>
              {spec?.root ? (
                <JSONUIProvider
                  key={`${active}-${runId}`}
                  registry={registry}
                  initialState={spec.state ?? {}}
                >
                  <Renderer spec={spec} registry={registry} loading={streaming} />
                </JSONUIProvider>
              ) : (
                <div className="flex h-[130px] items-center justify-center">
                  <div className="w-full max-w-[260px] space-y-2.5">
                    <div className="h-3 w-1/3 rounded bg-surface-2" />
                    <div className="jr-shimmer h-9 w-full rounded-lg bg-surface-2" />
                    <div className="h-2 w-2/3 rounded bg-surface-2" />
                  </div>
                </div>
              )}
            </PreviewBoundary>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] text-[#5e6b76]">
        <span>真实 createSpecStreamCompiler() 驱动 · 非录屏</span>
        <span className="hidden sm:inline">Renderer / shadcn</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

export function HeroSection({
  version,
  githubUrl,
}: {
  version: string;
  githubUrl: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-28 sm:pt-32"
    >
      <div aria-hidden className="jr-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 size-[480px] rounded-full bg-lime/8 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 size-[420px] rounded-full bg-iris/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-12 pb-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-10">
          {/* 左侧文案 */}
          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-lime">
                <span className="size-1.5 rounded-full bg-lime jr-pulse" />
                Vercel Labs · Generative UI
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                官方中文站
                <span className="text-lime">v{version}</span>
              </span>
            </div>

            <h1 className="text-balance text-[52px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[68px] xl:text-[80px]">
              提示词进，
              <br />
              <span className="jr-text-gradient">界面长出来。</span>
            </h1>

            <p className="mt-6 max-w-[560px] text-pretty text-[15.5px] leading-[1.78] text-[#a9b3bc] sm:text-[16.5px]">
              json-render 是面向大语言模型的{" "}
              <span className="text-foreground">生成式 UI 框架</span>。AI
              只能在你定义的目录（Catalog）内输出 JSON Spec，由 SpecStream
              随生成实时渲染——安全、可预期，原生落到 Web、移动端、文档、终端与消息平台。
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#docs"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-lime px-5 text-[14px] font-semibold text-primary-foreground shadow-[0_0_32px_-8px_rgba(200,247,81,0.55)] transition-all hover:bg-lime-bright hover:shadow-[0_0_40px_-8px_rgba(200,247,81,0.7)] active:scale-[0.98]"
              >
                阅读完整文档
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#playground"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface-2/80 px-5 text-[14px] font-medium text-secondary-foreground transition-colors hover:border-lime/40 hover:text-lime"
              >
                <Play className="size-3.5" />
                在线演练场
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-transparent px-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubMark className="size-4" />
                GitHub 上游源码
              </a>
            </div>

            {/* 安装命令 */}
            <div className="mt-7 flex w-full max-w-[560px] items-center gap-2 rounded-lg border border-border bg-[#080b0e] p-1 pl-3.5">
              <span className="font-mono text-xs text-lime">$</span>
              <code className="jr-scroll min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2 font-mono text-[11.5px] text-[#c8d0c8]">
                {INSTALL_CMD}
              </code>
              <button
                type="button"
                onClick={copy}
                aria-label="复制安装命令"
                className="inline-flex h-8 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime"
              >
                {copied ? (
                  <Check className="size-3.5 text-lime" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-[#67737e]">
              <span>Apache-2.0 开源</span>
              <span aria-hidden>·</span>
              <span>React / Vue / Svelte / Solid 同构</span>
              <span aria-hidden>·</span>
              <span>RSC / TUI / MCP 全支持</span>
            </div>
          </div>

          {/* 右侧 SpecForge */}
          <div className="min-w-0 lg:pl-2">
            <SpecForge />
          </div>
        </div>

        {/* 数据条 */}
        <div className="grid grid-cols-2 border-t border-border/70 sm:grid-cols-5">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={cn(
                "flex flex-col gap-1 px-1 py-5 sm:px-5",
                i !== 0 && "sm:border-l sm:border-border/60",
                i % 2 === 1 && "border-l border-border/60 sm:border-l",
                i === 4 && "col-span-2 sm:col-span-1",
              )}
            >
              <span className="font-mono text-[26px] font-semibold leading-none tracking-tight text-foreground">
                {m.value}
              </span>
              <span className="text-[11.5px] text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
