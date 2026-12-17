import { mountAll } from "./mount.js";
function initKernelRingVisualizer(root) {
    // 1. Grab the specific named section inside root
    const section = root.querySelector('[data-section="details"]');
    if (!section)
        return;
    // 2. Grab all elements inside that section with your custom tag
    const panels = Array.from(section.querySelectorAll("[data-panel]"));
    root.addEventListener("ringSelection", (event) => {
        const { index } = event.detail;
        for (const panel of panels) {
            // Read data-ring="..." via .dataset
            panel.hidden = panel.dataset.ring !== String(index);
        }
    });
}
mountAll("kernel-ring-visualizer", initKernelRingVisualizer);
//# sourceMappingURL=kernel-ring-visualizer.js.map