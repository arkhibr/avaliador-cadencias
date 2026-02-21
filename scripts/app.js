/**
 * app.js – Enterprise Scale Kanban – Cadências
 * Sem dependências externas. Funciona via file://
 *
 * Seções:
 *  1. DADOS DAS CADÊNCIAS
 *  2. LAYOUT (posições dos nós e setas Manhattan com pts explícitos)
 *  3. RENDERIZAÇÃO SVG
 *  4. PAINEL DE INFORMAÇÕES
 *  5. LIGAÇÃO DE EVENTOS
 */
(function () {
  'use strict';

  /* ============================================================
     1. DADOS DAS CADÊNCIAS (carregado de data/cadences.js)
     ============================================================ */
  /* CADENCES e CADENCE_MAP já estão disponíveis como variáveis globais
     carregadas do arquivo data/cadences.js antes deste script */

  /* ============================================================
     2. LAYOUT
     Setas em formato Manhattan: cada seta tem um array "pts"
     com os pontos de inflexão [x, y] calculados manualmente
     para evitar sobreposições e cruzamentos.

     Referência de posições dos nós (cx = centro-x, cy = centro-y):
       strategy-review          x=50  y=108 w=150 h=66  cx=125  B=174
       strategic-marketing-rev  x=240 y=108 w=190 h=66  cx=335  B=174  R=430
       fitness-review           x=465 y=108 w=155 h=66  cx=542  B=174  L=465  R=620
       operations-review        x=660 y=108 w=165 h=66  cx=742  B=174  R=825
       risk-review              x=1190 y=108 w=150 h=66 cx=1265 B=174
       discovery-kanban         x=50  y=325 w=150 h=66  cx=125  B=391
       options-review-commit    x=240 y=425 w=190 h=66  cx=335  T=425  B=491
       flow-review              x=465 y=425 w=155 h=66  cx=542  T=425  B=491
       service-delivery-review  x=660 y=335 w=165 h=66  cx=742  B=401  R=825
       scheduling-replenishment x=135 y=565 w=185 h=66  cx=227  T=565  R=320
       delivery-kanban-daily    x=395 y=565 w=185 h=66  cx=487  T=565  L=395 R=580
       delivery-planning        x=650 y=565 w=165 h=66  cx=732  T=565  L=650
     ============================================================ */
  var LAYOUT = {
    svgWidth:  1380,
    svgHeight: 770,

    swimlanes: [
      { id: "enterprise",      label: "Nível Enterprise",        y: 75,  height: 200, color: "#EEE0FA", stroke: "#C4A5E0" },
      { id: "product-service", label: "Nível Produto / Serviço", y: 280, height: 460, color: "#FDE8C8", stroke: "#F0C47A" }
    ],

    nodes: [
      /* Enterprise */
      { cadenceId: "strategy-review",           x: 50,   y: 108, w: 150, h: 66 },
      { cadenceId: "strategic-marketing-review", x: 240,  y: 108, w: 190, h: 66 },
      { cadenceId: "fitness-review",             x: 465,  y: 108, w: 155, h: 66 },
      { cadenceId: "operations-review",          x: 660,  y: 108, w: 165, h: 66 },
      { cadenceId: "risk-review",                x: 1190, y: 108, w: 150, h: 66 },
      /* Produto / Serviço – upstream */
      { cadenceId: "discovery-kanban",           x: 50,   y: 325, w: 150, h: 66 },
      { cadenceId: "options-review-commitment",  x: 240,  y: 425, w: 190, h: 66 },
      { cadenceId: "flow-review",                x: 465,  y: 425, w: 155, h: 66 },
      { cadenceId: "service-delivery-review",    x: 660,  y: 335, w: 165, h: 66 },
      /* Produto / Serviço – entrega */
      { cadenceId: "scheduling-replenishment",   x: 135,  y: 565, w: 185, h: 66 },
      { cadenceId: "delivery-kanban-daily",       x: 395,  y: 565, w: 185, h: 66 },
      { cadenceId: "delivery-planning",           x: 650,  y: 565, w: 165, h: 66 }
    ],

    /*
      pts: lista de pontos [x,y] pelos quais a seta percorre.
      O renderizador traça segmentos H (horizontal) e V (vertical)
      entre cada par de pontos consecutivos — puro Manhattan.
    */
    arrows: [
      /* ── Enterprise horizontal ──────────────────────────── */
      { from: "strategy-review",           to: "strategic-marketing-review", type: "ent",
        label: "Direção estratégica",
        pts: [[200,141],[240,141]] },

      { from: "strategic-marketing-review",to: "fitness-review",             type: "ent",
        label: "Análise de mercado",
        pts: [[430,141],[465,141]] },

      { from: "fitness-review",            to: "operations-review",          type: "ent",
        label: "Critérios de aptidão",
        pts: [[620,141],[660,141]] },

      { from: "operations-review",         to: "risk-review",                type: "ent",
        label: "Riscos sistêmicos",
        pts: [[825,141],[1190,141]] },

      /* ── Enterprise → Produto/Serviço ────────────────────── */
      { from: "operations-review",         to: "service-delivery-review",    type: "cross",
        label: "Feedback de portfólio",
        pts: [[742,174],[742,335]] },

      /* ── SMR → Flow Review (desce, vai à direita) ─────── */
      { from: "strategic-marketing-review",to: "flow-review",                type: "ent",
        label: "Análise de mercado → fluxo",
        pts: [[335,174],[335,290],[542,290],[542,425]] },

      /* ── Fitness → Options Review (desce do centro, vai à esquerda) */
      { from: "fitness-review",            to: "options-review-commitment",  type: "ent",
        label: "Critérios de aptidão",
        pts: [[542,174],[542,278],[310,278],[310,425]] },

      /* ── Fitness → Service Delivery Review (desce à direita, cruza nível) */
      { from: "fitness-review",            to: "service-delivery-review",    type: "cross",
        label: "Critérios de aptidão → serviço",
        pts: [[590,174],[590,278],[762,278],[762,335]] },

      /* ── Upstream: Discovery → Options ──────────────────── */
      { from: "discovery-kanban",          to: "options-review-commitment",  type: "ps",
        label: "Opções priorizadas",
        pts: [[125,391],[125,408],[335,408],[335,425]] },

      /* ── Comprometimento → Entrega ───────────────────────── */
      { from: "options-review-commitment", to: "scheduling-replenishment",   type: "ps",
        label: "Trabalho comprometido",
        pts: [[335,491],[335,528],[227,528],[227,565]] },

      /* ── Flow Review → Delivery Kanban/Daily ─────────────── */
      { from: "flow-review",               to: "delivery-kanban-daily",       type: "ps",
        label: "Ações de fluxo",
        pts: [[542,491],[542,528],[477,528],[477,565]] },

      /* ── Fluxo de entrega (horizontal) ──────────────────── */
      { from: "scheduling-replenishment",  to: "delivery-kanban-daily",       type: "ps",
        label: "Itens agendados",
        pts: [[320,598],[395,598]] },

      { from: "delivery-kanban-daily",      to: "delivery-planning",           type: "ps",
        label: "Status do fluxo",
        pts: [[580,598],[650,598]] },

      /* ── Service Delivery Review → Delivery Kanban/Daily ── */
      { from: "service-delivery-review",   to: "delivery-kanban-daily",       type: "ps",
        label: "Feedback de serviço → entrega",
        pts: [[742,401],[742,518],[497,518],[497,565]] },

      /* ── Risk Review → Delivery Planning ─────────────────── */
      { from: "risk-review",               to: "delivery-planning",           type: "cross",
        label: "Riscos → planejamento",
        pts: [[1265,174],[1265,533],[732,533],[732,565]] },

      /* ── Feedback: SDR → Operations Review (sobe) ────────── */
      { from: "service-delivery-review",   to: "operations-review",           type: "cross",
        label: "Métricas de serviço",
        pts: [[825,368],[850,368],[850,141],[825,141]] },

      /* ── Flow Review → Discovery Kanban (retroalimentação upstream) */
      { from: "flow-review",               to: "discovery-kanban",            type: "ps",
        label: "Retroalimentação de fluxo",
        pts: [[542,491],[542,510],[125,510],[125,391]] }
    ]
  };

  /* ============================================================
     3. RENDERIZAÇÃO SVG
     ============================================================ */
  var LEVEL_COLORS = {
    "enterprise":      { fill: "#7B2FBE", stroke: "#5a1f8a" },
    "product-service": { fill: "#D4650A", stroke: "#a34b08" }
  };

  var ARROW_STROKE = {
    ent:   { color: "#7B2FBE", width: 2,   marker: "arr-ent" },
    ps:    { color: "#D4650A", width: 2,   marker: "arr-ps"  },
    cross: { color: "#7777AA", width: 1.5, marker: "arr-cross" }
  };

  /* ── Helpers ─────────────────────────────────────────────── */
  function svgEl(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function wrapText(text, maxChars) {
    maxChars = maxChars || 15;
    var words = text.split(" ");
    var lines = [], cur = "";
    words.forEach(function (w) {
      var candidate = cur ? cur + " " + w : w;
      if (candidate.length <= maxChars) { cur = candidate; }
      else { if (cur) lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /** Converte array de pontos [[x,y],...] em path SVG Manhattan (H/V) */
  function ptsToDPath(pts) {
    if (!pts || pts.length < 2) return "";
    var d = "M " + pts[0][0] + " " + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var prev = pts[i - 1], curr = pts[i];
      if (curr[0] !== prev[0]) d += " H " + curr[0];
      if (curr[1] !== prev[1]) d += " V " + curr[1];
    }
    return d;
  }

  /* ── Defs (marcadores de seta) ──────────────────────────── */
  function renderDefs(svg) {
    var defs = svgEl("defs");
    Object.keys(ARROW_STROKE).forEach(function (key) {
      var s = ARROW_STROKE[key];
      var mk = svgEl("marker", {
        id: s.marker, markerWidth: "8", markerHeight: "8",
        refX: "6", refY: "3", orient: "auto", markerUnits: "strokeWidth"
      });
      mk.appendChild(svgEl("path", { d: "M0,0 L0,6 L8,3 z", fill: s.color, opacity: "0.9" }));
      defs.appendChild(mk);
    });
    svg.appendChild(defs);
  }

  /* ── Swimlanes ───────────────────────────────────────────── */
  function renderSwimlanes(svg) {
    LAYOUT.swimlanes.forEach(function (lane) {
      var g = svgEl("g");
      g.appendChild(svgEl("rect", {
        x: 30, y: lane.y,
        width: LAYOUT.svgWidth - 60, height: lane.height,
        rx: 8, fill: lane.color, stroke: lane.stroke,
        "stroke-width": 1, opacity: 0.5
      }));
      var tx = 18, ty = lane.y + lane.height / 2;
      var lbl = svgEl("text", {
        x: tx, y: ty, "text-anchor": "middle",
        transform: "rotate(-90," + tx + "," + ty + ")",
        "font-family": "system-ui,sans-serif",
        "font-size": "10", "font-weight": "700",
        fill: "rgba(0,0,0,0.35)", "aria-hidden": "true"
      });
      lbl.textContent = lane.label.toUpperCase();
      g.appendChild(lbl);
      svg.appendChild(g);
    });
  }

  /* ── Labels de tema (só topo e base) ────────────────────── */
  function renderThemeLabels(svg) {
    var W = LAYOUT.svgWidth;

    function themeText(x, y, text, fill) {
      var t = svgEl("text", {
        x: x, y: y, "text-anchor": "middle",
        "font-family": "system-ui,sans-serif",
        "font-size": "11", "font-weight": "700",
        "letter-spacing": "0.06",
        fill: fill || "#666", "aria-hidden": "true"
      });
      t.textContent = text;
      svg.appendChild(t);
    }

    themeText(W / 2, 46, "MUDAR O NEGÓCIO: Adaptação & Evolução", "#555");
    themeText(W / 2, LAYOUT.svgHeight - 10, "OPERAR O NEGÓCIO: Foco na Entrega de Serviço", "#555");
  }

  /* ── Setas Manhattan ────────────────────────────────────── */
  function renderArrows(svg) {
    LAYOUT.arrows.forEach(function (arrow) {
      if (!arrow.pts || arrow.pts.length < 2) return;

      var s  = ARROW_STROKE[arrow.type] || ARROW_STROKE.cross;
      var d  = ptsToDPath(arrow.pts);

      var g = svgEl("g");

      var title = svgEl("title");
      var fn = CADENCE_MAP[arrow.from], tn = CADENCE_MAP[arrow.to];
      title.textContent = (fn ? fn.name : arrow.from) + " → " + (tn ? tn.name : arrow.to) + ": " + arrow.label;
      g.appendChild(title);

      g.appendChild(svgEl("path", {
        d: d, fill: "none",
        stroke: s.color, "stroke-width": s.width,
        "stroke-linecap": "square",
        opacity: "0.72",
        "marker-end": "url(#" + s.marker + ")"
      }));

      svg.appendChild(g);
    });
  }

  /* ── Nós das cadências ──────────────────────────────────── */
  function renderNodes(svg) {
    LAYOUT.nodes.forEach(function (nl) {
      var cad = CADENCE_MAP[nl.cadenceId];
      if (!cad) return;

      var col   = LEVEL_COLORS[cad.level] || LEVEL_COLORS["product-service"];
      var lines = wrapText(cad.name, 15);

      var g = svgEl("g");
      g.setAttribute("class", "cadence-node");
      g.setAttribute("data-cadence-id", cad.id);
      g.setAttribute("role", "button");
      g.setAttribute("tabindex", "0");
      g.setAttribute("aria-label", cad.name + " – " + cad.frequencyTag + " – clique para detalhes");
      g.setAttribute("aria-haspopup", "dialog");

      /* Retângulo */
      g.appendChild(svgEl("rect", {
        class: "node-rect",
        x: nl.x, y: nl.y, width: nl.w, height: nl.h, rx: 5,
        fill: col.fill, stroke: col.stroke, "stroke-width": 1.5
      }));

      /* Texto (nome) */
      var lineH = 14, totalH = lines.length * lineH;
      var ty0 = nl.y + (nl.h - totalH) / 2 - 4;
      lines.forEach(function (line, i) {
        var t = svgEl("text", {
          x: nl.x + nl.w / 2,
          y: ty0 + i * lineH + lineH / 2,
          "text-anchor": "middle", "dominant-baseline": "middle",
          "font-family": "system-ui,sans-serif",
          "font-size": "12.5", "font-weight": "600", fill: "#fff"
        });
        t.textContent = line;
        g.appendChild(t);
      });

      /* Badge de frequência */
      var tf = svgEl("text", {
        x: nl.x + nl.w / 2, y: nl.y + nl.h - 11,
        "text-anchor": "middle", "dominant-baseline": "middle",
        "font-family": "system-ui,sans-serif",
        "font-size": "10", "font-weight": "400",
        fill: "rgba(255,255,255,0.72)"
      });
      tf.textContent = cad.frequencyTag;
      g.appendChild(tf);

      svg.appendChild(g);
    });
  }

  /* ── Legenda ────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById("legend");
    if (!el) return;
    [
      { color: "#7B2FBE", label: "Enterprise" },
      { color: "#D4650A", label: "Produto / Serviço" },
      { color: "#7777AA", label: "Conexão cross-nível" }
    ].forEach(function (item) {
      var div = document.createElement("div");
      div.className = "legend-item";
      div.innerHTML = '<span class="legend-dot" style="background:' + item.color + '"></span><span>' + item.label + '</span>';
      el.appendChild(div);
    });
  }

  /* ── Montagem principal ─────────────────────────────────── */
  function renderDiagram() {
    var container = document.getElementById("diagram-container");
    if (!container) return;

    var W = LAYOUT.svgWidth, H = LAYOUT.svgHeight;
    var svg = svgEl("svg", {
      viewBox: "0 0 " + W + " " + H, width: "100%",
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "Diagrama de Cadências Kanban em Escala Empresarial"
    });

    var svgTitle = svgEl("title");
    svgTitle.textContent = "Enterprise Scale Kanban – Loops de Feedback para Estratégia, Transformação e Entrega";
    svg.appendChild(svgTitle);

    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#fff" }));

    renderDefs(svg);
    renderThemeLabels(svg);
    renderSwimlanes(svg);
    renderArrows(svg);   /* setas ANTES dos nós (ficam atrás) */
    renderNodes(svg);

    container.appendChild(svg);
    renderLegend();
  }

  /* ============================================================
     4. PAINEL DE INFORMAÇÕES
     ============================================================ */
  var panel = null, panelContent = null, levelBadge = null,
      backdrop = null, lastFocused = null;

  var LEVEL_LABELS = {
    "enterprise":      "Enterprise",
    "product-service": "Produto / Serviço"
  };

  function buildList(items) {
    return items.map(function (i) { return "<li>" + i + "</li>"; }).join("");
  }

  function buildPanelContent(cad) {
    var relHtml = cad.relatedCadences.map(function (id) {
      var rel = CADENCE_MAP[id];
      if (!rel) return "";
      return '<button class="related-btn" data-cadence-id="' + rel.id +
             '" aria-label="Ver ' + rel.name + '">' + rel.name + '</button>';
    }).filter(Boolean).join("");

    return (
      '<h2 id="panel-title" class="panel-title" tabindex="-1">' + cad.name + '</h2>' +
      '<p class="panel-frequency">' + cad.frequency + '</p>' +
      '<div class="panel-section"><h3 class="panel-section-title">Propósito</h3>' +
        (Array.isArray(cad.purpose)
          ? '<div class="panel-purpose">' + cad.purpose.map(function(p) { return '<p>' + p + '</p>'; }).join('') + '</div>'
          : '<p class="panel-purpose">' + cad.purpose + '</p>') +
        '</div>' +
      '<div class="panel-section"><h3 class="panel-section-title">Participantes</h3>' +
        '<ul class="panel-list">' + buildList(cad.participants) + '</ul></div>' +
      '<div class="panel-section"><h3 class="panel-section-title">Entradas</h3>' +
        '<ul class="panel-list">' + buildList(cad.inputs) + '</ul></div>' +
      '<div class="panel-section"><h3 class="panel-section-title">Saídas</h3>' +
        '<ul class="panel-list">' + buildList(cad.outputs) + '</ul></div>' +
      (relHtml
        ? '<div class="panel-section"><h3 class="panel-section-title">Cadências Relacionadas</h3>' +
          '<div class="related-cadences">' + relHtml + '</div></div>'
        : '')
    );
  }

  function setSelectedNode(id) {
    document.querySelectorAll(".cadence-node.is-selected")
      .forEach(function (el) { el.classList.remove("is-selected"); });
    if (id) {
      var n = document.querySelector('[data-cadence-id="' + id + '"]');
      if (n) n.classList.add("is-selected");
    }
  }

  function showPanel(cadenceId) {
    var cad = CADENCE_MAP[cadenceId];
    if (!cad) return;

    lastFocused = document.querySelector('[data-cadence-id="' + cadenceId + '"]');
    levelBadge.textContent = LEVEL_LABELS[cad.level] || cad.level;
    levelBadge.className   = "panel-level-badge " + cad.level;
    panelContent.innerHTML = buildPanelContent(cad);
    setSelectedNode(cadenceId);

    panel.classList.add("is-visible");
    backdrop.classList.add("is-visible");
    panel.setAttribute("aria-hidden", "false");

    var title = document.getElementById("panel-title");
    if (title) title.focus();

    panelContent.querySelectorAll(".related-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rid = btn.getAttribute("data-cadence-id");
        if (rid) showPanel(rid);
      });
    });
  }

  function hidePanel() {
    panel.classList.remove("is-visible");
    backdrop.classList.remove("is-visible");
    panel.setAttribute("aria-hidden", "true");
    setSelectedNode(null);
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  function isPanelOpen() { return panel.classList.contains("is-visible"); }

  /* ============================================================
     5. LIGAÇÃO DE EVENTOS
     ============================================================ */
  document.addEventListener("DOMContentLoaded", function () {
    panel        = document.getElementById("info-panel");
    panelContent = document.getElementById("panel-content");
    levelBadge   = document.getElementById("panel-level-badge");
    backdrop     = document.getElementById("backdrop");

    renderDiagram();

    var diag = document.getElementById("diagram-container");

    diag.addEventListener("click", function (e) {
      var node = e.target.closest ? e.target.closest("[data-cadence-id]") : null;
      if (!node) {
        var el = e.target;
        while (el && el !== document) {
          if (el.getAttribute && el.getAttribute("data-cadence-id")) { node = el; break; }
          el = el.parentNode;
        }
      }
      if (node) showPanel(node.getAttribute("data-cadence-id"));
    });

    diag.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var node = e.target.closest ? e.target.closest("[data-cadence-id]") : null;
        if (!node && e.target.getAttribute && e.target.getAttribute("data-cadence-id")) node = e.target;
        if (node) { e.preventDefault(); showPanel(node.getAttribute("data-cadence-id")); }
      }
    });

    document.getElementById("panel-close").addEventListener("click", hidePanel);
    backdrop.addEventListener("click", hidePanel);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isPanelOpen()) hidePanel();
    });
  });

})();
