const Mapa = (() => {
  const W = 1411, H = 639;
  const svgNS = "http://www.w3.org/2000/svg";

  let box, palco, svg, layerArestas, layerRota, layerNos, grafo;
  const marcadores = new Map();

  let zoom = 1, posX = 0, posY = 0, zoomMin = 1, zoomMax = 6;

  function novoEl(tag, attrs = {}, pai) {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (pai) pai.appendChild(el);
    return el;
  }

  function pontosDaAresta(a, inicio) {
    const p1 = grafo.nos.get(a.de), p2 = grafo.nos.get(a.para);
    const lista = [[p1.x, p1.y], ...a.via, [p2.x, p2.y]];
    return inicio === a.de ? lista : lista.reverse();
  }

  const toPath = (pts) => "M" + pts.map((p) => p.join(",")).join(" L");

  function desenharBase() {
    for (const a of grafo.arestas) {
      const linha = novoEl("path", { d: toPath(pontosDaAresta(a, a.de)), class: "aresta" }, layerArestas);
      novoEl("title", {}, linha).textContent = `${a.id}: ${a.de} ↔ ${a.para} · ${a.metros} m${a.estimado ? " (estimativa)" : ""}`;
    }

    grafo.nos.forEach((n) => {
      const g = novoEl("g", { class: `vertice ${n.tipo}`, "data-id": n.id }, layerNos);
      if (n.tipo === "local") {
        novoEl("circle", { r: 13 }, g);
        novoEl("text", { "text-anchor": "middle", dy: "0.35em" }, g).textContent = n.id;
      } else {
        novoEl("circle", { r: 4 }, g);
      }
      novoEl("title", {}, g).textContent = n.nome;
      marcadores.set(n.id, g);
    });
  }

  function atualizar(animar = false) {
    travar();
    palco.classList.toggle("animando", animar);
    palco.style.transform = `translate(${posX}px, ${posY}px) scale(${zoom})`;
    svg.style.setProperty("--k", zoom);
    marcadores.forEach((g, id) => {
      const n = grafo.nos.get(id);
      g.setAttribute("transform", `translate(${n.x} ${n.y}) scale(${Math.min(1.6, 1 / zoom)})`);
    });
  }

  function travar() {
    const larg = box.clientWidth, alt = box.clientHeight;
    const w = W * zoom, h = H * zoom;
    posX = w <= larg ? (larg - w) / 2 : Math.min(0, Math.max(larg - w, posX));
    posY = h <= alt ? (alt - h) / 2 : Math.min(0, Math.max(alt - h, posY));
  }

  function zoomNoPonto(fator, px, py, animar = false) {
    const novo = Math.min(zoomMax, Math.max(zoomMin, zoom * fator));
    posX = px - (px - posX) * (novo / zoom);
    posY = py - (py - posY) * (novo / zoom);
    zoom = novo;
    atualizar(animar);
  }

  function resetZoom(animar = false) {
    zoomMin = Math.min(box.clientWidth / W, box.clientHeight / H);
    zoomMax = zoomMin * 6;
    zoom = zoomMin;
    atualizar(animar);
  }

  function focar(pts) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const margem = 60;
    const w = Math.max(...xs) - Math.min(...xs) + margem * 2;
    const h = Math.max(...ys) - Math.min(...ys) + margem * 2;
    zoom = Math.min(zoomMax, Math.max(zoomMin, Math.min(box.clientWidth / w, box.clientHeight / h), zoomMin));
    zoom = Math.min(zoom, zoomMin * 2.5);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
    const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    posX = box.clientWidth / 2 - cx * zoom;
    posY = box.clientHeight / 2 - cy * zoom;
    atualizar(true);
  }

  function eventos() {
    const toques = new Map();
    let distAnterior = 0;

    const posMouse = (e) => {
      const r = box.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    box.addEventListener("wheel", (e) => {
      e.preventDefault();
      const [px, py] = posMouse(e);
      zoomNoPonto(e.deltaY < 0 ? 1.15 : 1 / 1.15, px, py);
    }, { passive: false });

    box.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".controles-zoom")) return;
      box.setPointerCapture(e.pointerId);
      toques.set(e.pointerId, posMouse(e));
      box.classList.add("arrastando");
    });

    box.addEventListener("pointermove", (e) => {
      if (!toques.has(e.pointerId)) return;
      const agora = posMouse(e);
      const antes = toques.get(e.pointerId);
      toques.set(e.pointerId, agora);

      if (toques.size === 1) {
        posX += agora[0] - antes[0];
        posY += agora[1] - antes[1];
        atualizar();
      } else if (toques.size === 2) {
        const [t1, t2] = [...toques.values()];
        const d = Math.hypot(t1[0] - t2[0], t1[1] - t2[1]);
        if (distAnterior) zoomNoPonto(d / distAnterior, (t1[0] + t2[0]) / 2, (t1[1] + t2[1]) / 2);
        distAnterior = d;
      }
    });

    const soltar = (e) => {
      toques.delete(e.pointerId);
      if (toques.size < 2) distAnterior = 0;
      if (toques.size === 0) box.classList.remove("arrastando");
    };
    box.addEventListener("pointerup", soltar);
    box.addEventListener("pointercancel", soltar);

    const meio = () => [box.clientWidth / 2, box.clientHeight / 2];
    document.getElementById("zoomMais").onclick = () => zoomNoPonto(1.4, ...meio(), true);
    document.getElementById("zoomMenos").onclick = () => zoomNoPonto(1 / 1.4, ...meio(), true);
    document.getElementById("zoomAjustar").onclick = () => resetZoom(true);

    window.addEventListener("resize", () => {
      zoomMin = Math.min(box.clientWidth / W, box.clientHeight / H);
      zoomMax = zoomMin * 6;
      zoom = Math.min(zoomMax, Math.max(zoomMin, zoom));
      atualizar();
    });
  }

  function limpar() {
    layerRota.innerHTML = "";
    marcadores.forEach((m) => m.classList.remove("na-rota", "origem", "destino"));
  }

  function mostrarRota(res) {
    limpar();
    const { rota, trechos } = res;

    let pts = [];
    trechos.forEach((t, i) => {
      const parte = pontosDaAresta(t, rota[i]);
      pts = pts.concat(i === 0 ? parte : parte.slice(1));
    });

    const d = toPath(pts);
    novoEl("path", { d, class: "rota-contorno", pathLength: 1 }, layerRota);
    novoEl("path", { d, class: "rota", pathLength: 1 }, layerRota);

    rota.forEach((id, i) => {
      const m = marcadores.get(id);
      m.classList.add("na-rota");
      m.style.setProperty("--atraso", `${(i / rota.length) * 0.9}s`);
    });
    marcadores.get(rota[0]).classList.add("origem");
    marcadores.get(rota[rota.length - 1]).classList.add("destino");

    focar(pts);
  }

  function init(g) {
    grafo = g;
    box = document.getElementById("mapa");
    palco = document.getElementById("palco");
    svg = document.getElementById("sobreposicao");
    layerArestas = svg.querySelector("#camadaArestas");
    layerRota = svg.querySelector("#camadaRota");
    layerNos = svg.querySelector("#camadaVertices");

    desenharBase();
    eventos();
    resetZoom();
  }

  return { init, mostrarRota, limpar, resetZoom };
})();
