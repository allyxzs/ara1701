// grafico.ts — deterministic SVG: overall/attack/defence scores per formation.
import { catalogTable } from "./formacao.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const r1 = (v: number) => Math.round(v * 10) / 10;

export function gerarGrafico(): string {
  const rows = catalogTable();
  const W = 880, H = 90 + rows.length * 52;
  const x0 = 150, x1 = 800;
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img">`,
    `<rect width="${W}" height="${H}" fill="#07111d"/>`,
    `<text x="36" y="42" font-family="system-ui,sans-serif" font-size="24" font-weight="700" fill="#e8f6ff">ARA 1701 · Formation scores</text>`,
    `<text x="36" y="66" font-family="system-ui,sans-serif" font-size="13" fill="#8fb8cf">overall (sky) · attack (lime) · defence (violet) — 0–100 coaching model, 2026-12-18</text>`,
  ];
  rows.forEach((m, i) => {
    const y = 92 + i * 52;
    parts.push(`<text x="36" y="${y + 16}" font-family="ui-monospace,monospace" font-size="15" fill="#e8f6ff">${esc(m.name)}</text>`);
    const bars: [number, string, number][] = [
      [m.scores.overall, "#38bdf8", 0], [m.scores.attack, "#a3e635", 13], [m.scores.defence, "#a78bfa", 26],
    ];
    for (const [v, color, dy] of bars) {
      const w = r1(((x1 - x0) * v) / 100);
      parts.push(`<rect x="${x0}" y="${y + dy}" width="${w}" height="9" rx="4.5" fill="${color}"/>`);
      parts.push(`<text x="${r1(x0 + w + 8)}" y="${y + dy + 9}" font-family="ui-monospace,monospace" font-size="11" fill="#8fb8cf">${v}</text>`);
    }
  });
  parts.push("</svg>", "");
  return parts.join("\n");
}
