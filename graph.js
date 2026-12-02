const pontos = [
  { id: "A", nome: "Bloco A", tipo: "local", x: 502, y: 362 },
  { id: "B", nome: "Bloco B", tipo: "local", x: 497, y: 299 },
  { id: "D", nome: "Bloco D", tipo: "local", x: 411, y: 112 },
  { id: "E", nome: "Bloco E", tipo: "local", x: 712, y: 345 },
  { id: "F", nome: "Bloco F", tipo: "local", x: 768, y: 281 },
  { id: "K", nome: "Bloco K", tipo: "local", x: 946, y: 319 },
  { id: "L", nome: "Bloco L", tipo: "local", x: 940, y: 205 },
  { id: "I", nome: "Biblioteca", tipo: "local", x: 968, y: 447 },
  { id: "N", nome: "Restaurante Universitário", tipo: "local", x: 290, y: 372 },
  { id: "O", nome: "Quadra Poliesportiva", tipo: "local", x: 200, y: 228 },
  { id: "P", nome: "Local P (a confirmar)", tipo: "local", x: 139, y: 133 },
  { id: "Q", nome: "Local Q (a confirmar)", tipo: "local", x: 818, y: 277 },
  { id: "S", nome: "Local S (a confirmar)", tipo: "local", x: 220, y: 130 },
  { id: "20", nome: "Bloco 20", tipo: "local", x: 1168, y: 246 },
  { id: "21", nome: "Bloco 21", tipo: "local", x: 1190, y: 352 },
  { id: "ES", nome: "Estufas", tipo: "local", x: 327, y: 118 },
  { id: "G", nome: "Guarita", tipo: "local", x: 621, y: 429 },
  { id: "EM", nome: "Estação Meteorológica", tipo: "local", x: 1165, y: 459 },

  { id: "J1", nome: "Calçada norte (frente P)", tipo: "passagem", x: 139, y: 155 },
  { id: "J2", nome: "Calçada norte (frente S)", tipo: "passagem", x: 220, y: 155 },
  { id: "J3", nome: "Calçada norte × lateral da quadra", tipo: "passagem", x: 268, y: 158 },
  { id: "J4", nome: "Calçada norte (frente Estufas)", tipo: "passagem", x: 327, y: 152 },
  { id: "J5", nome: "Calçada norte (frente D)", tipo: "passagem", x: 411, y: 152 },
  { id: "J6", nome: "Eixo central (norte)", tipo: "passagem", x: 618, y: 152 },
  { id: "J7", nome: "Eixo central × via interna", tipo: "passagem", x: 618, y: 250 },
  { id: "J8", nome: "Praça central", tipo: "passagem", x: 634, y: 324 },
  { id: "J9", nome: "Praça sul (acesso à guarita)", tipo: "passagem", x: 646, y: 390 },
  { id: "J10", nome: "Lateral da quadra", tipo: "passagem", x: 268, y: 250 },
  { id: "J11", nome: "Passagem oeste (A/B × RU)", tipo: "passagem", x: 402, y: 327 },
  { id: "J12", nome: "Corredor entre A e B", tipo: "passagem", x: 500, y: 327 },
  { id: "J13", nome: "Via interna (frente F)", tipo: "passagem", x: 768, y: 250 },
  { id: "J14", nome: "Via interna (frente Q)", tipo: "passagem", x: 818, y: 252 },
  { id: "J15", nome: "Via interna (frente L)", tipo: "passagem", x: 900, y: 246 },
  { id: "J16", nome: "Via leste", tipo: "passagem", x: 1065, y: 262 },
  { id: "J17", nome: "Passagem entre E, F, Q e K", tipo: "passagem", x: 838, y: 310 },
  { id: "J18", nome: "Calçada sul do Bloco K", tipo: "passagem", x: 928, y: 366 },
  { id: "J19", nome: "Caminho da Biblioteca", tipo: "passagem", x: 926, y: 400 },
  { id: "J20", nome: "Passagem K × Bloco 21", tipo: "passagem", x: 1072, y: 362 }
];

const caminhos = [
  { id: "C01", de: "P", para: "J1", metros: 11, estimado: true, via: [] },
  { id: "C02", de: "S", para: "J2", metros: 13, estimado: true, via: [] },
  { id: "C03", de: "ES", para: "J4", metros: 17, estimado: true, via: [] },
  { id: "C04", de: "D", para: "J5", metros: 20, estimado: true, via: [] },
  { id: "C05", de: "O", para: "J10", metros: 36, estimado: true, via: [] },
  { id: "C06", de: "N", para: "J11", metros: 71, estimado: true, via: [[300, 338], [390, 338]] },
  { id: "C07", de: "A", para: "J12", metros: 18, estimado: true, via: [] },
  { id: "C08", de: "B", para: "J12", metros: 14, estimado: true, via: [] },
  { id: "C09", de: "A", para: "J9", metros: 89, estimado: true, via: [[502, 395], [630, 395]] },
  { id: "C10", de: "E", para: "J8", metros: 40, estimado: true, via: [[665, 335]] },
  { id: "C11", de: "E", para: "J9", metros: 45, estimado: true, via: [[700, 378]] },
  { id: "C12", de: "E", para: "J17", metros: 71, estimado: true, via: [[740, 312]] },
  { id: "C13", de: "F", para: "J13", metros: 16, estimado: true, via: [] },
  { id: "C14", de: "F", para: "J17", metros: 49, estimado: true, via: [[768, 308]] },
  { id: "C15", de: "Q", para: "J14", metros: 13, estimado: true, via: [] },
  { id: "C16", de: "Q", para: "J17", metros: 25, estimado: true, via: [[818, 306]] },
  { id: "C17", de: "L", para: "J15", metros: 29, estimado: true, via: [] },
  { id: "C18", de: "K", para: "J16", metros: 124, estimado: true, via: [[1060, 280], [1000, 280]] },
  { id: "C19", de: "K", para: "J17", metros: 54, estimado: true, via: [] },
  { id: "C20", de: "K", para: "J18", metros: 25, estimado: true, via: [] },
  { id: "C21", de: "20", para: "J16", metros: 57, estimado: true, via: [[1072, 246]] },
  { id: "C22", de: "21", para: "J20", metros: 59, estimado: true, via: [] },
  { id: "C23", de: "I", para: "J19", metros: 44, estimado: true, via: [[926, 446]] },
  { id: "C24", de: "G", para: "J9", metros: 26, estimado: true, via: [[640, 420]] },
  { id: "C25", de: "EM", para: "J20", metros: 71, estimado: true, via: [[1150, 410]] },
  { id: "C26", de: "J1", para: "J2", metros: 41, estimado: true, via: [] },
  { id: "C27", de: "J2", para: "J3", metros: 24, estimado: true, via: [] },
  { id: "C28", de: "J3", para: "J4", metros: 30, estimado: true, via: [] },
  { id: "C29", de: "J4", para: "J5", metros: 42, estimado: true, via: [] },
  { id: "C30", de: "J5", para: "J6", metros: 104, estimado: true, via: [] },
  { id: "C31", de: "J3", para: "J10", metros: 46, estimado: true, via: [] },
  { id: "C32", de: "J10", para: "J11", metros: 77, estimado: true, via: [[395, 322]] },
  { id: "C33", de: "J11", para: "J12", metros: 49, estimado: true, via: [] },
  { id: "C34", de: "J12", para: "J8", metros: 67, estimado: true, via: [] },
  { id: "C35", de: "J6", para: "J7", metros: 49, estimado: true, via: [] },
  { id: "C36", de: "J7", para: "J8", metros: 39, estimado: true, via: [[620, 305]] },
  { id: "C37", de: "J8", para: "J9", metros: 34, estimado: true, via: [[640, 355]] },
  { id: "C38", de: "J7", para: "J13", metros: 75, estimado: true, via: [] },
  { id: "C39", de: "J13", para: "J14", metros: 25, estimado: true, via: [] },
  { id: "C40", de: "J14", para: "J15", metros: 41, estimado: true, via: [] },
  { id: "C41", de: "J15", para: "J16", metros: 83, estimado: true, via: [] },
  { id: "C42", de: "J8", para: "J17", metros: 104, estimado: true, via: [[665, 310]] },
  { id: "C43", de: "J9", para: "J19", metros: 143, estimado: true, via: [[660, 404]] },
  { id: "C44", de: "J19", para: "J18", metros: 17, estimado: true, via: [] },
  { id: "C45", de: "J18", para: "J20", metros: 72, estimado: true, via: [] },
  { id: "C46", de: "J16", para: "J20", metros: 50, estimado: true, via: [[1072, 330]] }
];

class Grafo {
  constructor(lista, ligacoes) {
    this.nos = new Map();
    this.adj = new Map();
    this.arestas = [];

    for (const p of lista) {
      this.nos.set(p.id, p);
      this.adj.set(p.id, []);
    }
    for (const c of ligacoes) this.addAresta(c);
  }

  addAresta(c) {
    if (!this.nos.has(c.de) || !this.nos.has(c.para)) {
      console.warn("aresta invalida: " + c.id);
      return;
    }
    this.adj.get(c.de).push({ no: c.para, peso: c.metros, aresta: c });
    this.adj.get(c.para).push({ no: c.de, peso: c.metros, aresta: c });
    this.arestas.push(c);
  }

  getAresta(a, b) {
    const item = this.adj.get(a).find((x) => x.no === b);
    return item ? item.aresta : null;
  }

  getLocais() {
    return [...this.nos.values()].filter((n) => n.tipo === "local");
  }

  dijkstra(origem, destino) {
    const dist = new Map();
    const ant = new Map();
    const vis = new Set();

    for (const id of this.nos.keys()) {
      dist.set(id, Infinity);
      ant.set(id, null);
    }
    dist.set(origem, 0);

    while (vis.size < this.nos.size) {
      let atual = null;
      for (const [id, d] of dist) {
        if (!vis.has(id) && (atual === null || d < dist.get(atual))) atual = id;
      }
      if (atual === null || dist.get(atual) === Infinity) break;
      if (atual === destino) break;

      vis.add(atual);

      if (atual !== origem && this.nos.get(atual).tipo === "local") continue;

      for (const { no, peso } of this.adj.get(atual)) {
        if (vis.has(no)) continue;
        const novaDist = dist.get(atual) + peso;
        if (novaDist < dist.get(no)) {
          dist.set(no, novaDist);
          ant.set(no, atual);
        }
      }
    }

    if (dist.get(destino) === Infinity) {
      return { ok: false, rota: [], total: Infinity, trechos: [] };
    }

    const rota = [];
    for (let v = destino; v !== null; v = ant.get(v)) rota.unshift(v);

    const trechos = [];
    for (let i = 1; i < rota.length; i++) trechos.push(this.getAresta(rota[i - 1], rota[i]));

    return { ok: true, rota, total: dist.get(destino), trechos };
  }
}
