import { JSONUIProvider, Renderer } from "@json-render/react";
import { registry } from "./registry";
import { siteSpec } from "./specs/site";

/**
 * 整站入口：一份 JSON Spec + 一个注册表，渲染出整个中文网站。
 */
export default function App() {
  return (
    <JSONUIProvider registry={registry} initialState={siteSpec.state ?? {}}>
      <Renderer spec={siteSpec} registry={registry} />
    </JSONUIProvider>
  );
}
