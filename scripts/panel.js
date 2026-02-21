// scripts/panel.js
// Info panel: show/hide and content injection

import { CADENCE_MAP } from '../data/cadences.js';

const panel     = document.getElementById("info-panel");
const panelContent = document.getElementById("panel-content");
const levelBadge   = document.getElementById("panel-level-badge");
const backdrop  = document.getElementById("backdrop");

let lastFocusedNode = null;
let currentCadenceId = null;

// ============================================================
// LEVEL LABELS
// ============================================================
const LEVEL_LABELS = {
  "enterprise":      "Enterprise",
  "product-service": "Product / Service",
  "delivery":        "Delivery"
};

// ============================================================
// BUILD HTML content for a cadence
// ============================================================
function buildContent(cadence) {
  const relatedHtml = cadence.relatedCadences
    .map(id => {
      const rel = CADENCE_MAP[id];
      if (!rel) return "";
      return `<button class="related-btn" data-cadence-id="${rel.id}" aria-label="View details for ${rel.name}">${rel.name}</button>`;
    })
    .filter(Boolean)
    .join("");

  const participantsList = cadence.participants
    .map(p => `<li>${p}</li>`)
    .join("");

  const inputsList = cadence.inputs
    .map(i => `<li>${i}</li>`)
    .join("");

  const outputsList = cadence.outputs
    .map(o => `<li>${o}</li>`)
    .join("");

  return `
    <h2 id="panel-title" class="panel-title">${cadence.name}</h2>
    <p class="panel-frequency">${cadence.frequency}</p>

    <div class="panel-section">
      <h3 class="panel-section-title">Purpose</h3>
      <p class="panel-purpose">${cadence.purpose}</p>
    </div>

    <div class="panel-section">
      <h3 class="panel-section-title">Participants</h3>
      <ul class="panel-list">${participantsList}</ul>
    </div>

    <div class="panel-section">
      <h3 class="panel-section-title">Inputs</h3>
      <ul class="panel-list">${inputsList}</ul>
    </div>

    <div class="panel-section">
      <h3 class="panel-section-title">Outputs</h3>
      <ul class="panel-list">${outputsList}</ul>
    </div>

    ${relatedHtml ? `
    <div class="panel-section">
      <h3 class="panel-section-title">Related Cadences</h3>
      <div class="related-cadences">${relatedHtml}</div>
    </div>` : ""}
  `;
}

// ============================================================
// MARK the node as selected (visual ring)
// ============================================================
function setSelectedNode(cadenceId) {
  // Remove selection from previous
  document.querySelectorAll(".cadence-node.is-selected").forEach(el => {
    el.classList.remove("is-selected");
  });

  if (cadenceId) {
    const node = document.querySelector(`[data-cadence-id="${cadenceId}"]`);
    if (node) node.classList.add("is-selected");
  }
}

// ============================================================
// PUBLIC: showPanel
// ============================================================
export function showPanel(cadenceId) {
  const cadence = CADENCE_MAP[cadenceId];
  if (!cadence) return;

  currentCadenceId = cadenceId;

  // Save reference to the node that triggered the panel
  lastFocusedNode = document.querySelector(`[data-cadence-id="${cadenceId}"]`);

  // Update level badge
  levelBadge.textContent = LEVEL_LABELS[cadence.level] || cadence.level;
  levelBadge.className = `panel-level-badge ${cadence.level}`;

  // Inject content
  panelContent.innerHTML = buildContent(cadence);

  // Mark selected node
  setSelectedNode(cadenceId);

  // Show panel and backdrop
  panel.classList.add("is-visible");
  backdrop.classList.add("is-visible");
  panel.setAttribute("aria-hidden", "false");

  // Move focus to panel title
  const title = document.getElementById("panel-title");
  if (title) {
    title.setAttribute("tabindex", "-1");
    title.focus();
  }

  // Wire related cadence buttons
  panelContent.querySelectorAll(".related-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const relId = btn.dataset.cadenceId;
      if (relId) showPanel(relId);
    });
  });
}

// ============================================================
// PUBLIC: hidePanel
// ============================================================
export function hidePanel() {
  panel.classList.remove("is-visible");
  backdrop.classList.remove("is-visible");
  panel.setAttribute("aria-hidden", "true");

  setSelectedNode(null);

  // Return focus to the node that opened the panel
  if (lastFocusedNode) {
    lastFocusedNode.focus();
    lastFocusedNode = null;
  }

  currentCadenceId = null;
}

// ============================================================
// PUBLIC: isPanelOpen
// ============================================================
export function isPanelOpen() {
  return panel.classList.contains("is-visible");
}
