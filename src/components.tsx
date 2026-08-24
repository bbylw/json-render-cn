import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Bug,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clapperboard,
  Code,
  Component,
  Copy,
  Cpu,
  Eye,
  FileCode,
  FileJson,
  FileText,
  FolderGit2,
  Github,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  MessageSquareText,
  MousePointerClick,
  Orbit,
  Package,
  PanelTop,
  Play,
  Rocket,
  Search,
  Share2,
  Shield,
  Sliders,
  Smartphone,
  Sparkles,
  SquareTerminal,
  Terminal,
  Triangle,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { BaseComponentProps } from "@json-render/react";

/**
 * Terminal-Engineering 视觉层。
 * 设计语言：暖黑底 + 单一橙色强调（#d97757）+ JetBrains Mono 等宽身份
 * + 终端窗口隐喻 —— 呼应「JSON 驱动 UI」的产品本质。
 */

/** 极简 className 合并 */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** stagger 进场包装（GPU only，尊重 prefers-reduced-motion） */
function rise(children: ReactNode, index: number) {
  return (
    <div key={index} className="jr-rise" style={{ "--d": index } as CSSProperties}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 图标                                                                 */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, LucideIcon> = {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Bug,
  Check,
  CheckCircle2,
  Circle,
  Clapperboard,
  Code,
  Component,
  Copy,
  Cpu,
  Eye,
  FileCode,
  FileJson,
  FileText,
  FolderGit2,
  Github,
  Globe,
  HelpCircle,
  Image: ImageIcon,
  Info,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  MessageSquareText,
  MousePointerClick,
  Orbit,
  Package,
  PanelTop,
  Play,
  Rocket,
  Search,
  Share2,
  Shield,
  Sliders,
  Smartphone,
  Sparkles,
  SquareTerminal,
  Terminal,
  Triangle,
  Waves,
  Zap,
};

type IconProps = {
  name: string;
  size: "sm" | "md" | "lg" | "xl" | null;
  tone: "default" | "accent" | "muted" | null;
};

export function Icon({ props }: { props: IconProps }) {
  const Cmp = iconMap[props.name] ?? Circle;
  const sizeCls =
    { sm: "size-3.5", md: "size-[18px]", lg: "size-6", xl: "size-7" }[
      props.size ?? "md"
    ] ?? "size-[18px]";
  const toneCls =
    { default: "text-foreground", accent: "text-jr", muted: "text-muted-foreground" }[
      props.tone ?? "default"
    ] ?? "text-foreground";
  return <Cmp className={cn(sizeCls, toneCls)} aria-hidden />;
}

/* ------------------------------------------------------------------ */
/* 代码块：终端窗口 + 暖色语法高亮（4 色收敛）                            */
/* ------------------------------------------------------------------ */

const KEYWORDS = new Set([
  "import", "from", "export", "const", "let", "var", "function", "return",
  "type", "interface", "async", "await", "new", "if", "else", "for", "of",
  "in", "true", "false", "null", "undefined", "as", "default", "extends",
  "this", "class", "catch", "try", "while",
]);

/** 暖色终端风 tokenizer：注释 / 字符串 / 数字 / 关键字 / 函数 / 类型 */
export function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let key = 0;
  const re =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) nodes.push(code.slice(last, m.index));
    const [text, comment, str, num, ident] = m;
    if (comment) {
      nodes.push(
        <span key={key++} className="italic text-[#6b675c]">{text}</span>
      );
    } else if (str) {
      nodes.push(
        <span key={key++} className="text-[#a8b98a]">{text}</span>
      );
    } else if (num) {
      nodes.push(
        <span key={key++} className="text-[#d6c28f]">{text}</span>
      );
    } else if (ident) {
      const next = code[m.index + text.length];
      if (KEYWORDS.has(text)) {
        nodes.push(
          <span key={key++} className="font-medium text-jr">{text}</span>
        );
      } else if (next === "(") {
        nodes.push(
          <span key={key++} className="text-[#e0a878]">{text}</span>
        );
      } else if (/^[A-Z]/.test(text)) {
        nodes.push(
          <span key={key++} className="text-[#d6c28f]">{text}</span>
        );
      } else {
        nodes.push(text);
      }
    }
    last = m.index + text.length;
  }
  if (last < code.length) nodes.push(code.slice(last));
  return nodes;
}

type CodeBlockProps = {
  code: string;
  lang: "bash" | "ts" | "tsx" | "json" | "text" | null;
  title: string | null;
};

export function CodeBlock({ props }: { props: CodeBlockProps }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 剪贴板不可用时忽略 */
    }
  };
  const showPrompt = props.lang === "bash";
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-[#151513] transition-all hover:border-jr/30 hover:shadow-lg hover:shadow-black/40">
      <div className="flex items-center gap-2.5 border-b border-border/60 bg-[#181816]/70 px-4 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f56]/70 transition-opacity group-hover:opacity-100" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]/70 transition-opacity group-hover:opacity-100" />
          <span className="size-2.5 rounded-full bg-[#27c93f]/70 transition-opacity group-hover:opacity-100" />
        </span>
        <span className="truncate font-mono text-[11px] tracking-wide text-muted-foreground">
          {props.title ?? "terminal"}
        </span>
      </div>
      <button
        onClick={copy}
        aria-label="复制代码"
        className="absolute right-2.5 top-1.5 z-10 flex h-7 items-center gap-1.5 rounded-md border border-border bg-[#1c1c19] px-2 text-zinc-400 opacity-0 transition-all hover:border-jr/40 hover:text-jr focus-visible:opacity-100 group-hover:opacity-100"
      >
        {copied ? (
          <>
            <Check className="size-3 text-jr" />
            <span className="font-mono text-[10px] font-medium text-jr">已复制</span>
          </>
        ) : (
          <>
            <Copy className="size-3" />
            <span className="font-mono text-[10px] text-zinc-500 group-hover:text-zinc-400">复制</span>
          </>
        )}
      </button>
      <pre className="jr-scroll overflow-x-auto p-4 text-left font-mono text-[12.5px] leading-[1.75] text-[#d8d6cf]">
        <code>
          {highlight(props.code)}
          {showPrompt && <span className="jr-cursor ml-1" aria-hidden />}
        </code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 布局                                                                 */
/* ------------------------------------------------------------------ */

type StackProps = BaseComponentProps<{
  direction: "horizontal" | "vertical" | null;
  gap: "none" | "sm" | "md" | "lg" | "xl" | null;
  align: "start" | "center" | "end" | null;
  justify: "start" | "center" | "end" | "between" | "around" | null;
  stagger: boolean | null;
}>;

/** 自定义 Stack（覆盖 shadcn 默认）：支持 stagger 进场 */
export function Stack({ props, children }: StackProps) {
  const dir = (props.direction ?? "vertical") === "horizontal" ? "flex-row" : "flex-col";
  const gapCls =
    { none: "gap-0", sm: "gap-2", md: "gap-4", lg: "gap-6", xl: "gap-10" }[
      props.gap ?? "md"
    ] ?? "gap-4";
  const alignCls =
    ({
      start: "items-start",
      center: "items-center",
      end: "items-end",
    } as Record<string, string>)[props.align ?? ""] ?? "";
  const justifyCls =
    ({
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
    } as Record<string, string>)[props.justify ?? ""] ?? "";

  const items = props.stagger
    ? Array.isArray(children)
      ? children.map((c, i) => rise(c, i))
      : children
    : children;

  return (
    <div className={cn("flex", dir, gapCls, alignCls, justifyCls)}>{items}</div>
  );
}

type NavBarProps = BaseComponentProps<{ version: string; githubUrl: string }>;

export function NavBar({ props, children }: NavBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-md bg-jr font-mono text-[11px] font-bold text-primary-foreground transition-transform group-hover:scale-105">
            {"{}"}
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">
            json-render
          </span>
          <span className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            v{props.version}
          </span>
        </a>
        <nav className="jr-nav hidden items-center gap-6 lg:flex">
          {children}
        </nav>
        <a
          href={props.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 font-mono text-xs text-secondary-foreground transition-all hover:border-jr/40 hover:text-jr active:scale-[0.97]"
        >
          <Github className="size-3.5" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
}

type SectionProps = BaseComponentProps<{
  id: string | null;
  hero: boolean | null;
  index: string | null;
}>;

export function Section({ props, children }: SectionProps) {
  const hero = !!props.hero;
  return (
    <section
      id={props.id ?? undefined}
      className={cn(
        "relative scroll-mt-16",
        hero
          ? "overflow-hidden pb-20 pt-32 sm:pt-40"
          : "border-t border-border/50 py-20 sm:py-24"
      )}
    >
      {hero && (
        <div aria-hidden className="jr-grid-bg pointer-events-none absolute inset-0" />
      )}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {!hero && props.index && (
          <div className="mb-12 flex items-center gap-4" aria-hidden>
            <span className="jr-mono-label">{props.index}</span>
            <span className="h-px flex-1 bg-linear-to-r from-border to-transparent" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

type SectionTitleProps = BaseComponentProps<{ text: string }>;

export function SectionTitle({ props }: SectionTitleProps) {
  return (
    <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
      {props.text}
    </h2>
  );
}

type LeadProps = BaseComponentProps<{ text: string }>;

export function Lead({ props }: LeadProps) {
  return (
    <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
      {props.text}
    </p>
  );
}

type ResponsiveGridProps = BaseComponentProps<{
  cols: "2" | "3" | "4" | "bento" | null;
  stagger: boolean | null;
}>;

export function ResponsiveGrid({ props, children }: ResponsiveGridProps) {
  const cols = props.cols ?? "3";
  const stagger = !!props.stagger;
  const base = "grid grid-cols-1 gap-4";

  let items: ReactNode = children;
  let cls: string;

  if (cols === "bento") {
    /* 不对称 bento：首项跨 2 列，其余单列（3×2 恰好填满） */
    cls = cn(base, "sm:grid-cols-2 lg:grid-cols-3");
    items = Array.isArray(children)
      ? children.map((c, i) => (
          <div
            key={i}
            className={cn(i === 0 && "sm:col-span-2", stagger && "jr-rise")}
            style={stagger ? ({ "--d": i } as CSSProperties) : undefined}
          >
            {c}
          </div>
        ))
      : children;
  } else {
    cls =
      {
        "2": cn(base, "sm:grid-cols-2"),
        "3": cn(base, "sm:grid-cols-2 lg:grid-cols-3"),
        "4": cn(base, "sm:grid-cols-2 lg:grid-cols-4"),
      }[cols] ?? cn(base, "sm:grid-cols-2 lg:grid-cols-3");
    items = Array.isArray(children)
      ? children.map((c, i) => rise(c, i))
      : children;
  }

  return <div className={cls}>{items}</div>;
}

export function ScrollX({
  children,
}: BaseComponentProps<Record<string, unknown>>) {
  return <div className="jr-scroll overflow-x-auto pb-1">{children}</div>;
}

/* ------------------------------------------------------------------ */
/* 徽章：代码注释风格（覆盖 shadcn Badge）                                */
/* ------------------------------------------------------------------ */

type BadgeProps = BaseComponentProps<{
  text: string | null;
  variant: string | null;
}>;

export function Badge({ props }: BadgeProps) {
  return (
    <span className="font-mono text-xs tracking-wide text-muted-foreground">
      <span className="text-jr">// </span>
      {props.text}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 首屏                                                                 */
/* ------------------------------------------------------------------ */

type HeroTitleProps = BaseComponentProps<{ line: string; highlight: string | null }>;

export function HeroTitle({ props }: HeroTitleProps) {
  return (
    <h1 className="text-balance text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-[4.25rem]">
      {props.line}
      {props.highlight != null && (
        <span className="mt-1 block jr-text-gradient">{props.highlight}</span>
      )}
    </h1>
  );
}

type HeroBadgeProps = BaseComponentProps<{ text: string }>;

export function HeroBadge({ props }: HeroBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 font-mono text-xs text-zinc-300 shadow-sm backdrop-blur transition-colors hover:border-jr/40">
      <span className="size-1.5 rounded-full bg-jr animate-pulse" />
      <span className="font-semibold text-jr">$</span>
      <span>{props.text}</span>
      <span className="jr-cursor h-[0.9em]! w-[0.45em]!" aria-hidden />
    </span>
  );
}

type StatProps = BaseComponentProps<{ value: string; label: string }>;

export function Stat({ props }: StatProps) {
  return (
    <div className="group flex flex-col gap-1 border-l-2 border-jr/40 pl-4 transition-colors hover:border-jr">
      <span className="font-mono text-2xl font-bold tracking-tight text-foreground transition-transform group-hover:translate-x-0.5">
        {props.value}
      </span>
      <span className="text-xs text-muted-foreground">{props.label}</span>
    </div>
  );
}

type ButtonLinkProps = BaseComponentProps<{
  label: string;
  href: string;
  variant: "primary" | "secondary" | null;
  external: boolean | null;
}>;

export function ButtonLink({ props }: ButtonLinkProps) {
  const primary = (props.variant ?? "primary") === "primary";
  return (
    <a
      href={props.href}
      {...(props.external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 font-mono text-sm font-semibold transition-all active:scale-[0.97]",
        primary
          ? "bg-jr text-primary-foreground shadow-[0_0_20px_rgba(217,119,87,0.25)] hover:bg-jr-bright hover:shadow-[0_0_28px_rgba(217,119,87,0.4)] hover:-translate-y-0.5"
          : "border border-border bg-card/40 text-secondary-foreground hover:border-jr/40 hover:bg-card hover:text-jr hover:-translate-y-0.5"
      )}
    >
      {props.label}
      {props.external && <ArrowUpRight className="size-4" />}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* 内容卡片                                                             */
/* ------------------------------------------------------------------ */

type FeatureCardProps = BaseComponentProps<{
  icon: string;
  title: string;
  description: string;
}>;

export function FeatureCard({ props }: FeatureCardProps) {
  return (
    <div className="jr-card h-full overflow-hidden rounded-xl border border-border bg-card p-6">
      <div className="relative mb-4 flex size-10 items-center justify-center rounded-lg border border-jr/25 bg-jr-soft">
        <Icon props={{ name: props.icon, size: "md", tone: "accent" }} />
      </div>
      <h3 className="relative mb-1.5 text-base font-semibold tracking-tight">
        {props.title}
      </h3>
      <p className="relative text-sm leading-relaxed text-muted-foreground">
        {props.description}
      </p>
    </div>
  );
}

type StepCardProps = BaseComponentProps<{
  step: number;
  icon: string;
  title: string;
  description: string;
}>;

export function StepCard({ props }: StepCardProps) {
  return (
    <div className="group relative h-full border-l-2 border-border pl-5 transition-colors hover:border-jr">
      <span className="jr-mono-label block">
        step {String(props.step).padStart(2, "0")}
      </span>
      <div className="relative mb-4 mt-3 flex size-10 items-center justify-center rounded-lg border border-jr/25 bg-jr-soft">
        <Icon props={{ name: props.icon, size: "md", tone: "accent" }} />
      </div>
      <h3 className="mb-1.5 text-base font-semibold tracking-tight">
        {props.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {props.description}
      </p>
    </div>
  );
}

type RendererCardProps = BaseComponentProps<{
  icon: string;
  title: string;
  description: string;
  tag: string | null;
}>;

export function RendererCard({ props }: RendererCardProps) {
  return (
    <div className="group flex h-full items-start gap-3 rounded-lg p-3.5 transition-colors hover:bg-card">
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary transition-colors group-hover:border-jr/30">
        <Icon props={{ name: props.icon, size: "sm", tone: "accent" }} />
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <h3 className="truncate font-mono text-[13px] font-semibold tracking-tight">
            {props.title}
          </h3>
          {props.tag && (
            <span className="shrink-0 rounded-sm border border-border bg-secondary px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {props.tag}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {props.description}
        </p>
      </div>
    </div>
  );
}

type CodeFeatureCardProps = BaseComponentProps<{
  icon: string;
  title: string;
  description: string;
  code: string;
  lang: "bash" | "ts" | "tsx" | "json" | "text" | null;
}>;

export function CodeFeatureCard({ props }: CodeFeatureCardProps) {
  return (
    <div className="jr-card grid items-start gap-6 rounded-xl border border-border bg-card p-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:p-7">
      <div className="relative">
        <div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-jr/25 bg-jr-soft">
          <Icon props={{ name: props.icon, size: "md", tone: "accent" }} />
        </div>
        <h3 className="mb-2 text-lg font-semibold tracking-tight">
          {props.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {props.description}
        </p>
      </div>
      <div className="relative min-w-0">
        <CodeBlock props={{ code: props.code, lang: props.lang ?? "ts", title: null }} />
      </div>
    </div>
  );
}

type QuickStepProps = BaseComponentProps<{
  step: number;
  title: string;
  description: string;
  code: string;
  lang: "bash" | "ts" | "tsx" | "json" | "text" | null;
}>;

export function QuickStep({ props }: QuickStepProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center">
      <div className="flex gap-4 lg:block">
        <span className="jr-mono-label flex size-9 shrink-0 items-center justify-center rounded-md border border-jr/30 bg-jr-soft font-mono text-sm font-bold text-jr lg:mb-4">
          {String(props.step).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-semibold tracking-tight lg:mb-2 lg:text-lg">
            {props.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {props.description}
          </p>
        </div>
      </div>
      <CodeBlock props={{ code: props.code, lang: props.lang ?? "tsx", title: null }} />
    </div>
  );
}

type FlowDiagramProps = BaseComponentProps<{
  nodes: Array<{ label: string; icon: string | null }>;
}>;

export function FlowDiagram({ props, children }: FlowDiagramProps) {
  const nodes = props.nodes ?? [];
  return (
    <div className="flex flex-col items-start gap-8">
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {nodes.map((n, i) => (
          <Fragment key={`${n.label}-${i}`}>
            <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-2 font-mono text-[13px] shadow-sm">
              {n.icon && (
                <Icon props={{ name: n.icon, size: "sm", tone: "accent" }} />
              )}
              {n.label}
            </div>
            {i < nodes.length - 1 && (
              <span className="font-mono text-sm text-jr" aria-hidden>
                {"->"}
              </span>
            )}
          </Fragment>
        ))}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 新增：DocCallout 文档提示卡片                                        */
/* ------------------------------------------------------------------ */

type DocCalloutProps = {
  props: {
    type?: "note" | "tip" | "important" | "warning" | null;
    title?: string | null;
    message: string;
  };
};

export function DocCallout({ props }: DocCalloutProps) {
  const type = props.type ?? "note";
  const iconConfig = {
    note: { icon: "Info", color: "text-blue-400 border-blue-500/20 bg-blue-500/10", defaultTitle: "提示 (Note)" },
    tip: { icon: "Lightbulb", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10", defaultTitle: "技巧 (Tip)" },
    important: { icon: "AlertCircle", color: "text-amber-400 border-amber-500/20 bg-amber-500/10", defaultTitle: "重要 (Important)" },
    warning: { icon: "AlertTriangle", color: "text-rose-400 border-rose-500/20 bg-rose-500/10", defaultTitle: "注意 (Warning)" },
  }[type];

  return (
    <div className={cn("my-4 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed", iconConfig.color)}>
      <div className="mt-0.5 shrink-0">
        <Icon props={{ name: iconConfig.icon, size: "sm", tone: "default" }} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 font-mono text-xs font-bold tracking-wide uppercase">
          {props.title ?? iconConfig.defaultTitle}
        </div>
        <div className="text-zinc-300">{props.message}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 新增：ApiTable 结构化参数/方法表                                      */
/* ------------------------------------------------------------------ */

type ApiTableProps = {
  props: {
    columns?: string[];
    rows?: string[][];
  };
};

export function ApiTable({ props }: ApiTableProps) {
  const columns = props.columns ?? [];
  const rows = props.rows ?? [];

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border bg-[#151513]">
      <div className="jr-scroll overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border/80 bg-secondary/60 text-muted-foreground">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="whitespace-nowrap px-4 py-3 font-mono font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40 font-mono text-zinc-300">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="transition-colors hover:bg-card/40">
                {row.map((cell, cIdx) => {
                  const isFirst = cIdx === 0;
                  const isCode = cell.startsWith("`") && cell.endsWith("`");
                  const content = isCode ? cell.slice(1, -1) : cell;
                  return (
                    <td key={cIdx} className={cn("px-4 py-3 leading-relaxed", isFirst && "font-semibold text-jr")}>
                      {isCode ? (
                        <code className="rounded bg-secondary/80 px-1.5 py-0.5 text-[#d8d6cf]">
                          {content}
                        </code>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 新增：DocsExplorer 交互式全景文档中心 (涵盖官方全量文档内容)               */
/* ------------------------------------------------------------------ */

type DocTopic = {
  id: string;
  badge: string;
  icon: string;
  title: string;
  desc: string;
  sections: Array<{
    heading: string;
    subheading?: string;
    text?: string;
    code?: {
      title?: string;
      lang: "bash" | "ts" | "tsx" | "json" | "text";
      code: string;
    };
    table?: {
      columns: string[];
      rows: string[][];
    };
    callout?: {
      type: "note" | "tip" | "important" | "warning";
      title?: string | null;
      message: string;
    };
  }>;
};

const DOC_TOPICS: DocTopic[] = [
  {
    id: "getting-started",
    badge: "01. 起步",
    icon: "Rocket",
    title: "什么是 Generative UI 与核心架构",
    desc: "生成式 UI 让 AI 根据提示词动态生成界面结构，同时将大模型约束在开发者预定义的组件目录内，兼备创造力与绝对安全。",
    sections: [
      {
        heading: "Generative UI vs 传统模式 vs 裸代码生成",
        text: "传统固定 UI 中，布局是写死的，AI 只能填写文本内容；而让大模型直接生成并运行原生 JavaScript 代码又极易引发 XSS、语法崩溃与不可控幻觉。\n\njson-render 采取「安全护栏目录 + 声明式 JSON Spec + 原生安全渲染器」三位一体架构：AI 在 Catalog 的边界内自由组合布局与参数，输出每次都严格受控。",
        callout: {
          type: "important",
          title: "核心安全保证",
          message: "json-render 不会在客户端使用 eval 或注入不受信任的 script 脚本。所有 UI 元素均由宿主工程预先注册的组件原生渲染。",
        },
      },
      {
        heading: "完整安装指南",
        text: "json-render 遵循极简模块化设计，可以根据目标技术栈自由选择安装：",
        code: {
          title: "npm / bun / pnpm",
          lang: "bash",
          code: `# 核心库与 React 渲染器
npm install @json-render/core @json-render/react

# 官方预设 36 个 shadcn/ui 组件库（推荐）
npm install @json-render/shadcn

# 或 Vue 3 / Svelte 5 / SolidJS
npm install @json-render/vue # 或 @json-render/svelte @json-render/solid

# 或移动端 React Native / 全栈 Next.js
npm install @json-render/react-native # 或 @json-render/next`,
        },
      },
      {
        heading: "三步跑通最小示例",
        text: "通过定义目录（Catalog）、建立注册表（Registry）并调用 Renderer 即可完成渲染：",
        code: {
          title: "minimal-example.tsx",
          lang: "tsx",
          code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { defineRegistry, Renderer } from "@json-render/react";
import { z } from "zod";

// 1. 定义护栏目录
const catalog = defineCatalog(schema, {
  components: {
    Card: { props: z.object({ title: z.string() }) },
    Text: { props: z.object({ content: z.string() }) },
  },
});

// 2. 映射组件实现
const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => <div className="border p-4 rounded-lg"><h3>{props.title}</h3>{children}</div>,
    Text: ({ props }) => <p className="text-zinc-400">{props.content}</p>,
  },
});

// 3. 渲染 JSON Spec
export function App() {
  const spec = {
    root: "card-1",
    elements: {
      "card-1": { type: "Card", props: { title: "Hello json-render" }, children: ["txt-1"] },
      "txt-1": { type: "Text", props: { content: "这是由 JSON Spec 驱动的原生界面" } },
    },
  };
  return <Renderer spec={spec} registry={registry} />;
}`,
        },
      },
    ],
  },
  {
    id: "specs-flat-tree",
    badge: "02. 规范",
    icon: "FileJson",
    title: "Spec 数据结构与扁平树 (Flat Tree)",
    desc: "深入解析 json-render 的 JSON Spec 格式，了解为何采用扁平字典结构以及它在流式渲染中的巨大优势。",
    sections: [
      {
        heading: "扁平元素树结构 (Flat Elements Map)",
        text: "不同于传统的深层嵌套 AST 结构，json-render 采用以元素 ID 为键的扁平 Map 存储所有 UI 节点，通过 children 数组建立父子关联：",
        code: {
          title: "spec-structure.json",
          lang: "json",
          code: `{
  "root": "dashboard",
  "elements": {
    "dashboard": {
      "type": "Stack",
      "props": { "direction": "vertical", "gap": "md" },
      "children": ["header-card", "metric-grid"]
    },
    "header-card": {
      "type": "Card",
      "props": { "title": "系统运行指标" },
      "children": []
    },
    "metric-grid": {
      "type": "ResponsiveGrid",
      "props": { "cols": "2" },
      "children": []
    }
  },
  "state": {
    "user": { "name": "Admin" }
  }
}`,
        },
      },
      {
        heading: "为什么扁平树优于嵌套树？",
        text: "1. **流式追加（O(1) Patch）**：大模型生成新组件时，只需向 elements 字典追加一个 key 并更新父节点的 children，不需要重新传输或重写整棵深层嵌套树。\n2. **精准响应式局部重绘**：单个节点属性变化不会触发全量深度 diff。\n3. **易于序列化与 JSON Patch (RFC 6902)**：天然兼容标准的 JSON 指针与分块更新协议。",
        callout: {
          type: "tip",
          title: "状态解耦",
          message: "Spec 可以包含一个可选的 state 根字段作为初始状态模型，也可以在运行时由 StateProvider 或外部 Store（如 Zustand/Redux）独立注入。",
        },
      },
    ],
  },
  {
    id: "catalog-guardrails",
    badge: "03. 目录",
    icon: "Shield",
    title: "Catalog 组件目录、Zod 校验与 Prompt 编译",
    desc: "Catalog 是开发者授予 AI 的「工具箱」。通过 Zod 强类型校验 props，并自动生成高质量的 System Prompt。",
    sections: [
      {
        heading: "使用 defineCatalog 声明组件与动作",
        text: "通过 `defineCatalog` 可以声明组件类型、Props Schema、插槽（slots）以及动作行为（actions）：",
        code: {
          title: "catalog.ts",
          lang: "ts",
          code: `import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "destructive"]).nullable(),
        disabled: z.boolean().nullable(),
      }),
      description: "用于触发操作或跳转的交互按钮",
    },
    MetricCard: {
      props: z.object({
        title: z.string(),
        value: z.union([z.string(), z.number()]),
        trend: z.enum(["up", "down", "neutral"]).nullable(),
      }),
      description: "指标概览卡片，用于展示关键数据",
    },
  },
  actions: {
    export_csv: { description: "导出当前表格为 CSV 格式文件" },
    refresh_metrics: { description: "重新拉取服务器最新监控数据" },
  },
});`,
        },
      },
      {
        heading: "自动编译 System Prompt：catalog.prompt()",
        text: "开发者无需手写繁杂脆弱的 Prompt 规则。直接调用 `catalog.prompt()` 即可生成严格格式化的 LLM 系统提示词，包含所有可用组件签名、字段要求及动作指令：",
        code: {
          title: "generate-prompt.ts",
          lang: "ts",
          code: `// 在服务端 API 路由中
const systemPrompt = catalog.prompt();

// LLM 能够精确获知：
// - 只能使用 Catalog 声明的组件
// - 必须以 JSONL / SpecStream 输出 RFC 6902 补丁
// - props 必须符合 Zod 校验规则`,
        },
      },
    ],
  },
  {
    id: "data-binding-expressions",
    badge: "04. 数据绑定",
    icon: "Braces",
    title: "JSON Pointer 路径与 8 大表达式全景详解",
    desc: "json-render 包含完整的动态数据绑定体系，基于 RFC 6901 JSON 指针，支持状态读取、双向绑定、条件分支与字符串插值。",
    sections: [
      {
        heading: "JSON Pointer (RFC 6901) 寻址规则",
        text: "所有状态路径均以斜杠 `/` 开头，支持深层嵌套对象与数组索引检索：\n\n- `/user/name` -> 读取 `state.user.name`\n- `/items/0/title` -> 读取 `state.items[0].title`\n- `/dashboard/metrics/growth` -> 读取 `state.dashboard.metrics.growth`",
      },
      {
        heading: "8 大表达式类型参考表",
        text: "在 Spec 的 props 内部，可将属性值设置为如下任一表达式对象：",
        table: {
          columns: ["表达式", "语法示例", "适用场景", "说明"],
          rows: [
            ["$state", '{"$state": "/user/name"}', "任意组件属性", "从状态模型单向读取数值"],
            ["$bindState", '{"$bindState": "/form/email"}', "表单组件 (Input, Switch)", "双向绑定：自动读取并同步用户输入回写状态"],
            ["$item", '{"$item": "price"}', "repeat 循环项内部", "读取当前循环列表项中的具体字段"],
            ["$bindItem", '{"$bindItem": "done"}', "repeat 列表项内表单", "双向绑定当前循环列表项中的具体字段"],
            ["$index", '{"$index": true}', "repeat 循环项内部", "获取当前列表循环的数字索引 (0, 1, 2...)"],
            ["$cond", '{"$cond": {"$state": "/isVip"}, "$then": "尊贵会员", "$else": "普通用户"}', "任意组件属性", "条件分支求值：根据条件真假返回不同属性值"],
            ["$template", '{"$template": "欢迎，${/user/name}！"}', "文本类属性 (title, label)", "模板字符串插值：动态将状态拼接入文案"],
            ["$computed", '{"$computed": "formatCurrency", "args": {"val": {"$state": "/total"}}}', "复杂计算", "调用在 registry 中注册的自定义计算函数"],
          ],
        },
      },
      {
        heading: "实战代码：表达式综合应用",
        text: "展示 $template 插值与 $cond 条件属性的组合：",
        code: {
          title: "expression-demo.json",
          lang: "json",
          code: `{
  "type": "Card",
  "props": {
    "title": { "$template": "\${/user/role} 仪表盘：\${/user/name}" },
    "variant": {
      "$cond": { "$state": "/user/isOnline" },
      "$then": "success",
      "$else": "secondary"
    }
  }
}`,
        },
      },
    ],
  },
  {
    id: "visibility-watchers",
    badge: "05. 可见性与监听",
    icon: "Eye",
    title: "条件可见性 (Visibility) 与状态监听器 (Watchers)",
    desc: "使用 visible 实现微前端组件的条件显隐，使用 watch 监听状态变更并触发级联动作。",
    sections: [
      {
        heading: "Visible 条件可见性与操作符",
        text: "组件的 `visible` 字段可配置单个条件或条件数组（AND 关系）。支持多种比较操作符：",
        table: {
          columns: ["操作符", "示例", "说明"],
          rows: [
            ["直接求值", '{"$state": "/form/notify"}', "状态为真值（truthy）时可见"],
            ["eq (等于)", '{"$state": "/user/role", "eq": "admin"}', "状态值等于目标值时可见"],
            ["ne (不等于)", '{"$state": "/form/status", "ne": "loading"}', "状态值不等于目标值时可见"],
            ["gt / gte", '{"$state": "/cart/total", "gte": 100}', "数值大于或大于等于目标值"],
            ["lt / lte", '{"$state": "/stock/count", "lte": 5}', "数值小于或小于等于目标值"],
            ["in (包含于)", '{"$state": "/user/group", "in": ["beta", "alpha"]}', "状态值存在于指定数组中"],
            ["not (取反)", '{"$state": "/isLocked", "not": true}', "对条件结果取反"],
          ],
        },
      },
      {
        heading: "Watchers 状态监听器与级联动作",
        text: "当特定状态路径发生变动时，`watch` 会在值变化后触发对应动作（如切换省份时自动级联重置并加载城市列表）：",
        code: {
          title: "watch-example.json",
          lang: "json",
          code: `{
  "type": "Select",
  "props": {
    "label": "选择国家/地区",
    "value": { "$bindState": "/form/country" }
  },
  "watch": {
    "/form/country": {
      "action": "onCountryChange",
      "params": { "country": { "$state": "/form/country" } }
    }
  }
}`,
        },
      },
    ],
  },
  {
    id: "streaming-ai-sdk",
    badge: "06. 流式与 AI",
    icon: "Waves",
    title: "SpecStream 流式协议与 Vercel AI SDK 深度集成",
    desc: "专为大语言模型打造的 SpecStream 流式格式（JSONL + RFC 6902 JSON Patch），实现毫秒级首帧呈现与两种生成模式。",
    sections: [
      {
        heading: "SpecStream 传输协议规范",
        text: "SpecStream 是一种基于换行符分隔的 JSONL 流。每一行都是一个 RFC 6902 JSON Patch 补丁操作，客户端编译器逐行应用：",
        code: {
          title: "stream-output.jsonl",
          lang: "json",
          code: `{"op":"add","path":"/root","value":"dashboard"}
{"op":"add","path":"/elements/dashboard","value":{"type":"Stack","props":{"gap":"md"},"children":["card-1"]}}
{"op":"add","path":"/elements/card-1","value":{"type":"Card","props":{"title":"实时收入"},"children":["m-1"]}}
{"op":"add","path":"/elements/m-1","value":{"type":"Metric","props":{"label":"今日GMV","value":"¥ 48,200"}}}`,
        },
      },
      {
        heading: "两种生成模式：Standalone (独立UI) vs Inline (对话内嵌)",
        text: "1. **Standalone 模式**：模型输出纯 JSONL 补丁，整个响应就是 UI Spec（适用于仪表盘生成器、页面搭建器）。\n2. **Inline 模式**：模型正常回复文本，需要展示 UI 时内嵌输出 SpecStream。通过 `pipeJsonRender` 自动将纯文本对话与 UI 补丁分流渲染。",
      },
      {
        heading: "Next.js App Router 完整服务端集成代码",
        text: "使用 Vercel AI SDK 的 `streamText` 实现服务端流式接口：",
        code: {
          title: "app/api/generate/route.ts",
          lang: "ts",
          code: `import { streamText } from "ai";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamText({
    model: "anthropic/claude-3-5-sonnet-latest", // 或 OpenAI / Google Gemini
    system: catalog.prompt(), // 自动包含 Catalog 护栏签名
    prompt,
  });

  return result.toTextStreamResponse();
}`,
        },
      },
      {
        heading: "React 客户端使用 useUIStream 渐进渲染",
        text: "客户端使用 `@json-render/react` 提供的 `useUIStream` Hook 一键连接：",
        code: {
          title: "GenerativeClient.tsx",
          lang: "tsx",
          code: `"use client";
import { useUIStream, Renderer } from "@json-render/react";
import { registry } from "@/lib/registry";

export function GenerativeClient() {
  const { spec, isStreaming, error, send } = useUIStream({
    api: "/api/generate",
  });

  return (
    <div className="space-y-4">
      <button
        onClick={() => send("生成本月营销分析看板")}
        disabled={isStreaming}
        className="px-4 py-2 bg-amber-600 text-white rounded-md"
      >
        {isStreaming ? "正在生成 UI..." : "生成看板"}
      </button>

      {/* 随着分块到达实时局部更新 */}
      <Renderer spec={spec} registry={registry} loading={isStreaming} />
    </div>
  );
}`,
        },
      },
    ],
  },
  {
    id: "renderers-directives",
    badge: "07. 多端与指令",
    icon: "Layers",
    title: "15+ 多端渲染目标、指令库与代码反向导出",
    desc: "从 Web、React Native、SSR 到 PDF、邮件与 3D 场景，同一份 Spec 在任意终端原生落地；搭配 @json-render/directives 快速进行数据格式化。",
    sections: [
      {
        heading: "多端渲染器全景矩阵",
        text: "无论前端技术栈如何演进，统一的 JSON Spec 都能平滑映射到对应运行时：",
        table: {
          columns: ["平台 / 目标", "官方包名", "特性亮点"],
          rows: [
            ["React / Next.js", "@json-render/react / next", "支持 React 19、SSR 流式直出、服务端组件与完整路由"],
            ["Vue 3", "@json-render/vue", "组合式 API、Pinia 状态深度适配"],
            ["Svelte 5", "@json-render/svelte", "基于 Svelte 5 Runes 细粒度响应式系统"],
            ["SolidJS", "@json-render/solid", "无虚拟 DOM，极致细粒度更新性能"],
            ["React Native", "@json-render/react-native", "适配 iOS/Android 原生 UI 组件与移动手势交互"],
            ["React PDF", "@json-render/react-pdf", "将 AI 生成的报表 Spec 实时转出为高质量 PDF"],
            ["React Email", "@json-render/react-email", "导出兼容全平台邮件客户端的 HTML / 纯文本邮件"],
            ["Remotion 视频", "@json-render/remotion", "基于时间轴 Schema 动态渲染 MP4 宣传视频"],
            ["Three.js 3D", "@json-render/react-three-fiber", "3D 场景与 Gaussian Splatting 高斯溅射模型渲染"],
            ["终端 TUI", "@json-render/ink", "在命令行 Terminal 中渲染丰富的交互式终端界面"],
          ],
        },
      },
      {
        heading: "预构建常用指令库：@json-render/directives",
        text: "提供开箱即用的常用数据格式化指令，免去手写 format 函数：\n\n- `$format`：货币、百分比、数字与日期格式化\n- `$math`：基础加减乘除与统计运算\n- `$concat` / `$join`：字符串与数组拼接\n- `$truncate` / `$pluralize`：文本截断与单复数处理\n- `$t`：i18n 多语言本地化文案转换",
      },
      {
        heading: "代码反向导出：@json-render/codegen",
        text: "当用户对 AI 生成的原型界面满意后，可通过 `@json-render/codegen` 将 JSON Spec 反向编译导出为干净、无运行时依赖的标准 JSX / TSX 源码文件，无缝沉淀为生产代码资产。",
      },
    ],
  },
  {
    id: "api-reference",
    badge: "08. API 参考",
    icon: "BookOpen",
    title: "官方核心包与 API 快速查阅手册",
    desc: "覆盖 @json-render/core 与 @json-render/react 的关键导出、函数签名与类型定义。",
    sections: [
      {
        heading: "@json-render/core 核心 API",
        table: {
          columns: ["函数 / 类型", "签名 / 参数", "说明"],
          rows: [
            ["defineCatalog", "(schema, { components, actions })", "定义组件目录、Zod Props Schema 和行为规范"],
            ["catalog.prompt", "() => string", "编译并返回用于大模型的系统提示词 (System Prompt)"],
            ["createSpecStreamCompiler", "() => Compiler", "创建底层 SpecStream 补丁流编译器"],
            ["resolveExpression", "(expr, state)", "在给定状态模型下对单个表达式进行递归求值"],
          ],
        },
      },
      {
        heading: "@json-render/react 核心 API",
        table: {
          columns: ["组件 / Hook", "属性 / 签名", "说明"],
          rows: [
            ["<Renderer />", "spec, registry, loading, fallback", "渲染 Spec 核心组件，支持局部增量重绘与降级处理"],
            ["<JSONUIProvider />", "registry, initialState, store", "整站或局部上下文提供者，管理状态与注册表"],
            ["defineRegistry", "(catalog, { components, actions })", "将 Catalog 规范绑定到具体 React 组件实现"],
            ["useUIStream", "({ api, onFinish, onError })", "客户端连接流式 API 路由并管理实时 Spec 的 Hook"],
            ["createStateStore", "(initialState) => StateStore", "创建响应式外部状态存储（支持受控模式）"],
            ["useStateStore", "() => StateStore", "获取当前上下文绑定的状态存储实例"],
          ],
        },
      },
    ],
  },
];

export function DocsExplorer() {
  const [activeId, setActiveId] = useState(DOC_TOPICS[0].id);
  const activeTopic = DOC_TOPICS.find((t) => t.id === activeId) ?? DOC_TOPICS[0];
  const activeIdx = DOC_TOPICS.findIndex((t) => t.id === activeId);

  const prevTopic = activeIdx > 0 ? DOC_TOPICS[activeIdx - 1] : null;
  const nextTopic = activeIdx < DOC_TOPICS.length - 1 ? DOC_TOPICS[activeIdx + 1] : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#141412] shadow-2xl transition-all hover:border-border/90">
      {/* 顶部标题与控制栏 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
            <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            json-render 中文文档中心 (Docs Explorer)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-md border border-border bg-[#151513] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
            <Icon props={{ name: activeTopic.icon, size: "sm", tone: "accent" }} />
            {activeTopic.badge}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[270px_1fr]">
        {/* 左侧目录标签栏 */}
        <div className="border-b border-border/70 bg-[#161614] p-3 lg:border-b-0 lg:border-r">
          <div className="mb-2 px-3 py-1.5 font-mono text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
            文档章节目录 ({activeIdx + 1}/{DOC_TOPICS.length})
          </div>
          <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {DOC_TOPICS.map((topic) => {
              const isActive = topic.id === activeId;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveId(topic.id)}
                  className={cn(
                    "group flex shrink-0 items-center justify-between rounded-lg px-3 py-2.5 text-left font-mono text-xs transition-all",
                    isActive
                      ? "bg-jr-soft font-semibold text-jr shadow-sm ring-1 ring-jr/30"
                      : "text-zinc-400 hover:bg-secondary/80 hover:text-zinc-200"
                  )}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon props={{ name: topic.icon, size: "sm", tone: isActive ? "accent" : "muted" }} />
                    <span className="truncate">{topic.badge} {topic.title.split("与")[0]}</span>
                  </span>
                  {isActive && <ChevronRight className="hidden size-3.5 shrink-0 text-jr lg:block" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 右侧详细文档阅读区 */}
        <div className="jr-scroll max-h-180 overflow-y-auto p-6 sm:p-8">
          <div className="mb-8 border-b border-border/60 pb-6">
            <span className="font-mono text-xs font-semibold text-jr">
              {activeTopic.badge}
            </span>
            <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              {activeTopic.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {activeTopic.desc}
            </p>
          </div>

          <div className="space-y-8">
            {activeTopic.sections.map((sec, sIdx) => (
              <div key={sIdx} className="space-y-3">
                <h4 className="text-lg font-semibold tracking-tight text-zinc-200">
                  {sec.heading}
                </h4>
                {sec.text && (
                  <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                    {sec.text}
                  </p>
                )}
                {sec.callout && (
                  <DocCallout props={sec.callout} />
                )}
                {sec.table && (
                  <ApiTable props={sec.table} />
                )}
                {sec.code && (
                  <CodeBlock
                    props={{
                      code: sec.code.code,
                      lang: sec.code.lang,
                      title: sec.code.title ?? null,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* 底部翻页栏 */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
            {prevTopic ? (
              <button
                onClick={() => setActiveId(prevTopic.id)}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-jr/40 hover:text-jr"
              >
                <span>{"<-"} 上一章：{prevTopic.badge}</span>
              </button>
            ) : <div />}
            {nextTopic ? (
              <button
                onClick={() => setActiveId(nextTopic.id)}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-jr/40 hover:text-jr"
              >
                <span>下一章：{nextTopic.badge} {"->"}</span>
              </button>
            ) : <div />}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 页脚                                                                 */
/* ------------------------------------------------------------------ */

type FooterProps = BaseComponentProps<{ license: string; githubUrl: string }>;

export function Footer({ props, children }: FooterProps) {
  return (
    <footer className="border-t border-border/50 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-md bg-jr font-mono text-[11px] font-bold text-primary-foreground transition-transform group-hover:scale-105">
              {"{}"}
            </span>
            <span className="font-mono text-[15px] font-semibold tracking-tight">
              json-render
            </span>
          </a>
          {children && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {children}
            </div>
          )}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground">
            apache-2.0 · 本页面由 json-render 从 JSON Spec 渲染
          </p>
          <a
            href={props.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-jr"
          >
            <Github className="size-3.5" />
            {props.githubUrl.replace("https://", "")}
          </a>
        </div>
      </div>
    </footer>
  );
}
