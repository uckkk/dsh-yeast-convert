import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "酵母用量计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "yeast_convert",
    description: "酵母用量计算：按参数精确计算，返回详细结果。",
    parameters: {"flour_g":{"type":"number","required":true,"description":"面粉克数"},"type":{"type":"string","description":"面团类型：普通面包/欧包/甜面团，默认普通面包"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const flour = Number(a.flour_g), type = a.type || "普通面包";
  const pct = type === "欧包" ? 0.004 : type === "甜面团" ? 0.012 : 0.008;
  const dry = r2(flour * pct);
  const fresh = r2(dry * 3), instant = r2(dry * 0.8);
  return { output: { flour_g: flour, type, active_dry_yeast_g: dry, fresh_yeast_g: fresh, instant_yeast_g: instant, note: "干酵母≈面粉的0.8-1.2%（欧包少、甜面团多）；鲜酵母=干酵母×3；即发干酵母=普通干酵母×0.8。发酵时间受温度影响大。" } };
})(args),
  }));
}

export { apply, inject, name };
