import { test } from "node:test";
import assert from "node:assert/strict";
import { buildFormation, catalogTable, compare, compareInput, metrics, validateCustom, ErroFormacao, FORMATION_NAMES } from "../src/formacao.ts";
import { executarDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("catalog formations have 11 players, one GK, coords in 0..100", () => {
  assert.equal(FORMATION_NAMES.length, 8);
  for (const n of FORMATION_NAMES) {
    const f = buildFormation(n);
    assert.equal(f.players.length, 11, n);
    assert.equal(f.players.filter((p) => p.role === "GK").length, 1, n);
    for (const p of f.players) assert.ok(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100, `${n} ${p.role}`);
  }
});

test("shape counts follow the formation name", () => {
  assert.deepEqual(metrics(buildFormation("4-3-3")).counts, { goalkeeper: 1, defence: 4, midfield: 3, attack: 3 });
  assert.deepEqual(metrics(buildFormation("3-5-2")).counts, { goalkeeper: 1, defence: 3, midfield: 5, attack: 2 });
  assert.equal(metrics(buildFormation("4-2-3-1")).shape, "4-5-1");
});

test("wide front three is wider and higher than the low block", () => {
  const wide = metrics(buildFormation("4-3-3"));
  const low = metrics(buildFormation("5-3-2"));
  assert.ok(wide.width > low.width, `${wide.width} > ${low.width}`);
  assert.ok(wide.centroid.y > low.centroid.y);
  assert.ok(wide.scores.attack > low.scores.attack);
  assert.ok(low.scores.defence > wide.scores.defence);
});

test("scores stay in 0..100 and spacing metrics are positive", () => {
  for (const m of catalogTable()) {
    for (const v of Object.values(m.scores)) assert.ok(v >= 0 && v <= 100, `${m.name} ${v}`);
    assert.ok(m.compactness > 0 && m.meanNearest > 0 && m.width > 0 && m.depth > 0);
    assert.ok(m.lineGaps.defenceMidfield > 0 && m.lineGaps.midfieldAttack > 0);
  }
});

test("comparison deltas, wins and verdict are consistent", () => {
  const c = compare(buildFormation("4-3-3"), buildFormation("3-5-2"));
  assert.equal(c.deltas.overall, Math.round((c.a.scores.overall - c.b.scores.overall) * 100) / 100);
  assert.equal(c.wins.a.length + c.wins.b.length + c.wins.tied.length, 6);
  assert.ok(c.verdict === "even" || c.verdict.startsWith("edge:"));
  const same = compare(buildFormation("4-4-2"), buildFormation("4-4-2"));
  assert.equal(same.verdict, "even");
  assert.equal(same.wins.tied.length, 6);
});

test("compareInput accepts a/b, formations list and custom players", () => {
  assert.equal(compareInput({ a: "4-4-2", b: "4-5-1" }).comparison.a.name, "4-4-2");
  assert.equal(compareInput({ formations: ["3-4-3", "4-1-4-1"] }).comparison.b.name, "4-1-4-1");
  const mine = { name: "mine", players: buildFormation("4-4-2").players.map(({ role, x, y }) => ({ role, x, y })) };
  const c = compareInput({ a: mine, b: "4-3-3" });
  assert.equal(c.comparison.a.name, "mine");
  assert.throws(() => compareInput({ a: "9-9-9", b: "4-4-2" }), ErroFormacao);
  assert.throws(() => compareInput({}), ErroFormacao);
});

test("custom validation rejects wrong counts, coords and GK", () => {
  const base = buildFormation("4-4-2").players.map(({ role, x, y }) => ({ role, x, y }));
  assert.throws(() => validateCustom({ players: base.slice(0, 10) }), /exactly 11/);
  assert.throws(() => validateCustom({ players: base.map((p, i) => i === 1 ? { ...p, x: 140 } : p) }), /0\.\.100/);
  assert.throws(() => validateCustom({ players: base.map((p) => p.role === "GK" ? { ...p, role: "CB" } : p) }), /one GK/);
});

test("demo is deterministic, fictional, dated 2026-12-18; grafico deterministic", () => {
  const d1 = executarDemo(), d2 = executarDemo();
  assert.deepEqual(d1, d2);
  assert.equal(d1.date, "2026-12-18");
  assert.equal(d1.fictional, true);
  assert.equal(d1.catalog.length, 8);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("#38bdf8"));
});
