import { JSONUIProvider, Renderer } from "@json-render/react";
import { registry } from "./registry";
import { siteSpec } from "./specs/site";
import { SiteRegistryContext } from "./ui/site-context";

/**
 * 整站入口：一份 JSON Spec + 一个注册表，渲染出整个中文网站。
 * SiteRegistryContext 让首屏 / 演练场 / 表达式实验室里的嵌套 Renderer 复用同一注册表。
 */
export default function App() {
  return (
    <SiteRegistryContext.Provider value={registry}>
      <JSONUIProvider registry={registry} initialState={siteSpec.state ?? {}}>
        <Renderer spec={siteSpec} registry={registry} />
      </JSONUIProvider>
    </SiteRegistryContext.Provider>
  );
}
