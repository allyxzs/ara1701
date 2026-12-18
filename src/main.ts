// main.ts — CLI of ARA 1701 Football Formation Lab.
//   bin/ara1701 demo [--json]
//   bin/ara1701 compare exemplo/formacoes.json [--json]
//   bin/ara1701 grafico [file.svg]
//   bin/ara1701 serve [--porta 17010]
//   bin/ara1701 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { compareInput, ErroFormacao, FORMATION_NAMES } from "./formacao.ts";
import { executarDemo, relatorioComparacao, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1701 · Football Formation Lab ${VERSAO}
Pin two shapes on the magnet board and measure the space between the magnets.

Compares football formations on a 0–100 pitch (x lateral, y depth):
width, depth, compactness, nearest-neighbour spacing, line gaps,
left/right balance, central/wide occupation and role counts become
compact/width/attack/defence/balance/overall scores (0–100).
Catalog: ${FORMATION_NAMES.join(", ")} — or your own 11 players.
It is a coaching model, not tracking data.

Usage:
  ./bin/ara1701 demo                            offline demo (4-3-3 vs 3-5-2 + catalog)
  ./bin/ara1701 demo --json                     the same demo as JSON
  ./bin/ara1701 compare exemplo/formacoes.json  compare from a JSON file
  ./bin/ara1701 compare file.json --json        full comparison as JSON
  ./bin/ara1701 grafico                         print assets/grafico.svg
  ./bin/ara1701 grafico out.svg                 write the chart to out.svg
  ./bin/ara1701 serve                           magnet board at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1701 --version                       version
  ./bin/ara1701 help                            this help

Input JSON: {"a":"4-3-3","b":"3-5-2"}, {"formations":[A,B]}, where each
side is a catalog name or {"name":"mine","players":[{"role":"GK","x":50,"y":5}, …11 players]}.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1701 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "compare" || cmd === "comparar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroFormacao("usage: ara1701 compare <formacoes.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroFormacao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const { comparison, formations } = compareInput(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify({ comparison, formations }, null, 2)
        : relatorioComparacao(comparison, `comparison of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroFormacao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
