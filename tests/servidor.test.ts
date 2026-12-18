import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

let server: Server, base: string;
before(async () => {
  server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

test("default port is 17010 and health answers the contract", async () => {
  assert.equal(PORTA_PADRAO, 17010);
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1701", porta: 17010 });
});

test("GET / serves the magnet board; /api/demo is deterministic", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("pitch") && html.includes("#38bdf8"));
  const d1 = await (await fetch(`${base}/api/demo`)).json();
  const d2 = await (await fetch(`${base}/api/demo`)).json();
  assert.deepEqual(d1, d2);
  assert.equal(d1.comparison.a.name, "4-3-3");
});

test("POST /api/compare compares and rejects bad input with 400", async () => {
  const ok = await fetch(`${base}/api/compare`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ a: "4-3-3", b: "5-3-2" }),
  });
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.equal(body.formations.length, 2);
  assert.equal(body.formations[0].players.length, 11);
  const bad = await fetch(`${base}/api/compare`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ a: "nope", b: "4-4-2" }),
  });
  assert.equal(bad.status, 400);
  assert.equal((await fetch(`${base}/api/nope`)).status, 404);
});
