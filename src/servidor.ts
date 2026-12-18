// servidor.ts — local HTTP API + page. 127.0.0.1 only, stdlib only.
import { createServer, type Server } from "node:http";
import { compareInput, ErroFormacao, FORMATION_NAMES } from "./formacao.ts";
import { executarDemo } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA_PADRAO = 17010;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, status: number, body: unknown): void {
  const s = JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(s) });
  res.end(s);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (req.method === "GET" && url.pathname === "/") {
        const html = paginaHtml();
        res.writeHead(200, { "content-type": "text/html; charset=utf-8", "content-length": Buffer.byteLength(html) });
        res.end(html);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara1701", porta: PORTA_PADRAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, executarDemo());
      } else if (req.method === "GET" && url.pathname === "/api/formations") {
        json(res, 200, { formations: FORMATION_NAMES });
      } else if (req.method === "POST" && (url.pathname === "/api/compare" || url.pathname === "/api/comparar")) {
        let body = "";
        req.on("data", (chunk) => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
        req.on("end", () => {
          try {
            const parsed = body.trim() ? JSON.parse(body) : {};
            json(res, 200, compareInput(parsed));
          } catch (e) {
            json(res, 400, { ok: false, error: e instanceof Error ? e.message : String(e) });
          }
        });
      } else {
        json(res, 404, { ok: false, error: "not found" });
      }
    } catch (e) {
      json(res, e instanceof ErroFormacao ? 400 : 500, { ok: false, error: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const server = criarServidor();
  server.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 1701 Football Formation Lab at http://127.0.0.1:${porta}/ (Ctrl+C to stop)`);
  });
  return server;
}
