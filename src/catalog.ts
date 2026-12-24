import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";
import { z } from "zod";

/**
 * 站点目录：36 个 shadcn/ui 预置组件 + 本站编排组件。
 * 整站 Spec 与演练场 / 表达式实验室里的 Mini Spec 都只能使用这里声明的类型。
 */
export const catalog = defineCatalog(schema, {
  components: {
    ...shadcnComponentDefinitions,

    SiteNav: {
      props: z.object({ version: z.string(), githubUrl: z.string() }),
      description: "顶部固定导航栏（滚动进度 + 章节高亮）",
    },
    HeroSection: {
      props: z.object({ version: z.string(), githubUrl: z.string() }),
      description: "首屏：标题、安装命令与真实 SpecStream 流式演示",
    },
    ReleaseRadar: {
      props: z.object({ githubUrl: z.string() }),
      description: "0.24 上游更新雷达",
    },
    DocsHub: {
      props: z.object({}),
      description: "交互式中文文档中心（18 篇精编文档 + 搜索）",
    },
    PlaygroundSection: {
      props: z.object({}),
      description: "JSON Spec 演练场（编辑、校验、实时渲染）",
    },
    PipelineSection: {
      props: z.object({}),
      description: "四步工作原理交互演示",
    },
    ExpressionLab: {
      props: z.object({}),
      description: "数据绑定表达式实时沙盒",
    },
    RendererAtlas: {
      props: z.object({}),
      description: "多端渲染矩阵（18 个目标 + 筛选）",
    },
    ModesSection: {
      props: z.object({}),
      description: "Standalone 与 Inline 两种生成模式对比",
    },
    PackagesSection: {
      props: z.object({}),
      description: "31 个官方 npm 包索引（搜索 + 分类）",
    },
    SiteFooter: {
      props: z.object({ license: z.string(), githubUrl: z.string() }),
      description: "页脚：导航、巨幅字标与版权",
    },
  },
  actions: {},
});
