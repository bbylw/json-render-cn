import { createContext, useContext } from "react";
import type { ComponentRegistry } from "@json-render/react";

/**
 * 站点自身注册表的 Context。
 * 让首屏、演练场、表达式实验室里嵌套的 Mini Renderer 都能复用同一份注册表，
 * 同时避免 registry 与展示组件之间的循环依赖。
 */
export const SiteRegistryContext = createContext<ComponentRegistry | null>(null);

export function useSiteRegistry(): ComponentRegistry {
  const registry = useContext(SiteRegistryContext);
  if (!registry) throw new Error("SiteRegistryContext 未初始化");
  return registry;
}
