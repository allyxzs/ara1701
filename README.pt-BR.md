# ARA 1701 · Laboratório de Formações de Futebol

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1701 Laboratório de Formações](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1701" width="96" align="left">

**Fixe dois desenhos no quadro de ímãs e meça o espaço entre os ímãs —
formações, espaçamento e papéis, comparados localmente.**

O ARA 1701 compara formações de futebol num campo 0–100 (x = lateral,
y = profundidade a partir do próprio gol): largura, profundidade,
compactação, vizinho mais próximo médio, distâncias entre linhas,
equilíbrio esquerda/direita, ocupação central e pelas pontas e contagem
de papéis viram notas de compactação / largura / ataque / defesa /
equilíbrio / geral (0–100) com um veredito frente a frente. Oito
desenhos do catálogo (4-4-2, 4-3-3, 3-5-2, 4-2-3-1, 5-3-2, 3-4-3,
4-1-4-1, 4-5-1) ou os seus próprios 11 jogadores. Tudo roda na sua
máquina: sem conta, sem telemetria, sem rede externa, zero dependências
(só a biblioteca padrão do Node 22+).

<br clear="left">

![Quadro de ímãs com o duelo de métricas](assets/print.png)

## O que faz

- **Catálogo + desenhos personalizados** — 8 formações com papéis
  nomeados (GK, LB, LCB, …) e caráter próprio de largura/altura de
  linha, ou um time de 11 com as suas coordenadas.
- **Métricas de espaçamento** — largura, profundidade, compactação
  (distância média ao centroide), vizinho mais próximo médio,
  distâncias defesa→meio e meio→ataque, equilíbrio, ocupação central e
  pelas pontas.
- **Notas e veredito** — compactação, largura, ataque, defesa,
  equilíbrio e geral (0–100) por desenho, diferenças, quem vence cada
  métrica e a vantagem geral.
- **Quadro de ímãs trilíngue** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência
  salva em `localStorage`. O herói é o campo vertical: ímãs azuis para
  a formação A, fantasma verde tracejado da B, toque num ímã para ver
  papel e coordenadas, troque os lados com um toque.

![Notas das formações, geradas pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1701 demo
ARA 1701 Football Formation Lab — demo (fictional formations) (2026-12-18)
4-3-3 vs 3-5-2: verdict edge:4-3-3 · wins 4-3-3 [attack, defence, overall] · 3-5-2 [compact, width]

metric                4-3-3  3-5-2   delta
compact score    42.68  49.69   -7.01
width score      89.11  89.76   -0.65
attack score     87.44  64.77  +22.67
defence score    69.37  62.88   +6.49
balance score      100    100   0
overall score    77.72  73.42   +4.3

Spacing: 4-3-3 width 87.36, depth 55.13, compactness 35.25, nearest 26.59, centroid y 48.88
         3-5-2 width 88, depth 53.27, compactness 32.14, nearest 24.37, centroid y 45.54
Line gaps (def→mid / mid→att): 4-3-3 25.28/26.55 · 3-5-2 25.58/26.33
Roles 4-3-3: GK LB LCB RCB RB LCM CM RCM LW ST RW
Roles 3-5-2: GK LCB CB RCB LM LCM CM RCM RM LS RS

Catalog ranked by overall score:
  4-3-3    overall  77.72  width  87.36  compact  42.68  attack  87.44  defence  69.37
  5-3-2    overall  77.26  width  83.72  compact  50.28  attack  59.82  defence  90.82
  ...
```

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação.

```console
./bin/ara1701 demo                            # demo offline
./bin/ara1701 demo --json                     # demo em JSON
./bin/ara1701 compare exemplo/formacoes.json  # comparar de um arquivo JSON
./bin/ara1701 compare arquivo.json --json     # comparação completa em JSON
./bin/ara1701 grafico                         # imprime assets/grafico.svg
./bin/ara1701 serve                           # quadro em http://127.0.0.1:17010/
./bin/ara1701 --version
make check                                    # testes + gráfico/demo determinísticos
```

JSON de entrada: `{"a":"4-3-3","b":"3-5-2"}` ou
`{"formations":[A,B]}`, onde cada lado é um nome do catálogo ou um
desenho personalizado:
`{"name":"meu","players":[{"role":"GK","x":50,"y":5}, …]}` com
exatamente 11 jogadores, um GK, coordenadas em 0..100.

## API (só local, 127.0.0.1:17010)

| Rota | O quê |
|---|---|
| `GET /` | página trilíngue do quadro de ímãs |
| `GET /api/health` | `{"ok":true,"agente":"ara1701","porta":17010}` |
| `GET /api/demo` | demo determinística em JSON |
| `GET /api/formations` | nomes do catálogo |
| `POST /api/compare` | corpo como o JSON acima; comparação + os dois desenhos |

## Testes

```console
node --test tests/*.test.ts   # ou: make test
```

Métricas e validação do núcleo, contrato HTTP e cobertura trilíngue
(mesmo conjunto de chaves i18n em EN/PT/ES, seletor, inglês padrão,
preferência salva, os três READMEs se linkando).

## Privacidade e limites honestos

- Local e privado: o servidor escuta só em `127.0.0.1:17010`, sem rede
  externa, sem CDN, sem telemetria, zero dependências.
- As posições são um **modelo de treinador** num campo normalizado
  0–100, não dados de rastreamento: sem jogadores reais, sem
  adversário, sem fases do jogo, sem fadiga. As notas são heurísticas
  transparentes para comparar desenhos, não previsão de resultado — um
  bom treinador ainda vence uma fórmula.
- A demo usa formações fictícias e data de referência fixa (2026-12-18)
  para a saída ser determinística byte a byte.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
