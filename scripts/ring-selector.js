import { mountAll } from "./mount.js";
function dispatchRingSelection(target, detail = { index: 0, name: "default" }) {
    const event = new CustomEvent("ringSelection", {
        detail,
        bubbles: true,
        cancelable: true,
    });
    return target.dispatchEvent(event);
}
function setActiveRing(rings, target) {
    for (const ring of rings) {
        const isActive = ring === target;
        ring.dataset.active = String(isActive);
        ring.setAttribute("aria-pressed", String(isActive));
    }
}
function initRingSelector(root) {
    const rings = Array.from(root.querySelectorAll(":scope > [data-layer]"));
    if (rings.length === 0)
        return;
    for (const [fallbackIndex, ring] of rings.entries()) {
        const name = ring.getAttribute("aria-label") ?? "default";
        const parsedRing = Number(ring.dataset.ring);
        const index = Number.isNaN(parsedRing) ? fallbackIndex : parsedRing;
        ring.addEventListener("click", () => {
            dispatchRingSelection(root, { index, name });
            setActiveRing(rings, ring);
        });
    }
}
mountAll("ring-selector", initRingSelector);
//# sourceMappingURL=ring-selector.js.map