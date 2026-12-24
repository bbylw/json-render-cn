import type { Spec } from "@json-render/core";

const GITHUB = "https://github.com/vercel-labs/json-render";
const VERSION = "0.24.0";

/**
 * 整站 Spec：一份 JSON 串起 11 个区块，由站点注册表自举渲染。
 */
export const siteSpec: Spec = {
  root: "page",
  elements: {
    page: {
      type: "Stack",
      props: { direction: "vertical", gap: "none", align: "stretch" },
      children: [
        "nav",
        "hero",
        "releases",
        "docs",
        "playground",
        "pipeline",
        "expressions",
        "renderers",
        "modes",
        "packages",
        "footer",
      ],
    },
    nav: {
      type: "SiteNav",
      props: { version: VERSION, githubUrl: GITHUB },
    },
    hero: {
      type: "HeroSection",
      props: { version: VERSION, githubUrl: GITHUB },
    },
    releases: {
      type: "ReleaseRadar",
      props: { githubUrl: GITHUB },
    },
    docs: { type: "DocsHub", props: {} },
    playground: { type: "PlaygroundSection", props: {} },
    pipeline: { type: "PipelineSection", props: {} },
    expressions: { type: "ExpressionLab", props: {} },
    renderers: { type: "RendererAtlas", props: {} },
    modes: { type: "ModesSection", props: {} },
    packages: { type: "PackagesSection", props: {} },
    footer: {
      type: "SiteFooter",
      props: { license: "Apache-2.0", githubUrl: GITHUB },
    },
  },
};
