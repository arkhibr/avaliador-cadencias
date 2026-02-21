// scripts/main.js
// Application entry point: renders the diagram and wires all events

import { renderDiagram } from './diagram.js';
import { showPanel, hidePanel, isPanelOpen } from './panel.js';

document.addEventListener('DOMContentLoaded', () => {
  // ── Phase 2: Build the SVG diagram ──────────────────────────
  renderDiagram();

  // ── Diagram: click on a cadence node ────────────────────────
  const diagramContainer = document.getElementById('diagram-container');
  diagramContainer.addEventListener('click', (event) => {
    const node = event.target.closest('[data-cadence-id]');
    if (node) {
      showPanel(node.dataset.cadenceId);
    }
  });

  // ── Diagram: keyboard (Enter / Space) on a focused node ─────
  diagramContainer.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      const node = event.target.closest('[data-cadence-id]');
      if (node) {
        event.preventDefault();
        showPanel(node.dataset.cadenceId);
      }
    }
  });

  // ── Panel: close button ──────────────────────────────────────
  document.getElementById('panel-close').addEventListener('click', hidePanel);

  // ── Backdrop: click outside panel ───────────────────────────
  document.getElementById('backdrop').addEventListener('click', hidePanel);

  // ── Global: Escape key closes panel ─────────────────────────
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isPanelOpen()) {
      hidePanel();
    }
  });
});
