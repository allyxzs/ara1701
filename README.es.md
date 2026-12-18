# ARA 1701 · Laboratorio de Formaciones de Fútbol

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1701 Laboratorio de Formaciones](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1701" width="96" align="left">

**Fija dos dibujos en el tablero de imanes y mide el espacio entre los
imanes: formaciones, espaciamiento y roles, comparados localmente.**

ARA 1701 compara formaciones de fútbol en un campo 0–100 (x = lateral,
y = profundidad desde tu propia portería): anchura, profundidad,
compacidad, vecino más cercano medio, distancias entre líneas,
equilibrio izquierda/derecha, ocupación central y por las bandas y
conteo de roles se convierten en notas de compacidad / anchura /
ataque / defensa / equilibrio / general (0–100) con un veredicto cara a
cara. Ocho dibujos del catálogo (4-4-2, 4-3-3, 3-5-2, 4-2-3-1, 5-3-2,
3-4-3, 4-1-4-1, 4-5-1) o tus propios 11 jugadores. Todo corre en tu
máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias
(solo la biblioteca estándar de Node 22+).

<br clear="left">

![Tablero de imanes con el duelo de métricas](assets/print.png)

## Qué hace

- **Catálogo + dibujos personalizados** — 8 formaciones con roles
  nombrados (GK, LB, LCB, …) y carácter propio de anchura/altura de
  línea, o un equipo de 11 con tus coordenadas.
- **Métricas de espaciamiento** — anchura, profundidad, compacidad
  (distancia media al centroide), vecino más cercano medio, distancias
  defensa→medio y medio→ataque, equilibrio, ocupación central y por
  las bandas.
- **Notas y veredicto** — compacidad, anchura, ataque, defensa,
  equilibrio y general (0–100) por dibujo, diferencias, quién gana
  cada métrica y la ventaja general.
- **Tablero de imanes trilingüe** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es el campo
  vertical: imanes azules para la formación A, fantasma verde
  discontinuo de la B, toca un imán para ver rol y coordenadas,
  intercambia los lados con un toque.

![Notas de las formaciones, generadas por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```console
./bin/ara1701 demo                            # demo sin conexión
./bin/ara1701 demo --json                     # demo en JSON
./bin/ara1701 compare exemplo/formacoes.json  # comparar desde un JSON
./bin/ara1701 compare archivo.json --json     # comparación completa en JSON
./bin/ara1701 grafico                         # imprime assets/grafico.svg
./bin/ara1701 serve                           # tablero en http://127.0.0.1:17010/
./bin/ara1701 --version
make check                                    # pruebas + gráfico/demo determinísticos
```

JSON de entrada: `{"a":"4-3-3","b":"3-5-2"}` o
`{"formations":[A,B]}`, donde cada lado es un nombre del catálogo o un
dibujo personalizado:
`{"name":"mio","players":[{"role":"GK","x":50,"y":5}, …]}` con
exactamente 11 jugadores, un GK, coordenadas en 0..100.

## API (solo local, 127.0.0.1:17010)

| Ruta | Qué |
|---|---|
| `GET /` | página trilingüe del tablero de imanes |
| `GET /api/health` | `{"ok":true,"agente":"ara1701","porta":17010}` |
| `GET /api/demo` | demo determinística en JSON |
| `GET /api/formations` | nombres del catálogo |
| `POST /api/compare` | cuerpo como el JSON anterior; comparación + ambos dibujos |

## Pruebas

```console
node --test tests/*.test.ts   # o: make test
```

Métricas y validación del núcleo, contrato HTTP y cobertura trilingüe
(mismo conjunto de claves i18n en EN/PT/ES, selector, inglés por
defecto, preferencia guardada, los tres README enlazándose).

## Privacidad y límites honestos

- Local y privado: el servidor escucha solo en `127.0.0.1:17010`, sin
  red externa, sin CDN, sin telemetría, cero dependencias.
- Las posiciones son un **modelo de entrenador** en un campo normalizado
  0–100, no datos de seguimiento: sin jugadores reales, sin rival, sin
  fases del juego, sin fatiga. Las notas son heurísticas transparentes
  para comparar dibujos, no una predicción de resultados: un buen
  entrenador sigue ganando a una fórmula.
- La demo usa formaciones ficticias y fecha de referencia fija
  (2026-12-18) para que la salida sea determinística byte a byte.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
