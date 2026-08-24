import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";
import { z } from "zod";

/**
 * 网站目录：36 个 shadcn/ui 预构建组件 + 本站自定义组件。
 * AI（或本站的 JSON Spec）只能使用目录中声明的组件——这正是「护栏」的含义。
 */
export const catalog = defineCatalog(schema, {
  components: {
    ...shadcnComponentDefinitions,

    /* ---------- 布局 ---------- */
    NavBar: {
      props: z.object({
        version: z.string(),
        githubUrl: z.string(),
      }),
      description: "顶部固定导航栏（子元素渲染为导航链接）",
    },
    Section: {
      props: z.object({
        id: z.string().nullable(),
        hero: z.boolean().nullable(),
        index: z.string().nullable(),
      }),
      description: "页面区块容器（自带锚点、编号、边距与最大宽度）",
    },
    SectionTitle: {
      props: z.object({ text: z.string() }),
      description: "区块大标题",
    },
    Lead: {
      props: z.object({ text: z.string() }),
      description: "段落引导文案",
    },
    ResponsiveGrid: {
      props: z.object({
        cols: z.enum(["2", "3", "4", "bento"]).nullable(),
        stagger: z.boolean().nullable(),
      }),
      description: "响应式网格（bento 模式首项跨两列；stagger 开启逐项进场）",
    },
    ScrollX: {
      props: z.object({}),
      description: "横向滚动容器",
    },
    Footer: {
      props: z.object({
        license: z.string(),
        githubUrl: z.string(),
      }),
      description: "页脚",
    },

    /* 覆盖 shadcn 默认 Stack：支持 stagger 逐项进场 */
    Stack: {
      props: z.object({
        direction: z.enum(["horizontal", "vertical"]).nullable(),
        gap: z.enum(["none", "sm", "md", "lg", "xl"]).nullable(),
        align: z.enum(["start", "center", "end"]).nullable(),
        justify: z
          .enum(["start", "center", "end", "between", "around"])
          .nullable(),
        stagger: z.boolean().nullable(),
      }),
      description: "弹性布局容器（stagger 开启子元素逐项进场）",
    },

    /* 覆盖 shadcn 默认 Badge：代码注释风格 */
    Badge: {
      props: z.object({
        text: z.string().nullable(),
        variant: z.string().nullable(),
      }),
      description: "行内徽章（// 注释风格）",
    },

    /* ---------- 首屏 ---------- */
    HeroTitle: {
      props: z.object({
        line: z.string(),
        highlight: z.string().nullable(),
      }),
      description: "首屏大标题（highlight 部分渐变高亮）",
    },
    HeroBadge: {
      props: z.object({ text: z.string() }),
      description: "首屏徽章（带闪光图标）",
    },
    Stat: {
      props: z.object({
        value: z.string(),
        label: z.string(),
      }),
      description: "首屏数据统计项",
    },
    ButtonLink: {
      props: z.object({
        label: z.string(),
        href: z.string(),
        variant: z.enum(["primary", "secondary"]).nullable(),
        external: z.boolean().nullable(),
      }),
      description: "跳转链接按钮",
    },

    /* ---------- 内容 ---------- */
    Icon: {
      props: z.object({
        name: z.string(),
        size: z.enum(["sm", "md", "lg", "xl"]).nullable(),
        tone: z.enum(["default", "accent", "muted"]).nullable(),
      }),
      description: "渲染一个图标",
    },
    CodeBlock: {
      props: z.object({
        code: z.string(),
        lang: z.enum(["bash", "ts", "tsx", "json", "text"]).nullable(),
        title: z.string().nullable(),
      }),
      description: "带复制按钮与轻量语法高亮的代码块",
    },
    FeatureCard: {
      props: z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
      description: "特性卡片（图标 + 标题 + 描述）",
    },
    StepCard: {
      props: z.object({
        step: z.number(),
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
      description: "步骤卡片（序号 + 图标 + 标题 + 描述）",
    },
    RendererCard: {
      props: z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
        tag: z.string().nullable(),
      }),
      description: "渲染器卡片（图标 + 标题 + 描述 + 标签）",
    },
    CodeFeatureCard: {
      props: z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
        code: z.string(),
        lang: z.enum(["bash", "ts", "tsx", "json", "text"]).nullable(),
      }),
      description: "特性卡片（左侧说明，右侧代码示例）",
    },
    QuickStep: {
      props: z.object({
        step: z.number(),
        title: z.string(),
        description: z.string(),
        code: z.string(),
        lang: z.enum(["bash", "ts", "tsx", "json", "text"]).nullable(),
      }),
      description: "快速开始步骤（序号 + 标题 + 描述 + 代码）",
    },
    FlowDiagram: {
      props: z.object({
        nodes: z.array(
          z.object({ label: z.string(), icon: z.string().nullable() })
        ),
      }),
      description: "工作原理流程图（节点链 + 子元素徽章）",
    },

    /* ---------- 文档增强组件 ---------- */
    DocCallout: {
      props: z.object({
        type: z.enum(["note", "tip", "important", "warning"]).nullable(),
        title: z.string().nullable(),
        message: z.string(),
      }),
      description: "文档说明提示框（note/tip/important/warning）",
    },
    ApiTable: {
      props: z.object({
        columns: z.array(z.string()),
        rows: z.array(z.array(z.string())),
      }),
      description: "结构化 API 参数/属性表",
    },
    DocsExplorer: {
      props: z.object({}),
      description: "json-render 全景交互式中文文档浏览器",
    },

    /* ---------- 演练场 ---------- */
    Playground: {
      props: z.object({}),
      description: "JSON Spec 演练场（左侧编辑、右侧实时渲染）",
    },
  },
  actions: {},
});
