import { mountAll } from "./mount.js";
function setActiveLayer(layers, target) {
    for (const layer of layers) {
        const isActive = layer === target;
        layer.dataset.active = String(isActive);
        layer.setAttribute("aria-pressed", String(isActive));
    }
}
function initStackedView(root) {
    const layers = Array.from(root.querySelectorAll(":scope > [data-layer]"));
    if (layers.length === 0)
        return;
    for (const layer of layers) {
        layer.addEventListener("click", () => setActiveLayer(layers, layer));
    }
}
mountAll("stacked-view", initStackedView);
//# sourceMappingURL=stacked-view.js.map