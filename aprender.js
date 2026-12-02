const exemplo = {
  origem: "A",
  destino: "F",
  nos: {
    A: [60, 135], B: [190, 55], C: [190, 215],
    D: [330, 55], E: [330, 215], F: [460, 135]
  },
  ligacoes: [
    ["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5],
    ["C", "D", 8], ["C", "E", 10], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3]
  ]
};

function calcularPassos() {
  const ids = Object.keys(exemplo.nos);
  const viz = {};
  ids.forEach((id) => (viz[id] = []));
  exemplo.ligacoes.forEach(([a, b, p]) => {
    viz[a].push([b, p]);
    viz[b].push([a, p]);
  });

  const dist = {}, ant = {}, vis = new Set();
  ids.forEach((id) => {
    dist[id] = Infinity;
    ant[id] = null;
  });
  dist[exemplo.origem] = 0;

  const lista = [];
  const salvar = (texto, no = null, rota = []) =>
    lista.push({ texto, no, rota, dist: { ...dist }, ant: { ...ant }, vis: new Set(vis) });

  salvar(`Início: a origem <b>${exemplo.origem}</b> recebe distância <b>0</b>. Os outros vértices começam com <b>∞</b> (infinito), porque ainda não sabemos como chegar neles.`);

  while (true) {
    let u = null;
    ids.forEach((id) => {
      if (!vis.has(id) && (u === null || dist[id] < dist[u])) u = id;
    });
    if (u === null || dist[u] === Infinity) break;

    if (u === exemplo.destino) {
      vis.add(u);
      salvar(`O destino <b>${u}</b> é agora o não visitado com menor distância (<b>${dist[u]}</b>). Essa distância é definitiva: nenhum outro caminho pode ser mais curto. Fim da busca!`, u);
      break;
    }

    const itens = [];
    viz[u].forEach(([v, p]) => {
      if (vis.has(v)) return;
      const nova = dist[u] + p;
      const antes = dist[v] === Infinity ? "∞" : dist[v];
      if (nova < dist[v]) {
        dist[v] = nova;
        ant[v] = u;
        itens.push(`<li><b>${v}</b>: ${dist[u]} + ${p} = ${nova}, menor que ${antes} → <span class="ok">atualiza</span></li>`);
      } else {
        itens.push(`<li><b>${v}</b>: ${dist[u]} + ${p} = ${nova}, não é menor que ${antes} → <span class="mantem">mantém</span></li>`);
      }
    });
    vis.add(u);
    salvar(
      `Escolhemos <b>${u}</b>, o vértice não visitado com menor distância (<b>${dist[u]}</b>). Verificamos seus vizinhos:` +
      (itens.length ? `<ul>${itens.join("")}</ul>` : " nenhum vizinho novo.") +
      `<b>${u}</b> agora está visitado.`, u
    );
  }

  const rota = [];
  for (let v = exemplo.destino; v !== null; v = ant[v]) rota.unshift(v);
  salvar(`Seguindo a coluna “veio de” de trás para frente (F ← E ← D ← B ← C ← A), obtemos o menor caminho: <b>${rota.join(" → ")}</b>, com distância total <b>${dist[exemplo.destino]}</b>. Repare que ele usa 5 arestas, mais do que A → B → D → F (3 arestas, distância 15), e mesmo assim é mais curto!`, null, rota);

  return lista;
}

const passos = calcularPassos();
let iPasso = 0;

function mostrarPasso() {
  const s = passos[iPasso];
  const pos = exemplo.nos;
  const svg = document.getElementById("demoSvg");

  const naRota = new Set();
  for (let i = 1; i < s.rota.length; i++) naRota.add([s.rota[i - 1], s.rota[i]].sort().join());
  const naArvore = new Set(Object.entries(s.ant).filter(([, a]) => a).map(([v, a]) => [v, a].sort().join()));

  let html = "";
  exemplo.ligacoes.forEach(([a, b, p]) => {
    const chave = [a, b].sort().join();
    const cls = naRota.has(chave) ? "caminho" : naArvore.has(chave) ? "arvore" : "";
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    html += `<line class="d-aresta ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    html += `<text class="d-peso ${cls}" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2}">${p}</text>`;
  });
  Object.entries(pos).forEach(([id, [x, y]]) => {
    let cls = s.vis.has(id) ? "visitado" : "";
    if (id === s.no) cls = "atual";
    if (s.rota.includes(id)) cls = "visitado caminho";
    const d = s.dist[id] === Infinity ? "∞" : s.dist[id];
    const dy = y < 135 ? -34 : 40;
    html += `<g class="d-vertice ${cls}">
      <circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y}">${id}</text>
      <text class="d-dist" x="${x}" y="${y + dy}">d = ${d}</text></g>`;
  });
  svg.innerHTML = html;

  document.getElementById("demoTexto").innerHTML = s.texto;
  document.getElementById("demoTabela").innerHTML = Object.keys(pos).map((id) => `
    <tr class="${id === s.no ? "linha-atual" : ""}">
      <td><b>${id}</b></td>
      <td>${s.dist[id] === Infinity ? "∞" : s.dist[id]}</td>
      <td>${s.ant[id] || "—"}</td>
      <td>${s.vis.has(id) ? "✓" : ""}</td>
    </tr>`).join("");

  document.getElementById("demoContador").textContent = `Passo ${iPasso + 1} de ${passos.length}`;
  document.getElementById("demoVoltar").disabled = iPasso === 0;
  document.getElementById("demoAvancar").disabled = iPasso === passos.length - 1;
}

document.getElementById("demoAvancar").addEventListener("click", () => {
  iPasso++;
  mostrarPasso();
});
document.getElementById("demoVoltar").addEventListener("click", () => {
  iPasso--;
  mostrarPasso();
});
document.getElementById("demoReiniciar").addEventListener("click", () => {
  iPasso = 0;
  mostrarPasso();
});
mostrarPasso();

const perguntas = [
  {
    pergunta: "No mapa da UTFPR deste site, o que um vértice representa?",
    opcoes: ["Uma distância em metros", "Um prédio ou um cruzamento de calçadas", "Uma linha desenhada no mapa"],
    certa: 1,
    explicacao: "Vértices são os “pontos” do grafo: os prédios e os pontos de passagem (J1, J2...)."
  },
  {
    pergunta: "O que o peso de uma aresta representa neste site?",
    opcoes: ["A distância estimada do trecho, em metros", "A quantidade de pessoas no caminho", "O número do prédio"],
    certa: 0,
    explicacao: "O peso é a distância de cada trecho. Aqui ela é uma estimativa feita a partir da planta."
  },
  {
    pergunta: "Quem resolveu o problema das Pontes de Königsberg e deu origem à Teoria dos Grafos?",
    opcoes: ["Edsger Dijkstra", "Isaac Newton", "Leonhard Euler"],
    certa: 2,
    explicacao: "Leonhard Euler, em 1736. Dijkstra criou seu algoritmo mais de 200 anos depois, em 1956."
  },
  {
    pergunta: "Na demonstração passo a passo, qual é o menor caminho de A até F?",
    opcoes: ["A → B → D → F", "A → C → B → D → E → F", "A → C → E → F"],
    certa: 1,
    explicacao: "A → C → B → D → E → F soma 2 + 1 + 5 + 2 + 3 = 13. As outras opções somam 15."
  },
  {
    pergunta: "Em um grafo não direcionado, uma aresta entre X e Y...",
    opcoes: ["só pode ser usada de X para Y", "pode ser usada nos dois sentidos", "não pode ser usada"],
    certa: 1,
    explicacao: "Assim como uma calçada, dá para ir de X a Y e voltar de Y a X."
  }
];

function iniciarQuiz() {
  const quiz = document.getElementById("quiz");
  const respostas = new Map();

  quiz.innerHTML = perguntas.map((q, i) => `
    <fieldset class="questao" data-q="${i}">
      <legend><span>${i + 1}</span>${q.pergunta}</legend>
      ${q.opcoes.map((o, j) => `<button type="button" class="opcao" data-o="${j}">${o}</button>`).join("")}
      <p class="explicacao" hidden></p>
    </fieldset>`).join("");

  quiz.addEventListener("click", (e) => {
    const btn = e.target.closest(".opcao");
    if (!btn) return;
    const bloco = btn.closest(".questao");
    const i = Number(bloco.dataset.q);
    if (respostas.has(i)) return;

    const q = perguntas[i];
    const acertou = Number(btn.dataset.o) === q.certa;
    respostas.set(i, acertou);

    bloco.querySelectorAll(".opcao").forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.o) === q.certa) b.classList.add("certa");
    });
    if (!acertou) btn.classList.add("errada");

    const exp = bloco.querySelector(".explicacao");
    exp.innerHTML = `<b>${acertou ? "Correto!" : "Não foi dessa vez."}</b> ${q.explicacao}`;
    exp.className = "explicacao " + (acertou ? "ok" : "erro");
    exp.hidden = false;

    if (respostas.size === perguntas.length) {
      const acertos = [...respostas.values()].filter(Boolean).length;
      document.getElementById("quizPlacar").innerHTML =
        `Você acertou <b>${acertos} de ${perguntas.length}</b>. ` +
        `<button type="button" class="link" id="quizRefazer">Refazer o quiz</button>`;
      document.getElementById("quizRefazer").onclick = () => {
        document.getElementById("quizPlacar").innerHTML = "";
        const novo = quiz.cloneNode(false);
        quiz.replaceWith(novo);
        iniciarQuiz();
      };
    }
  });
}
iniciarQuiz();
