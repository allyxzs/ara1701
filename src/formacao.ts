// formacao.ts — core of ARA 1701 Football Formation Lab.
// Compares football formations: player positions on a 0–100 × 0–100 pitch
// (x = lateral, 0 left touchline; y = depth, 0 own goal, 100 opponent goal),
// spacing, compactness, line gaps, left/right balance and role counts.
// Pure functions, zero dependencies, deterministic.

export class ErroFormacao extends Error {}

export interface Player { role: string; x: number; y: number; line: string }
export interface Formation { name: string; players: Player[]; note: string }
export interface Metrics {
  name: string; shape: string;
  counts: { goalkeeper: number; defence: number; midfield: number; attack: number };
  width: number; depth: number; compactness: number; meanNearest: number;
  centroid: { x: number; y: number };
  lineGaps: { defenceMidfield: number; midfieldAttack: number };
  balance: number; centralShare: number; wideShare: number;
  scores: { compact: number; width: number; attack: number; defence: number; balance: number; overall: number };
  roles: string[];
}
export interface Comparison {
  a: Metrics; b: Metrics;
  deltas: Record<string, number>;
  wins: { a: string[]; b: string[]; tied: string[] };
  verdict: string;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v));

// Catalog: lines (outfield counts), width bias, line height shift, note code.
const CATALOG: Record<string, { lines: number[]; width: number; height: number; note: string }> = {
  "4-4-2":   { lines: [4, 4, 2],    width: 1.00, height: 0,  note: "balanced-classic" },
  "4-3-3":   { lines: [4, 3, 3],    width: 1.12, height: 4,  note: "wide-front-three" },
  "3-5-2":   { lines: [3, 5, 2],    width: 1.05, height: 1,  note: "midfield-overload" },
  "4-2-3-1": { lines: [4, 2, 3, 1], width: 0.98, height: 2,  note: "double-pivot" },
  "5-3-2":   { lines: [5, 3, 2],    width: 0.92, height: -4, note: "low-block" },
  "3-4-3":   { lines: [3, 4, 3],    width: 1.10, height: 5,  note: "front-foot" },
  "4-1-4-1": { lines: [4, 1, 4, 1], width: 0.96, height: -1, note: "single-pivot" },
  "4-5-1":   { lines: [4, 5, 1],    width: 0.94, height: -3, note: "compact-midfield" },
};
export const FORMATION_NAMES = Object.keys(CATALOG);

const ROLE_SETS: Record<string, string[][]> = {
  defence: [["LB", "LCB", "RCB", "RB"], ["LCB", "CB", "RCB"], ["LWB", "LCB", "CB", "RCB", "RWB"]],
  midfield: [["LM", "LCM", "RCM", "RM"], ["LCM", "CM", "RCM"], ["LM", "LCM", "CM", "RCM", "RM"],
             ["LDM", "RDM"], ["DM"], ["LAM", "CAM", "RAM"], ["LM", "LCM", "RCM", "RM"]],
  attack: [["LS", "RS"], ["LW", "ST", "RW"], ["ST"]],
};
function rolesFor(line: string, count: number): string[] {
  const found = ROLE_SETS[line].find((s) => s.length === count);
  if (found) return found;
  return Array.from({ length: count }, (_, i) => `${line.slice(0, 2).toUpperCase()}${i + 1}`);
}

export function buildFormation(name: string): Formation {
  const spec = CATALOG[name];
  if (!spec) throw new ErroFormacao(`unknown formation "${name}"; catalog: ${FORMATION_NAMES.join(", ")}`);
  const players: Player[] = [{ role: "GK", x: 50, y: 5, line: "goalkeeper" }];
  const n = spec.lines.length;
  spec.lines.forEach((count, li) => {
    const line = li === 0 ? "defence" : li === n - 1 ? "attack" : "midfield";
    const yBase = n === 3 ? [20, 48, 76][li] : [20, 38, 58, 80][li];
    const y = clamp(yBase + spec.height, 8, 92);
    const span = Math.min(88, (count === 1 ? 0 : 26 + count * 13) * spec.width);
    const roles = rolesFor(line, count);
    for (let i = 0; i < count; i++) {
      const x = count === 1 ? 50 : 50 - span / 2 + (span * i) / (count - 1);
      // Wide players step slightly up/down so the shape is not a flat ruler.
      const edge = Math.abs(x - 50) / 50;
      const yy = line === "attack" ? y - edge * 5 : line === "defence" ? y + edge * 3 : y - edge * 2;
      players.push({ role: roles[i], x: r2(clamp(x, 2, 98)), y: r2(yy), line });
    }
  });
  return { name, players, note: spec.note };
}

export function validateCustom(input: unknown): Formation {
  const o = input as { name?: unknown; players?: unknown };
  if (!o || typeof o !== "object" || !Array.isArray(o.players))
    throw new ErroFormacao("custom formation needs {name, players:[{role,x,y}]}");
  if (o.players.length !== 11)
    throw new ErroFormacao(`custom formation must have exactly 11 players, got ${o.players.length}`);
  const players: Player[] = o.players.map((p, i) => {
    const q = p as { role?: unknown; x?: unknown; y?: unknown };
    if (typeof q.role !== "string" || !q.role.trim()) throw new ErroFormacao(`player ${i}: role is required`);
    if (typeof q.x !== "number" || typeof q.y !== "number" || q.x < 0 || q.x > 100 || q.y < 0 || q.y > 100)
      throw new ErroFormacao(`player ${i} (${q.role}): x and y must be numbers in 0..100`);
    const line = q.role === "GK" ? "goalkeeper" : q.y < 34 ? "defence" : q.y < 66 ? "midfield" : "attack";
    return { role: q.role.trim().toUpperCase(), x: r2(q.x), y: r2(q.y), line };
  });
  if (players.filter((p) => p.role === "GK").length !== 1)
    throw new ErroFormacao("custom formation must have exactly one GK");
  return { name: typeof o.name === "string" && o.name.trim() ? o.name.trim() : "custom", players, note: "custom" };
}

export function metrics(f: Formation): Metrics {
  const out = f.players.filter((p) => p.line !== "goalkeeper");
  const xs = out.map((p) => p.x), ys = out.map((p) => p.y);
  const cx = xs.reduce((s, v) => s + v, 0) / xs.length;
  const cy = ys.reduce((s, v) => s + v, 0) / ys.length;
  const compactness = out.reduce((s, p) => s + Math.hypot(p.x - cx, p.y - cy), 0) / out.length;
  const nearest = out.map((p) => Math.min(...out.filter((q) => q !== p).map((q) => Math.hypot(p.x - q.x, p.y - q.y))));
  const meanNearest = nearest.reduce((s, v) => s + v, 0) / nearest.length;
  const lineY = (line: string) => {
    const ps = out.filter((p) => p.line === line);
    return ps.length ? ps.reduce((s, p) => s + p.y, 0) / ps.length : 0;
  };
  const left = out.filter((p) => p.x < 45).length, right = out.filter((p) => p.x > 55).length;
  const balance = 100 - Math.abs(left - right) * 12;
  const central = out.filter((p) => p.x >= 35 && p.x <= 65).length;
  const wide = out.filter((p) => p.x < 22 || p.x > 78).length;
  const width = Math.max(...xs) - Math.min(...xs);
  const depth = Math.max(...ys) - Math.min(...ys);
  const counts = {
    goalkeeper: f.players.filter((p) => p.line === "goalkeeper").length,
    defence: out.filter((p) => p.line === "defence").length,
    midfield: out.filter((p) => p.line === "midfield").length,
    attack: out.filter((p) => p.line === "attack").length,
  };
  const scores = {
    compact: r2(clamp(122 - compactness * 2.25)),
    width: r2(clamp(width * 1.02)),
    attack: r2(clamp(counts.attack * 17 + cy * 0.5 + wide * 2)),
    defence: r2(clamp(counts.defence * 13.5 + (62 - cy) * 0.6 + counts.midfield * 2.5)),
    balance: r2(clamp(balance)),
    overall: 0,
  };
  scores.overall = r2((scores.compact + scores.width + scores.attack + scores.defence + scores.balance) / 5);
  return {
    name: f.name, shape: `${counts.defence}-${counts.midfield}-${counts.attack}`, counts,
    width: r2(width), depth: r2(depth), compactness: r2(compactness), meanNearest: r2(meanNearest),
    centroid: { x: r2(cx), y: r2(cy) },
    lineGaps: { defenceMidfield: r2(lineY("midfield") - lineY("defence")), midfieldAttack: r2(lineY("attack") - lineY("midfield")) },
    balance: r2(clamp(balance)), centralShare: r2((central / out.length) * 100), wideShare: r2((wide / out.length) * 100),
    scores, roles: f.players.map((p) => p.role),
  };
}

const COMPARE_KEYS = ["compact", "width", "attack", "defence", "balance", "overall"] as const;

export function compare(a: Formation, b: Formation): Comparison {
  const ma = metrics(a), mb = metrics(b);
  const deltas: Record<string, number> = {};
  const wins = { a: [] as string[], b: [] as string[], tied: [] as string[] };
  for (const k of COMPARE_KEYS) {
    deltas[k] = r2(ma.scores[k] - mb.scores[k]);
    if (Math.abs(deltas[k]) < 0.5) wins.tied.push(k);
    else if (deltas[k] > 0) wins.a.push(k); else wins.b.push(k);
  }
  deltas.widthUnits = r2(ma.width - mb.width);
  deltas.compactnessUnits = r2(ma.compactness - mb.compactness);
  deltas.centroidY = r2(ma.centroid.y - mb.centroid.y);
  const verdict = wins.a.length === wins.b.length ? "even"
    : wins.a.length > wins.b.length ? `edge:${ma.name}` : `edge:${mb.name}`;
  return { a: ma, b: mb, deltas, wins, verdict };
}

/** Input: {"a":"4-3-3","b":"3-5-2"} | {"formations":[...names]} | {"custom":[{...},{...}]} (mixed allowed via a/b objects). */
export function resolveFormation(spec: unknown): Formation {
  if (typeof spec === "string") return buildFormation(spec);
  return validateCustom(spec);
}

export function compareInput(input: unknown): { comparison: Comparison; formations: Formation[] } {
  const o = (input ?? {}) as Record<string, unknown>;
  let fa: Formation, fb: Formation;
  if (Array.isArray(o.formations) && o.formations.length >= 2) {
    fa = resolveFormation(o.formations[0]); fb = resolveFormation(o.formations[1]);
  } else if (o.a !== undefined && o.b !== undefined) {
    fa = resolveFormation(o.a); fb = resolveFormation(o.b);
  } else {
    throw new ErroFormacao('input needs {"a":"4-3-3","b":"3-5-2"} or {"formations":[A,B]} (names or custom objects)');
  }
  return { comparison: compare(fa, fb), formations: [fa, fb] };
}

export function catalogTable(): Metrics[] {
  return FORMATION_NAMES.map((n) => metrics(buildFormation(n)))
    .sort((x, y) => y.scores.overall - x.scores.overall);
}
