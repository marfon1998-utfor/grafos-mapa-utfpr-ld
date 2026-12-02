const g = new Grafo(pontos, caminhos);
let resultado = null;

const byId = (id) => document.getElementById(id);
const nomeDe = (id) => g.nos.get(id).nome;

function carregarSelects() {
  const locais = g.getLocais().sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { numeric: true }));
  const opts = locais.map((l) => `<option value="${l.id}">${l.nome}</option>`).join("");
  byId("origem").innerHTML = `<option value="">Selecione a origem</option>${opts}`;
  byId("destino").innerHTML = `<option value="">Selecione o destino</option>${opts}`;
}

function msg(texto, tipo = "") {
  byId("mensagem").textContent = texto;
  byId("mensagem").className = "mensagem " + tipo;
}

function calcular() {
  const origem = byId("origem").value;
  const destino = byId("destino").value;
  if (!origem || !destino) return msg("Selecione a origem e o destino.", "erro");
  if (origem === destino) return msg("Origem e destino são o mesmo local.", "erro");

  const res = g.dijkstra(origem, destino);

  if (!res.ok) {
    limparTudo();
    return msg("Não existe caminho cadastrado entre esses locais.", "erro");
  }

  resultado = res;
  msg("");
  Mapa.mostrarRota(res);
  exibirResultado(res);
}

function exibirResultado(res) {
  const temEstimativa = res.trechos.some((t) => t.estimado);
  byId("resDistancia").textContent = `${res.total} m`;
  document.querySelector(".destaque em").hidden = !temEstimativa;
  byId("resOrigem").textContent = nomeDe(res.rota[0]);
  byId("resDestino").textContent = nomeDe(res.rota[res.rota.length - 1]);
  byId("resConexoes").textContent = `${res.trechos.length} (${res.trechos.map((t) => t.id).join(", ")})`;

  byId("resPercurso").innerHTML = res.rota.map((id, i) => {
    const p = g.nos.get(id);
    const extra = i > 0 ? `<span class="trecho">+${res.trechos[i - 1].metros} m</span>` : "";
    const classe = p.tipo === "local" ? "local" : "passagem";
    return `<li class="${classe}"><b>${p.id}</b><span>${p.nome}</span>${extra}</li>`;
  }).join("");

  byId("resultado").hidden = false;
  if (window.innerWidth < 900) byId("resultado").scrollIntoView({ behavior: "smooth", block: "start" });
}

function limparTudo() {
  resultado = null;
  byId("origem").value = "";
  byId("destino").value = "";
  byId("resultado").hidden = true;
  msg("");
  Mapa.limpar();
  Mapa.resetZoom(true);
}

function desenharGrafoSimples() {
  const svg = byId("svgGrafo");
  const nos = [...g.nos.values()];
  const m = 40;
  const minX = Math.min(...nos.map((n) => n.x)) - m, maxX = Math.max(...nos.map((n) => n.x)) + m;
  const minY = Math.min(...nos.map((n) => n.y)) - m, maxY = Math.max(...nos.map((n) => n.y)) + m;
  svg.setAttribute("viewBox", `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);

  const idsTrechos = new Set(resultado ? resultado.trechos.map((t) => t.id) : []);
  const idsRota = new Set(resultado ? resultado.rota : []);

  let html = "";
  for (const a of g.arestas) {
    const p1 = g.nos.get(a.de), p2 = g.nos.get(a.para);
    const cls = idsTrechos.has(a.id) ? " ativa" : "";
    html += `<line class="g-aresta${cls}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"><title>${a.id}: ${a.metros} m</title></line>`;
    html += `<text class="g-peso${cls}" x="${(p1.x + p2.x) / 2}" y="${(p1.y + p2.y) / 2}" dy="0.35em">${a.metros}</text>`;
  }
  for (const n of nos) {
    const cls = `g-vertice ${n.tipo}${idsRota.has(n.id) ? " ativa" : ""}`;
    const r = n.tipo === "local" ? 14 : 7;
    html += `<g class="${cls}"><title>${n.nome}</title>
      <circle cx="${n.x}" cy="${n.y}" r="${r}"/>
      <text x="${n.x}" y="${n.y}" dy="0.35em">${n.id}</text></g>`;
  }
  svg.innerHTML = html;

  const qtdLocais = g.getLocais().length;
  byId("infoGrafo").textContent =
    `${g.nos.size} vértices (${qtdLocais} locais + ${g.nos.size - qtdLocais} pontos de passagem) · ` +
    `${g.arestas.length} arestas · ponderado e não direcionado` +
    (resultado ? ` · caminho: ${resultado.rota.join(" → ")} = ${resultado.total} m` : "");
}

function ajustaTopo() {
  document.documentElement.style.setProperty("--topo", document.querySelector(".topo").offsetHeight + "px");
}
ajustaTopo();
window.addEventListener("resize", ajustaTopo);

carregarSelects();
Mapa.init(g);
document.querySelector(".logo-utfpr").addEventListener("load", () => {
  ajustaTopo();
  Mapa.resetZoom();
});

byId("btnBuscar").addEventListener("click", calcular);
byId("btnLimpar").addEventListener("click", limparTudo);
byId("btnGrafo").addEventListener("click", () => {
  desenharGrafoSimples();
  byId("dialogGrafo").showModal();
});
byId("fecharGrafo").addEventListener("click", () => byId("dialogGrafo").close());
byId("dialogGrafo").addEventListener("click", (e) => {
  if (e.target === byId("dialogGrafo")) byId("dialogGrafo").close();
});
