// pagina.ts — trilingual formation magnet board (EN default / PT / ES).
// Dark premium dashboard, sky accent #38bdf8, draggable-look magnets on a
// vertical pitch, A/B formation pills, ghost overlay, metric duel bars.
import { FORMATION_NAMES } from "./formacao.ts";

export const DICIONARIOS = {
  en: {
    title: "Football Formation Lab", kicker: "ARA 1701 · tactics board",
    slogan: "Pin two shapes on the magnet board and measure the space between the magnets.",
    formationA: "Formation A", formationB: "Formation B", swap: "Swap A ⇄ B",
    overlay: "Ghost overlay of B", boardHint: "Tap a magnet to inspect its role and coordinates.",
    duel: "Metric duel", compact: "Compactness", width: "Width", attack: "Attack",
    defence: "Defence", balance: "Balance", overall: "Overall",
    spacing: "Spacing detail", depth: "Depth", nearest: "Mean nearest neighbour",
    centroidY: "Centroid height", lineGaps: "Line gaps def→mid / mid→att",
    central: "Central share", wide: "Wide share", roles: "Roles",
    verdict: "Verdict", even: "Even duel — the shapes trade strengths.",
    edge: "Edge to", wins: "wins", player: "Magnet", line: "Line",
    goalkeeper: "goalkeeper", defenceLine: "defence", midfieldLine: "midfield", attackLine: "attack",
    coords: "x (lateral) · y (depth)", pickMagnet: "No magnet selected yet.",
    catalog: "Catalog by overall score", loading: "Loading the board…",
    error: "Could not load the comparison.", local: "Local only · 127.0.0.1:17010 · no tracking data, a coaching model on a 0–100 pitch.",
    note_balanced: "balanced classic", note_wide: "wide front three", note_overload: "midfield overload",
    note_pivot: "double pivot", note_low: "low block", note_front: "front-foot",
    note_single: "single pivot", note_compact: "compact midfield", note_custom: "custom shape",
  },
  pt: {
    title: "Laboratório de Formações", kicker: "ARA 1701 · prancheta tática",
    slogan: "Fixe dois desenhos no quadro de ímãs e meça o espaço entre os ímãs.",
    formationA: "Formação A", formationB: "Formação B", swap: "Trocar A ⇄ B",
    overlay: "Fantasma da formação B", boardHint: "Toque num ímã para ver papel e coordenadas.",
    duel: "Duelo de métricas", compact: "Compactação", width: "Largura", attack: "Ataque",
    defence: "Defesa", balance: "Equilíbrio", overall: "Geral",
    spacing: "Detalhe do espaçamento", depth: "Profundidade", nearest: "Vizinho mais próximo (média)",
    centroidY: "Altura do centroide", lineGaps: "Distâncias def→meio / meio→ataque",
    central: "Ocupação central", wide: "Ocupação pelas pontas", roles: "Papéis",
    verdict: "Veredito", even: "Duelo empatado — os desenhos trocam forças.",
    edge: "Vantagem para", wins: "vence", player: "Ímã", line: "Linha",
    goalkeeper: "goleiro", defenceLine: "defesa", midfieldLine: "meio-campo", attackLine: "ataque",
    coords: "x (lateral) · y (profundidade)", pickMagnet: "Nenhum ímã selecionado ainda.",
    catalog: "Catálogo por nota geral", loading: "Carregando o quadro…",
    error: "Não foi possível carregar a comparação.", local: "Só local · 127.0.0.1:17010 · sem dados de rastreamento, modelo de treinador num campo 0–100.",
    note_balanced: "clássico equilibrado", note_wide: "trio de frente aberto", note_overload: "superioridade no meio",
    note_pivot: "dupla de volantes", note_low: "bloco baixo", note_front: "pressão alta",
    note_single: "volante único", note_compact: "meio compacto", note_custom: "desenho personalizado",
  },
  es: {
    title: "Laboratorio de Formaciones", kicker: "ARA 1701 · pizarra táctica",
    slogan: "Fija dos dibujos en el tablero de imanes y mide el espacio entre los imanes.",
    formationA: "Formación A", formationB: "Formación B", swap: "Intercambiar A ⇄ B",
    overlay: "Fantasma de la formación B", boardHint: "Toca un imán para ver su rol y coordenadas.",
    duel: "Duelo de métricas", compact: "Compacidad", width: "Anchura", attack: "Ataque",
    defence: "Defensa", balance: "Equilibrio", overall: "General",
    spacing: "Detalle del espaciamiento", depth: "Profundidad", nearest: "Vecino más cercano (media)",
    centroidY: "Altura del centroide", lineGaps: "Distancias def→medio / medio→ataque",
    central: "Ocupación central", wide: "Ocupación por las bandas", roles: "Roles",
    verdict: "Veredicto", even: "Duelo empatado: los dibujos intercambian fortalezas.",
    edge: "Ventaja para", wins: "gana", player: "Imán", line: "Línea",
    goalkeeper: "portero", defenceLine: "defensa", midfieldLine: "mediocampo", attackLine: "ataque",
    coords: "x (lateral) · y (profundidad)", pickMagnet: "Ningún imán seleccionado todavía.",
    catalog: "Catálogo por nota general", loading: "Cargando el tablero…",
    error: "No se pudo cargar la comparación.", local: "Solo local · 127.0.0.1:17010 · sin datos de seguimiento, modelo de entrenador en un campo 0–100.",
    note_balanced: "clásico equilibrado", note_wide: "trío de ataque abierto", note_overload: "superioridad en el medio",
    note_pivot: "doble pivote", note_low: "bloque bajo", note_front: "presión alta",
    note_single: "pivote único", note_compact: "medio compacto", note_custom: "dibujo personalizado",
  },
} as const;

export type Lang = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const pills = (side: string, active: string) => FORMATION_NAMES.map((n) =>
    `<button class="pill${n === active ? " on" : ""}" data-side="${side}" data-name="${n}">${n}</button>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1701 · Football Formation Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,rgba(56,189,248,.22),transparent),radial-gradient(700px 420px at -10% 110%,rgba(163,230,53,.10),transparent),#050d16;color:#e8f6ff}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
.kicker{letter-spacing:.18em;text-transform:uppercase;font-size:12px;color:#38bdf8;font-weight:700}
h1{margin:4px 0 6px;font-size:clamp(28px,5vw,44px);line-height:1.05}
.slogan{color:#9fc6da;max-width:620px;margin:0}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);border:1px solid rgba(56,189,248,.35);border-radius:999px;padding:4px}
.langs button{border:0;background:transparent;color:#9fc6da;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#38bdf8;color:#04263a}
.grid{display:grid;grid-template-columns:minmax(300px,460px) 1fr;gap:18px;margin-top:20px}
@media(max-width:820px){.grid{grid-template-columns:1fr}}
.card{background:rgba(13,30,46,.72);border:1px solid rgba(56,189,248,.25);border-radius:22px;padding:18px;backdrop-filter:blur(10px);box-shadow:0 18px 40px rgba(0,0,0,.35)}
.card h2{margin:0 0 12px;font-size:17px}
label.lab{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8fb8cf;margin:12px 0 7px}
.pills{display:flex;flex-wrap:wrap;gap:6px}
.pill{border:1px solid rgba(56,189,248,.4);background:rgba(56,189,248,.08);color:#cfeeff;border-radius:999px;padding:6px 12px;cursor:pointer;font-family:ui-monospace,monospace;font-weight:700}
.pill.on{background:#38bdf8;color:#04263a}
.pill.b.on{background:#a3e635;border-color:#a3e635;color:#1c2b05}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}
.btn{border:0;border-radius:999px;padding:9px 16px;background:linear-gradient(90deg,#38bdf8,#22d3ee);color:#04263a;font-weight:800;cursor:pointer}
.switch{display:flex;gap:8px;align-items:center;color:#cfeeff;cursor:pointer}
.pitch{position:relative;aspect-ratio:68/92;border-radius:18px;overflow:hidden;border:2px solid rgba(232,246,255,.55);
background:repeating-linear-gradient(0deg,#0a2e22 0 46px,#0c3829 46px 92px);margin-top:14px}
.pitch:before{content:"";position:absolute;left:6%;right:6%;top:4%;bottom:4%;border:2px solid rgba(232,246,255,.55);border-radius:6px}
.pitch .half{position:absolute;left:6%;right:6%;top:50%;border-top:2px solid rgba(232,246,255,.55)}
.pitch .circle{position:absolute;left:50%;top:50%;width:34%;aspect-ratio:1;transform:translate(-50%,-50%);border:2px solid rgba(232,246,255,.55);border-radius:50%}
.pitch .box{position:absolute;left:28%;width:44%;height:13%;border:2px solid rgba(232,246,255,.55)}
.pitch .box.top{top:4%;border-top:0}.pitch .box.bot{bottom:4%;border-bottom:0}
.magnet{position:absolute;transform:translate(-50%,50%);width:44px;height:44px;border-radius:50%;border:3px solid #e8f6ff;
background:radial-gradient(circle at 32% 28%,#bae6fd,#0284c7 70%);color:#fff;font:800 11px ui-monospace,monospace;
display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 14px rgba(0,0,0,.5);z-index:2;padding:0}
.magnet:hover{outline:3px solid rgba(56,189,248,.55)}
.magnet.ghost{background:rgba(163,230,53,.16);border:2px dashed #a3e635;color:#d9f99d;box-shadow:none;z-index:1;width:38px;height:38px}
.hint{color:#8fb8cf;font-size:13px;margin:10px 0 0}
.big{display:flex;flex-wrap:wrap;gap:12px}
.score{flex:1 1 150px;background:rgba(255,255,255,.05);border-radius:16px;padding:14px}
.score .n{font-size:40px;font-weight:900;line-height:1}
.score.a .n{color:#38bdf8}.score.b .n{color:#a3e635}
.score .s{color:#9fc6da;font-size:13px;margin-top:5px}
.duel{margin-top:16px;display:grid;gap:10px}
.duel .d{display:grid;grid-template-columns:minmax(90px,150px) 1fr 44px;gap:10px;align-items:center;font-size:14px}
.bar{height:12px;background:rgba(255,255,255,.08);border-radius:999px;position:relative;overflow:hidden}
.bar i{position:absolute;left:0;top:0;bottom:0;background:#38bdf8;border-radius:999px}
.bar u{position:absolute;left:0;top:0;bottom:0;background:rgba(163,230,53,.75);border-radius:999px;text-decoration:none;mix-blend-mode:screen}
table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}
td,th{padding:7px 6px;border-bottom:1px solid rgba(255,255,255,.08);text-align:right}
td:first-child,th:first-child{text-align:left;color:#9fc6da}
.mono{font-family:ui-monospace,monospace}
footer{color:#7ea6bc;font-size:13px;margin-top:18px}
</style>
</head>
<body>
<div class="wrap">
<header>
<div><div class="kicker" data-i18n="kicker"></div><h1 data-i18n="title"></h1><p class="slogan" data-i18n="slogan"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
</nav>
</header>
<div class="grid">
<section class="card">
<label class="lab" data-i18n="formationA"></label><div class="pills" id="pillsA">${pills("a", "4-3-3")}</div>
<label class="lab" data-i18n="formationB"></label><div class="pills" id="pillsB">${pills("b", "3-5-2")}</div>
<div class="row"><button class="btn" id="swap" data-i18n="swap"></button>
<label class="switch"><input type="checkbox" id="overlay" checked> <span data-i18n="overlay"></span></label></div>
<div class="pitch" id="pitch"><div class="half"></div><div class="circle"></div><div class="box top"></div><div class="box bot"></div></div>
<p class="hint" data-i18n="boardHint"></p>
<p class="hint mono" id="magnetInfo"></p>
</section>
<section>
<div class="card"><h2 data-i18n="duel"></h2><div id="duelBox"><p data-i18n="loading"></p></div></div>
<div class="card" style="margin-top:18px"><h2 data-i18n="spacing"></h2><div id="spacingBox"></div></div>
<div class="card" style="margin-top:18px"><h2 data-i18n="catalog"></h2><div id="catalogBox"></div></div>
</section>
</div>
<footer data-i18n="local"></footer>
</div>
<script id="i18n-data" type="application/json">${JSON.stringify(DICIONARIOS)}</script>
<script>
var I18N=JSON.parse(document.getElementById("i18n-data").textContent);
var lang=localStorage.getItem("ara1701-lang") || "en";
if(!I18N[lang])lang="en";
var state={a:"4-3-3",b:"3-5-2",data:null,catalog:[],sel:null};
function t(k){return I18N[lang][k]||k}
function noteKey(n){return {"balanced-classic":"note_balanced","wide-front-three":"note_wide","midfield-overload":"note_overload","double-pivot":"note_pivot","low-block":"note_low","front-foot":"note_front","single-pivot":"note_single","compact-midfield":"note_compact"}[n]||"note_custom"}
function lineKey(l){return l==="goalkeeper"?"goalkeeper":l==="defence"?"defenceLine":l==="midfield"?"midfieldLine":"attackLine"}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  document.title="ARA 1701 · "+t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"))});
  document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang")===lang)});
  render();
}
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){
  lang=b.getAttribute("data-lang");localStorage.setItem("ara1701-lang",lang);applyLang();
})});
function markPills(){
  document.querySelectorAll(".pill").forEach(function(p){
    var side=p.getAttribute("data-side");
    p.classList.toggle("b",side==="b");
    p.classList.toggle("on",p.getAttribute("data-name")===state[side]);
  });
}
document.querySelectorAll(".pill").forEach(function(p){p.addEventListener("click",function(){
  state[p.getAttribute("data-side")]=p.getAttribute("data-name");state.sel=null;load();
})});
document.getElementById("swap").addEventListener("click",function(){var x=state.a;state.a=state.b;state.b=x;load()});
document.getElementById("overlay").addEventListener("change",render);
function load(){
  markPills();
  fetch("/api/compare",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({a:state.a,b:state.b})})
  .then(function(r){return r.json()}).then(function(d){state.data=d;render()})
  .catch(function(){document.getElementById("duelBox").textContent=t("error")});
}
function magnet(p,ghost){
  var b=document.createElement("button");
  b.className="magnet"+(ghost?" ghost":"");b.textContent=p.role;
  b.style.left=(6+p.x*0.88)+"%";b.style.bottom=(4+p.y*0.92)+"%";
  b.title=p.role+" · "+p.x+", "+p.y;
  b.addEventListener("click",function(){state.sel=p;renderInfo()});
  return b;
}
function renderInfo(){
  var el=document.getElementById("magnetInfo");
  if(!state.sel){el.textContent=t("pickMagnet");return}
  var p=state.sel;
  el.textContent=t("player")+" "+p.role+" · "+t("line")+": "+t(lineKey(p.line))+" · "+t("coords")+": "+p.x+" · "+p.y;
}
function render(){
  markPills();renderInfo();
  var pitch=document.getElementById("pitch");
  pitch.querySelectorAll(".magnet").forEach(function(m){m.remove()});
  if(!state.data)return;
  var fa=state.data.formations[0],fb=state.data.formations[1],c=state.data.comparison;
  if(document.getElementById("overlay").checked)fb.players.forEach(function(p){pitch.appendChild(magnet(p,true))});
  fa.players.forEach(function(p){pitch.appendChild(magnet(p,false))});
  var keys=["compact","width","attack","defence","balance","overall"];
  var verdict=c.verdict==="even"?t("even"):t("edge")+" "+c.verdict.slice(5);
  var html='<div class="big"><div class="score a"><div class="n">'+c.a.scores.overall+'</div><div class="s">'+c.a.name+' · '+t(noteKey(fa.note))+'</div></div>'
    +'<div class="score b"><div class="n">'+c.b.scores.overall+'</div><div class="s">'+c.b.name+' · '+t(noteKey(fb.note))+'</div></div></div>'
    +'<p><strong>'+t("verdict")+':</strong> '+verdict+' · '+c.a.name+' '+t("wins")+' ['+(c.wins.a.join(", ")||"—")+'] · '+c.b.name+' '+t("wins")+' ['+(c.wins.b.join(", ")||"—")+']</p><div class="duel">';
  keys.forEach(function(k){
    html+='<div class="d"><span>'+t(k)+'</span><div class="bar"><i style="width:'+c.a.scores[k]+'%"></i><u style="width:'+c.b.scores[k]+'%"></u></div><span class="mono">'+c.a.scores[k]+" / "+c.b.scores[k]+'</span></div>';
  });
  document.getElementById("duelBox").innerHTML=html+"</div>";
  function row(label,va,vb){return "<tr><td>"+label+"</td><td class='mono'>"+va+"</td><td class='mono'>"+vb+"</td></tr>"}
  document.getElementById("spacingBox").innerHTML="<table><tr><th></th><th class='mono'>"+c.a.name+"</th><th class='mono'>"+c.b.name+"</th></tr>"
    +row(t("width"),c.a.width,c.b.width)+row(t("depth"),c.a.depth,c.b.depth)
    +row(t("nearest"),c.a.meanNearest,c.b.meanNearest)+row(t("centroidY"),c.a.centroid.y,c.b.centroid.y)
    +row(t("lineGaps"),c.a.lineGaps.defenceMidfield+" / "+c.a.lineGaps.midfieldAttack,c.b.lineGaps.defenceMidfield+" / "+c.b.lineGaps.midfieldAttack)
    +row(t("central"),c.a.centralShare+"%",c.b.centralShare+"%")+row(t("wide"),c.a.wideShare+"%",c.b.wideShare+"%")
    +row(t("roles"),c.a.roles.join(" "),c.b.roles.join(" "))+"</table>";
  if(state.catalog.length){
    var ch="<table><tr><th></th><th>"+t("overall")+"</th><th>"+t("attack")+"</th><th>"+t("defence")+"</th><th>"+t("width")+"</th></tr>";
    state.catalog.forEach(function(m){ch+="<tr><td class='mono'>"+m.name+"</td><td class='mono'>"+m.scores.overall+"</td><td class='mono'>"+m.scores.attack+"</td><td class='mono'>"+m.scores.defence+"</td><td class='mono'>"+m.width+"</td></tr>"});
    document.getElementById("catalogBox").innerHTML=ch+"</table>";
  }
}
fetch("/api/demo").then(function(r){return r.json()}).then(function(d){state.catalog=d.catalog;render()}).catch(function(){});
applyLang();load();
</script>
</body>
</html>
`;
}
