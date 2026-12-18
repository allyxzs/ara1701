// demo.ts — deterministic offline demo: 4-3-3 vs 3-5-2 + full catalog table.
import { buildFormation, catalogTable, compare, type Comparison, type Metrics } from "./formacao.ts";

export const DEMO_DATE = "2026-12-18";

export interface Demo {
  date: string; fictional: true;
  comparison: Comparison; catalog: Metrics[];
  formations: ReturnType<typeof buildFormation>[];
}

export function executarDemo(): Demo {
  const a = buildFormation("4-3-3"), b = buildFormation("3-5-2");
  return { date: DEMO_DATE, fictional: true, comparison: compare(a, b), catalog: catalogTable(), formations: [a, b] };
}

const pad = (s: string, n: number) => s.padEnd(n);
const num = (v: number) => String(v).padStart(6);

export function relatorioDemo(d: Demo, title = "demo (fictional formations)"): string {
  const c = d.comparison;
  const lines: string[] = [
    `ARA 1701 Football Formation Lab — ${title} (${d.date})`,
    `${c.a.name} vs ${c.b.name}: verdict ${c.verdict} · wins ${c.a.name} [${c.wins.a.join(", ") || "—"}] · ${c.b.name} [${c.wins.b.join(", ") || "—"}]`,
    "",
    `${pad("metric", 16)}${num(0).replace("0", c.a.name.padStart(6))} ${c.b.name.padStart(6)}   delta`,
  ];
  for (const k of ["compact", "width", "attack", "defence", "balance", "overall"] as const) {
    lines.push(`${pad(k + " score", 16)}${num(c.a.scores[k])} ${num(c.b.scores[k])}   ${c.deltas[k] > 0 ? "+" : ""}${c.deltas[k]}`);
  }
  lines.push(
    "",
    `Spacing: ${c.a.name} width ${c.a.width}, depth ${c.a.depth}, compactness ${c.a.compactness}, nearest ${c.a.meanNearest}, centroid y ${c.a.centroid.y}`,
    `         ${c.b.name} width ${c.b.width}, depth ${c.b.depth}, compactness ${c.b.compactness}, nearest ${c.b.meanNearest}, centroid y ${c.b.centroid.y}`,
    `Line gaps (def→mid / mid→att): ${c.a.name} ${c.a.lineGaps.defenceMidfield}/${c.a.lineGaps.midfieldAttack} · ${c.b.name} ${c.b.lineGaps.defenceMidfield}/${c.b.lineGaps.midfieldAttack}`,
    `Roles ${c.a.name}: ${c.a.roles.join(" ")}`,
    `Roles ${c.b.name}: ${c.b.roles.join(" ")}`,
    "",
    "Catalog ranked by overall score:",
  );
  for (const m of d.catalog) {
    lines.push(`  ${pad(m.name, 8)} overall ${num(m.scores.overall)}  width ${num(m.width)}  compact ${num(m.scores.compact)}  attack ${num(m.scores.attack)}  defence ${num(m.scores.defence)}`);
  }
  lines.push("", "Positions are a coaching model on a 0–100 pitch, not tracking data.");
  return lines.join("\n") + "\n";
}

export function relatorioComparacao(c: Comparison, title: string): string {
  const d: Demo = { date: DEMO_DATE, fictional: true, comparison: c, catalog: catalogTable(), formations: [] };
  return relatorioDemo(d, title);
}
