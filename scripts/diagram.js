// scripts/diagram.js
// SVG rendering logic and LAYOUT configuration

import { CADENCES, CADENCE_MAP } from '../data/cadences.js';

// ============================================================
// LAYOUT CONFIGURATION
// ============================================================
const LAYOUT = {
  svgWidth: 1160,
  svgHeight: 780,

  swimlanes: [
    {
      id: "enterprise",
      label: "Enterprise Level",
      y: 80,
      height: 185,
      color: "#E8D5F5",
      strokeColor: "#C4A5E0"
    },
    {
      id: "product-service",
      label: "Product / Service Level",
      y: 285,
      height: 235,
      color: "#FDE8C8",
      strokeColor: "#F0C47A"
    },
    {
      id: "delivery",
      label: "Delivery Level",
      y: 540,
      height: 155,
      color: "#D4EDFA",
      strokeColor: "#7EC8E3"
    }
  ],

  nodes: [
    // Enterprise
    { cadenceId: "strategy-review",         x: 60,   y: 105,  w: 155, h: 66 },
    { cadenceId: "operations-review",        x: 495,  y: 105,  w: 155, h: 66 },
    { cadenceId: "risk-review",              x: 910,  y: 105,  w: 155, h: 66 },
    // Product / Service
    { cadenceId: "service-delivery-review",  x: 495,  y: 325,  w: 155, h: 66 },
    { cadenceId: "replenishment-meeting",    x: 225,  y: 395,  w: 155, h: 66 },
    { cadenceId: "retrospective",            x: 785,  y: 395,  w: 155, h: 66 },
    // Delivery
    { cadenceId: "kanban-meeting",           x: 355,  y: 575,  w: 155, h: 66 },
    { cadenceId: "delivery-planning",        x: 635,  y: 575,  w: 155, h: 66 }
  ],

  // Arrows: [from, to, bend direction, label]
  arrows: [
    { from: "strategy-review",        to: "operations-review",       type: "enterprise", label: "strategic direction" },
    { from: "operations-review",      to: "risk-review",             type: "enterprise", label: "systemic risks" },
    { from: "operations-review",      to: "service-delivery-review", type: "crossLevel", label: "portfolio feedback" },
    { from: "service-delivery-review",to: "replenishment-meeting",   type: "product",    label: "capacity signal" },
    { from: "service-delivery-review",to: "retrospective",           type: "product",    label: "improvement data" },
    { from: "replenishment-meeting",  to: "kanban-meeting",          type: "crossLevel", label: "committed work" },
    { from: "kanban-meeting",         to: "delivery-planning",       type: "delivery",   label: "flow status" }
  ]
};

// ============================================================
// COLOR MAP per level
// ============================================================
const LEVEL_COLORS = {
  "enterprise":    { fill: "#7B2FBE", stroke: "#5a1f8a", text: "#fff" },
  "product-service": { fill: "#D4650A", stroke: "#a34b08", text: "#fff" },
  "delivery":      { fill: "#0A6EBD", stroke: "#075490", text: "#fff" }
};

const ARROW_COLORS = {
  "enterprise": "#7B2FBE",
  "product":    "#D4650A",
  "delivery":   "#0A6EBD",
  "crossLevel": "#666666"
};

// ============================================================
// HELPER: create SVG element with attributes
// ============================================================
function svgEl(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

// ============================================================
// HELPER: word-wrap text into <tspan> lines
// ============================================================
function wrapText(text, maxChars = 16) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// ============================================================
// HELPER: node center point
// ============================================================
function nodeCenter(nodeLayout) {
  return {
    x: nodeLayout.x + nodeLayout.w / 2,
    y: nodeLayout.y + nodeLayout.h / 2
  };
}

// ============================================================
// RENDER: SVG Arrowhead markers
// ============================================================
function renderDefs(svg) {
  const defs = svgEl("defs");

  const arrowTypes = [
    { id: "arrow-enterprise", color: ARROW_COLORS.enterprise },
    { id: "arrow-product",    color: ARROW_COLORS.product },
    { id: "arrow-delivery",   color: ARROW_COLORS.delivery },
    { id: "arrow-crosslevel", color: ARROW_COLORS.crossLevel }
  ];

  for (const { id, color } of arrowTypes) {
    const marker = svgEl("marker", {
      id,
      markerWidth: "8",
      markerHeight: "8",
      refX: "6",
      refY: "3",
      orient: "auto",
      markerUnits: "strokeWidth"
    });
    const path = svgEl("path", {
      d: "M0,0 L0,6 L8,3 z",
      fill: color,
      opacity: "0.75"
    });
    marker.appendChild(path);
    defs.appendChild(marker);
  }

  svg.appendChild(defs);
}

// ============================================================
// RENDER: Swimlane bands
// ============================================================
function renderSwimlanes(svg) {
  const { svgWidth, swimlanes } = LAYOUT;

  for (const lane of swimlanes) {
    const g = svgEl("g");

    // Background band
    const rect = svgEl("rect", {
      x: 40,
      y: lane.y,
      width: svgWidth - 80,
      height: lane.height,
      rx: 10,
      fill: lane.color,
      stroke: lane.strokeColor,
      "stroke-width": 1,
      opacity: 0.6
    });
    g.appendChild(rect);

    // Rotated label on left side
    const textX = 22;
    const textY = lane.y + lane.height / 2;
    const label = svgEl("text", {
      x: textX,
      y: textY,
      "text-anchor": "middle",
      transform: `rotate(-90, ${textX}, ${textY})`,
      class: "swimlane-label",
      "aria-hidden": "true"
    });
    label.textContent = lane.label.toUpperCase();
    g.appendChild(label);

    svg.appendChild(g);
  }
}

// ============================================================
// RENDER: Theme labels (4 sides)
// ============================================================
function renderThemeLabels(svg) {
  const { svgWidth, svgHeight } = LAYOUT;
  const midX = svgWidth / 2;
  const midY = (80 + 695) / 2; // vertical mid of swimlane area

  // Top
  const top = svgEl("text", {
    x: midX,
    y: 50,
    "text-anchor": "middle",
    class: "theme-label",
    fill: "#555",
    "aria-hidden": "true"
  });
  top.textContent = "CHANGE THE BUSINESS: Adaptation & Evolution";
  svg.appendChild(top);

  // Bottom
  const bottom = svgEl("text", {
    x: midX,
    y: svgHeight - 12,
    "text-anchor": "middle",
    class: "theme-label",
    fill: "#555",
    "aria-hidden": "true"
  });
  bottom.textContent = "RUN THE BUSINESS: Focus on Service Delivery";
  svg.appendChild(bottom);

  // Left (rotated)
  const left = svgEl("text", {
    x: 14,
    y: midY,
    "text-anchor": "middle",
    transform: `rotate(-90, 14, ${midY})`,
    class: "theme-label",
    fill: "#7B2FBE",
    "aria-hidden": "true"
  });
  left.textContent = "DOING THE RIGHT THING";
  svg.appendChild(left);

  // Right (rotated)
  const right = svgEl("text", {
    x: svgWidth - 10,
    y: midY,
    "text-anchor": "middle",
    transform: `rotate(90, ${svgWidth - 10}, ${midY})`,
    class: "theme-label",
    fill: "#D4650A",
    "aria-hidden": "true"
  });
  right.textContent = "DOING THINGS BETTER";
  svg.appendChild(right);
}

// ============================================================
// RENDER: Feedback arrows
// ============================================================
function renderArrows(svg) {
  const nodeIndex = Object.fromEntries(
    LAYOUT.nodes.map(n => [n.cadenceId, n])
  );

  for (const arrow of LAYOUT.arrows) {
    const fromNode = nodeIndex[arrow.from];
    const toNode   = nodeIndex[arrow.to];
    if (!fromNode || !toNode) continue;

    const fc = nodeCenter(fromNode);
    const tc = nodeCenter(toNode);

    // Determine marker id
    const markerMap = {
      enterprise: "arrow-enterprise",
      product:    "arrow-product",
      delivery:   "arrow-delivery",
      crossLevel: "arrow-crosslevel"
    };
    const markerId = markerMap[arrow.type] || "arrow-crosslevel";
    const strokeColor = ARROW_COLORS[arrow.type] || ARROW_COLORS.crossLevel;

    // Build a curved path using a quadratic bezier
    const dx = tc.x - fc.x;
    const dy = tc.y - fc.y;
    const cx = fc.x + dx * 0.5;
    const cy = fc.y + dy * 0.5 - Math.abs(dx) * 0.15;

    const g = svgEl("g");
    const path = svgEl("path", {
      d: `M ${fc.x} ${fc.y + fromNode.h / 2} Q ${cx} ${cy} ${tc.x} ${tc.y - toNode.h / 2}`,
      class: "arrow-path",
      stroke: strokeColor,
      "stroke-width": arrow.type === "crossLevel" ? 1.5 : 2,
      "marker-end": `url(#${markerId})`
    });
    g.appendChild(path);

    // Accessible title
    const title = svgEl("title");
    title.textContent = `${CADENCE_MAP[arrow.from]?.name ?? arrow.from} → ${CADENCE_MAP[arrow.to]?.name ?? arrow.to}: ${arrow.label}`;
    g.appendChild(title);

    svg.appendChild(g);
  }
}

// ============================================================
// RENDER: Cadence nodes
// ============================================================
function renderNodes(svg) {
  for (const nodeLayout of LAYOUT.nodes) {
    const cadence = CADENCE_MAP[nodeLayout.cadenceId];
    if (!cadence) continue;

    const colors = LEVEL_COLORS[cadence.level] || LEVEL_COLORS.enterprise;
    const lines = wrapText(cadence.name, 16);

    const g = svgEl("g", {
      class: "cadence-node",
      "data-cadence-id": cadence.id,
      role: "button",
      tabindex: "0",
      "aria-label": `${cadence.name} – ${cadence.frequencyTag} – click for details`,
      "aria-haspopup": "dialog"
    });

    // Node rectangle
    const rect = svgEl("rect", {
      class: "node-rect",
      x: nodeLayout.x,
      y: nodeLayout.y,
      width: nodeLayout.w,
      height: nodeLayout.h,
      rx: 6,
      fill: colors.fill,
      stroke: colors.stroke,
      "stroke-width": 1.5
    });
    g.appendChild(rect);

    // Text lines (cadence name)
    const textStartY = nodeLayout.y + nodeLayout.h / 2 - ((lines.length - 1) * 14) / 2 - 6;
    for (let i = 0; i < lines.length; i++) {
      const t = svgEl("text", {
        class: "node-label",
        x: nodeLayout.x + nodeLayout.w / 2,
        y: textStartY + i * 14,
        "text-anchor": "middle",
        "dominant-baseline": "middle"
      });
      t.textContent = lines[i];
      g.appendChild(t);
    }

    // Frequency badge
    const freqY = nodeLayout.y + nodeLayout.h - 14;
    const freq = svgEl("text", {
      class: "node-freq",
      x: nodeLayout.x + nodeLayout.w / 2,
      y: freqY,
      "text-anchor": "middle",
      "dominant-baseline": "middle"
    });
    freq.textContent = cadence.frequencyTag;
    g.appendChild(freq);

    svg.appendChild(g);
  }
}

// ============================================================
// RENDER: Legend
// ============================================================
function renderLegend() {
  const legendEl = document.getElementById("legend");
  if (!legendEl) return;

  const items = [
    { color: "#7B2FBE", label: "Enterprise" },
    { color: "#D4650A", label: "Product / Service" },
    { color: "#0A6EBD", label: "Delivery" }
  ];

  for (const item of items) {
    const div = document.createElement("div");
    div.className = "legend-item";
    div.innerHTML = `
      <span class="legend-dot" style="background:${item.color}"></span>
      <span>${item.label}</span>
    `;
    legendEl.appendChild(div);
  }
}

// ============================================================
// PUBLIC: renderDiagram
// ============================================================
export function renderDiagram() {
  const container = document.getElementById("diagram-container");
  if (!container) return;

  const { svgWidth, svgHeight } = LAYOUT;

  const svg = svgEl("svg", {
    viewBox: `0 0 ${svgWidth} ${svgHeight}`,
    width: "100%",
    preserveAspectRatio: "xMidYMid meet",
    role: "img",
    "aria-label": "Enterprise Scale Kanban cadences diagram",
    style: "background:#fff"
  });

  const svgTitle = svgEl("title");
  svgTitle.textContent = "Enterprise Scale Kanban – Feedback Loops for Strategy, Transformation and Delivery";
  svg.appendChild(svgTitle);

  renderDefs(svg);
  renderThemeLabels(svg);
  renderSwimlanes(svg);
  renderArrows(svg);
  renderNodes(svg);

  container.appendChild(svg);
  renderLegend();
}

export { LAYOUT };
