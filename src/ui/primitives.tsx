import { useState, type ReactNode } from "react";
import {
  Activity,
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BadgeCheck,
  Blocks,
  BookOpen,
  Bot,
  Boxes,
  Braces,
  Bug,
  Calculator,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleAlert,
  Clapperboard,
  Clock,
  Code2,
  Command,
  Component,
  Copy,
  Cpu,
  Database,
  Eye,
  FileCode,
  FileJson,
  FileText,
  Film,
  Fingerprint,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Info,
  Layers,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  Mail,
  MessageSquare,
  Monitor,
  MonitorSmartphone,
  Orbit,
  Package,
  PanelTop,
  Play,
  Plug,
  Radio,
  RefreshCw,
  Repeat,
  Rocket,
  RotateCcw,
  ScrollText,
  Search,
  Send,
  Server,
  Shield,
  Sliders,
  Smartphone,
  Sparkles,
  SquareTerminal,
  Star,
  Terminal,
  Triangle,
  TriangleAlert,
  Wallet,
  Wand2,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** 极简 className 合并 */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* 图标                                                                 */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, LucideIcon> = {
  Activity, AppWindow, ArrowRight, ArrowUpRight, Atom, BadgeCheck, Blocks,
  BookOpen, Bot, Boxes, Braces, Bug, Calculator, Check, CheckCheck,
  ChevronLeft, ChevronRight, Circle, CircleAlert, Clapperboard, Clock, Code2,
  Command, Component, Copy, Cpu, Database, Eye, FileCode, FileJson, FileText,
  Film, Fingerprint, GitBranch, Globe, Image: ImageIcon, Info, Layers,
  LayoutGrid, Lightbulb, ListChecks, Mail, MessageSquare, Monitor,
  MonitorSmartphone, Orbit, Package, PanelTop, Play, Plug, Radio, RefreshCw,
  Repeat, Rocket, RotateCcw, ScrollText, Search, Send, Server, Shield, Sliders,
  Smartphone, Sparkles, SquareTerminal, Star, Terminal, Triangle, TriangleAlert,
  Wallet, Wand2, Workflow, X, Zap,
};

export function Icon({
  name,
  className,
  size = "md",
}: {
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const Cmp = iconMap[name] ?? Circle;
  const sizeCls =
    { sm: "size-3.5", md: "size-[18px]", lg: "size-6", xl: "size-7" }[size] ??
    "size-[18px]";
  return <Cmp className={cn(sizeCls, className)} aria-hidden />;
}

/** lucide 已移除品牌图标，使用内联 GitHub mark */
export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-4", className)} aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 代码高亮 / 代码块                                                     */
/* ------------------------------------------------------------------ */

const KEYWORDS = new Set([
  "import", "from", "export", "const", "let", "var", "function", "return",
  "type", "interface", "async", "await", "new", "if", "else", "for", "of",
  "in", "true", "false", "null", "undefined", "as", "default", "extends",
  "this", "class", "catch", "try", "while", "boolean", "string", "number",
]);

export function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let key = 0;
  const re =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$-]*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) nodes.push(code.slice(last, m.index));
    const [text, comment, str, num, ident] = m;
    if (comment) {
      nodes.push(
        <span key={key++} className="italic text-[#586573]">
          {text}
        </span>,
      );
    } else if (str) {
      nodes.push(
        <span key={key++} className="text-[#b9e37f]">
          {text}
        </span>,
      );
    } else if (num) {
      nodes.push(
        <span key={key++} className="text-[#82dcff]">
          {text}
        </span>,
      );
    } else if (ident) {
      const next = code[m.index + text.length];
      if (KEYWORDS.has(text)) {
        nodes.push(
          <span key={key++} className="font-medium text-lime">
            {text}
          </span>,
        );
      } else if (next === "(") {
        nodes.push(
          <span key={key++} className="text-[#ffd27a]">
            {text}
          </span>,
        );
      } else if (/^[A-Z]/.test(text)) {
        nodes.push(
          <span key={key++} className="text-[#b9e37f]">
            {text}
          </span>,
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

export function CopyButton({
  text,
  className,
  compact = false,
}: {
  text: string;
  className?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 剪贴板不可用时忽略 */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="复制"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-2/80 text-muted-foreground transition-colors hover:border-lime/40 hover:text-lime",
        compact ? "h-6 px-1.5" : "h-7 px-2",
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="size-3 text-lime" />
          {!compact && <span className="font-mono text-[10px] text-lime">已复制</span>}
        </>
      ) : (
        <>
          <Copy className="size-3" />
          {!compact && <span className="font-mono text-[10px]">复制</span>}
        </>
      )}
    </button>
  );
}

export function CodeBlock({
  code,
  lang = "ts",
  title,
  className,
  bodyClassName,
  showDots = true,
  showCursor = false,
}: {
  code: string;
  lang?: "bash" | "ts" | "tsx" | "json" | "jsonl" | "yaml" | "text";
  title?: string | null;
  className?: string;
  bodyClassName?: string;
  showDots?: boolean;
  showCursor?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative min-w-0 overflow-hidden rounded-xl border border-border bg-[#080b0e]",
        className,
      )}
    >
      {(title || showDots) && (
        <div className="flex items-center gap-2.5 border-b border-border/70 bg-[#0c1116]/90 px-3.5 py-2">
          {showDots && (
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-[#ff5f56]/70" />
              <span className="size-2 rounded-full bg-[#ffbd2e]/70" />
              <span className="size-2 rounded-full bg-[#27c93f]/70" />
            </span>
          )}
          <span className="truncate font-mono text-[10.5px] tracking-wide text-muted-foreground">
            {title ?? lang}
          </span>
          <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#4d5a66]">
            {lang}
          </span>
          <CopyButton text={code} compact />
        </div>
      )}
      <pre
        className={cn(
          "jr-scroll overflow-x-auto p-4 text-left font-mono text-[12.5px] leading-[1.75] text-[#d5dcd4]",
          bodyClassName,
        )}
      >
        <code>
          {highlight(code)}
          {showCursor && <span className="jr-cursor ml-1" aria-hidden />}
        </code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 区块标题                                                             */
/* ------------------------------------------------------------------ */

export function SectionHeader({
  index,
  label,
  title,
  lead,
  aside,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center gap-3">
        {index && <span className="font-mono text-[11px] text-lime">{index}</span>}
        <span className="jr-label">{label}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        {aside && <div className="hidden shrink-0 items-center gap-2 sm:flex">{aside}</div>}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-end lg:gap-12">
        <h2 className="text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[38px] lg:text-[42px]">
          {title}
        </h2>
        {lead && (
          <p className="max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground lg:pb-1">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}

/** 等宽小徽标 */
export function Tag({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "lime" | "iris" | "cyan" | "amber";
  className?: string;
}) {
  const tones = {
    default: "border-border bg-surface-2 text-muted-foreground",
    lime: "border-lime/30 bg-lime-soft text-lime",
    iris: "border-iris/30 bg-iris/10 text-iris",
    cyan: "border-cyan/30 bg-cyan/10 text-cyan",
    amber: "border-amber/30 bg-amber/10 text-amber",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]",
        tones,
        className,
      )}
    >
      {children}
    </span>
  );
}
