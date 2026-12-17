// Maps each init function to the set of DOM elements it has already initialized.
const mountedByInit = new WeakMap();
function scanAndMount(selector, init, scope) {
    let seen = mountedByInit.get(init);
    if (!seen) {
        seen = new WeakSet();
        mountedByInit.set(init, seen);
    }
    for (const el of scope.querySelectorAll(selector)) {
        if (seen.has(el))
            continue;
        seen.add(el);
        init(el);
    }
}
export function mountAll(selector, init, scope = document) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => scanAndMount(selector, init, scope), { once: true });
    }
    else {
        scanAndMount(selector, init, scope);
    }
}
//# sourceMappingURL=mount.js.map