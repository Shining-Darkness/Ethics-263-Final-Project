import { mountAll } from "./mount.js";
function initTestWidget(root) {
    const btn = root.querySelector("[data-btn]");
    const out = root.querySelector("[data-out]");
    if (!btn || !out)
        return;
    let clicks = 0;
    btn.addEventListener("click", () => {
        clicks += 1;
        out.textContent = String(clicks);
    });
}
mountAll("test-widget", initTestWidget);
//# sourceMappingURL=test-widget.js.map