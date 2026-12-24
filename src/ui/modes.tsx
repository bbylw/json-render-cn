import { ArrowRight, Check, MessageSquare, Terminal } from "lucide-react";
import { CodeBlock, SectionHeader, Tag } from "./primitives";

const STANDALONE_LINES = [
  '{"op":"add","path":"/state","value":{"m":{"rev":"128,430"}}}',
  '{"op":"add","path":"/root","value":"card"}',
  '{"op":"add","path":"/elements/card","value":{"type":"Card",...}}',
  '{"op":"add","path":"/elements/rev","value":{"type":"Text",...}}',
];

export function ModesSection() {
  return (
    <section
      id="modes"
      className="relative scroll-mt-16 border-t border-border/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeader
          index="07"
          label="Generation Modes"
          title="同一协议，两种表达"
          lead="Standalone 把整个响应当作界面；Inline 允许模型正常对话，只在需要时内嵌 UI。底层都是同一套 RFC 6902 补丁流。"
          aside={
            <>
              <Tag>Standalone</Tag>
              <Tag tone="lime">Inline</Tag>
            </>
          }
        />

        <div className="grid gap-3 lg:grid-cols-2">
          {/* Standalone */}
          <article className="jr-lift flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border border-lime/25 bg-lime-soft text-lime">
                  <Terminal className="size-4" />
                </span>
                <div>
                  <h3 className="text-[14px] font-semibold tracking-tight">
                    Standalone 独立生成
                  </h3>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5d6a76]">
                    默认模式 · 纯 JSONL 输出
                  </div>
                </div>
              </div>
              <Tag tone="lime">builder</Tag>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="rounded-xl border border-border/70 bg-[#06090c] p-3">
                <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] text-[#5b6874]">
                  <span>model output · no prose</span>
                  <span className="inline-flex items-center gap-1.5 text-lime">
                    <span className="size-1.5 rounded-full bg-lime jr-pulse" />
                    stream
                  </span>
                </div>
                <div className="space-y-1 font-mono text-[10px] leading-[1.7] text-[#9fabb6]">
                  {STANDALONE_LINES.map((l, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="w-3 text-right text-[#36424e]">{i + 1}</span>
                      <span className="truncate">{l}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "catalog.prompt() 默认提示词",
                  "客户端 useUIStream 直连",
                  "适合看板 / 表单 / Playground",
                  "整段响应即完整 Spec",
                ].map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-2 rounded-lg border border-border/60 bg-surface/70 px-2.5 py-1.5 text-[11.5px] text-[#aeb9c2]"
                  >
                    <Check className="size-3 shrink-0 text-lime" />
                    {b}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 font-mono text-[10.5px] text-[#65727e]">
                <span className="text-lime">POST</span> /api/generate →{" "}
                <span className="text-[#aeb9c2]">toTextStreamResponse()</span>
              </div>
            </div>
          </article>

          {/* Inline */}
          <article className="jr-lift flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border border-iris/25 bg-iris/10 text-iris">
                  <MessageSquare className="size-4" />
                </span>
                <div>
                  <h3 className="text-[14px] font-semibold tracking-tight">
                    Inline 对话内嵌
                  </h3>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#5d6a76]">
                    mode: "inline" · 文本 + 补丁
                  </div>
                </div>
              </div>
              <Tag tone="iris">chat / copilot</Tag>
            </div>

            <div className="flex flex-1 flex-col p-4">
              {/* 对话预览 */}
              <div className="rounded-xl border border-border/70 bg-[#06090c] p-3">
                <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] text-[#5b6874]">
                  <span>chat.message · inline UI</span>
                  <span className="inline-flex items-center gap-1.5 text-iris">
                    <span className="size-1.5 rounded-full bg-iris jr-pulse" />
                    data-spec
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md border border-border bg-surface-2 px-3 py-1.5 text-[12px] text-[#c7d0d7]">
                    帮我看看本季度收入怎么样？
                  </div>
                  <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-border/70 bg-[#0b1015] px-3 py-2.5">
                    <p className="text-[12px] leading-relaxed text-[#b9c3cb]">
                      这是本季度收入概览，环比继续走高：
                    </p>
                    <div className="mt-2 rounded-xl border border-lime/20 bg-lime/5 px-3 py-2.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6f7c88]">
                        Generated · Card / Text
                      </div>
                      <div className="mt-1 text-[19px] font-semibold tracking-tight text-lime">
                        ¥ 128,430
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-lime/12 px-1.5 py-0.5 font-mono text-[9.5px] text-lime">
                        +18.2% 环比
                      </div>
                    </div>
                    <div className="mt-2 truncate font-mono text-[9.5px] text-[#5a6773]">
                      已解析 3 条 patch · 0 错误
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "pipeJsonRender 分流文本与补丁",
                  "useJsonRenderMessage 还原 Spec",
                  "纯文本问答允许不带 UI",
                  "保留 part 原始先后顺序",
                ].map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-2 rounded-lg border border-border/70 bg-iris/5 px-2.5 py-1.5 text-[11.5px] text-[#aeb9c2]"
                  >
                    <Check className="size-3 shrink-0 text-iris" />
                    {b}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 font-mono text-[10.5px] text-[#65727e]">
                <span className="text-iris">MERGE</span> pipeJsonRender() →{" "}
                <span className="text-[#aeb9c2]">data-spec parts</span>
                <ArrowRight className="ml-auto size-3" />
              </div>
            </div>
          </article>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <CodeBlock
            code={`const system = catalog.prompt(); // Standalone
const stream = await streamText({ model, system, prompt });
return stream.toTextStreamResponse();`}
            lang="ts"
            title="standalone"
            className="border-border/70"
          />
          <CodeBlock
            code={`const system = catalog.prompt({ mode: "inline" });
const stream = createUIMessageStream({
  execute: async ({ writer }) => {
    writer.merge(pipeJsonRender(result.toUIMessageStream()));
  },
});
return createUIMessageStreamResponse({ stream });`}
            lang="ts"
            title="inline"
            className="border-border/70"
          />
        </div>
      </div>
    </section>
  );
}
