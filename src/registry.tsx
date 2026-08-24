import { Component, useState, type ReactNode } from "react";
import {
  defineRegistry,
  JSONUIProvider,
  Renderer,
  type BaseComponentProps,
  type Spec,
} from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import { Play, RotateCcw } from "lucide-react";
import { catalog } from "./catalog";
import { playgroundPresets } from "./specs/presets";
import {
  ApiTable,
  Badge,
  ButtonLink,
  CodeBlock,
  CodeFeatureCard,
  DocCallout,
  DocsExplorer,
  FeatureCard,
  FlowDiagram,
  Footer,
  HeroBadge,
  HeroTitle,
  Icon,
  Lead,
  NavBar,
  QuickStep,
  RendererCard,
  ResponsiveGrid,
  ScrollX,
  Section,
  SectionTitle,
  Stack,
  Stat,
  StepCard,
  cn,
} from "./components";

/* ------------------------------------------------------------------ */
/* 演练场：编辑 JSON Spec，右侧实时渲染                                  */
/* （函数体内才引用 registry，因此可在 registry 定义前声明）              */
/* ------------------------------------------------------------------ */

/** 渲染非法 spec 时不至于整页崩溃 */
class SpecErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-red-400">
          渲染失败：{this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

type PlaygroundProps = BaseComponentProps<Record<string, never>>;

function Playground(_props: PlaygroundProps) {
  const presets = playgroundPresets;
  const [active, setActive] = useState(0);
  const [text, setText] = useState(() =>
    JSON.stringify(presets[0]?.spec ?? {}, null, 2)
  );
  const [spec, setSpec] = useState<Record<string, unknown>>(
    () => presets[0]?.spec ?? {}
  );
  const [error, setError] = useState<string | null>(null);

  const applyPreset = (i: number) => {
    setActive(i);
    const s = presets[i]?.spec ?? {};
    setText(JSON.stringify(s, null, 2));
    setSpec(s);
    setError(null);
  };

  /** 输入即尝试渲染；打字中途的非法 JSON 静默忽略 */
  const onTextChange = (t: string) => {
    setText(t);
    try {
      setSpec(JSON.parse(t) as Record<string, unknown>);
      setError(null);
    } catch {
      /* 等待合法 JSON */
    }
  };

  const forceRender = () => {
    try {
      setSpec(JSON.parse(text) as Record<string, unknown>);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const specObj = spec as unknown as Spec;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl transition-all hover:border-border/90">
      {/* 终端窗口标题栏 */}
      <div className="flex items-center gap-2.5 border-b border-border/60 bg-secondary/60 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
          <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
        </span>
        <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
          playground.spec.json
        </span>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => applyPreset(active)}
            title="重置为预设"
            className="group flex size-7 items-center justify-center rounded-md border border-border bg-card text-zinc-400 transition-all hover:border-jr/40 hover:text-jr active:scale-95"
          >
            <RotateCcw className="size-3.5 transition-transform duration-300 group-hover:rotate-180" />
          </button>
          <button
            onClick={forceRender}
            className="inline-flex items-center gap-1.5 rounded-md bg-jr px-3 py-1.5 font-mono text-xs font-semibold text-primary-foreground shadow-[0_0_16px_rgba(217,119,87,0.25)] transition-all hover:bg-jr-bright hover:shadow-[0_0_24px_rgba(217,119,87,0.4)] active:scale-[0.97]"
          >
            <Play className="size-3.5" />
            渲染
          </button>
        </div>
      </div>

      {/* 预设 tab */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border/60 bg-[#171715] px-3.5 py-2">
        <span className="mr-1.5 font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
          预设模板:
        </span>
        {presets.map((p, i) => (
          <button
            key={p.label}
            onClick={() => applyPreset(i)}
            className={cn(
              "rounded-md px-2.5 py-1 font-mono text-xs transition-all",
              i === active
                ? "bg-jr-soft font-semibold text-jr ring-1 ring-jr/30 shadow-xs"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2">
        {/* JSON 编辑区 */}
        <div className="relative border-b border-border/60 lg:border-b-0 lg:border-r">
          <span className="absolute left-4 top-3 z-10 font-mono text-[10px] text-zinc-600">
            spec editor
          </span>
          <textarea
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            spellCheck={false}
            aria-label="JSON Spec 编辑器"
            className="jr-scroll block h-110 w-full resize-none bg-[#151513] p-4 pt-7 font-mono text-[12.5px] leading-[1.7] text-[#d8d6cf] caret-jr outline-none focus:ring-1 focus:ring-jr/30"
          />
          {error && (
            <div className="border-t border-destructive/40 bg-destructive/10 px-4 py-2 font-mono text-xs text-red-400">
              JSON 解析错误：{error}
            </div>
          )}
        </div>

        {/* 实时预览区 */}
        <div className="relative min-h-110 bg-background/40 p-6">
          <div className="pointer-events-none absolute right-4 top-3 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>实时渲染</span>
          </div>
          <div className="min-h-98">
            <SpecErrorBoundary>
              <JSONUIProvider
                key={JSON.stringify(spec)}
                registry={registry}
                initialState={specObj.state}
              >
                <Renderer spec={specObj} registry={registry} />
              </JSONUIProvider>
            </SpecErrorBoundary>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 组件注册表：36 个 shadcn 组件 + 本站自定义组件                        */
/* （自定义组件在后，覆盖同名 shadcn 默认实现）                          */
/* ------------------------------------------------------------------ */

export const { registry } = defineRegistry(catalog, {
  components: {
    ...shadcnComponents,
    Stack,
    Badge,
    NavBar,
    Section,
    SectionTitle,
    Lead,
    ResponsiveGrid,
    ScrollX,
    Footer,
    HeroTitle,
    HeroBadge,
    Stat,
    ButtonLink,
    Icon,
    CodeBlock,
    FeatureCard,
    StepCard,
    RendererCard,
    CodeFeatureCard,
    QuickStep,
    FlowDiagram,
    DocCallout,
    ApiTable,
    DocsExplorer,
    Playground,
  },
  actions: {},
});
