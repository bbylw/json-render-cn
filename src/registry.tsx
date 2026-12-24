import { defineRegistry } from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import { catalog } from "./catalog";
import { DocsHub } from "./ui/docs";
import { ExpressionLab } from "./ui/expression-lab";
import { SiteFooter } from "./ui/footer";
import { HeroSection } from "./ui/hero";
import { ModesSection } from "./ui/modes";
import { SiteNav } from "./ui/nav";
import { PackagesSection } from "./ui/packages";
import { PipelineSection } from "./ui/pipeline";
import { PlaygroundSection } from "./ui/playground";
import { RendererAtlas } from "./ui/renderer-atlas";
import { ReleaseRadar } from "./ui/releases";

/**
 * 注册表：shadcn/ui 的 36 个实现 + 本站编排组件。
 * 整站本身就是一次 json-render 自举渲染。
 */
export const { registry } = defineRegistry(catalog, {
  components: {
    ...shadcnComponents,
    SiteNav: ({ props }) => (
      <SiteNav version={props.version} githubUrl={props.githubUrl} />
    ),
    HeroSection: ({ props }) => (
      <HeroSection version={props.version} githubUrl={props.githubUrl} />
    ),
    ReleaseRadar: ({ props }) => <ReleaseRadar githubUrl={props.githubUrl} />,
    DocsHub: () => <DocsHub />,
    PlaygroundSection: () => <PlaygroundSection />,
    PipelineSection: () => <PipelineSection />,
    ExpressionLab: () => <ExpressionLab />,
    RendererAtlas: () => <RendererAtlas />,
    ModesSection: () => <ModesSection />,
    PackagesSection: () => <PackagesSection />,
    SiteFooter: ({ props }) => (
      <SiteFooter license={props.license} githubUrl={props.githubUrl} />
    ),
  },
  actions: {},
});
