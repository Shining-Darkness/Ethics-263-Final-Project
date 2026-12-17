import { mountAll } from "./mount.js";
function initAnticheatMatchup(root) {
    const threatPanels = Array.from(root.querySelectorAll("[data-threat]"));
    const optionGroups = Array.from(root.querySelectorAll("[data-options-for]"));
    const optionButtons = Array.from(root.querySelectorAll('choice-selector[data-group="option"] [data-choice]'));
    const detailPanels = Array.from(root.querySelectorAll('[data-section="details"] [data-panel]'));
    const toggleBtn = root.querySelector("[data-toggle-options]");
    const optionsSection = root.querySelector('[data-section="options"]');
    let activeCheat = root.dataset.initialCheat ?? "ring3";
    let activeOption = root.dataset.initialOption ?? "kernel";
    const sync = () => {
        for (const panel of threatPanels) {
            panel.hidden = panel.dataset.threat !== activeCheat;
        }
        for (const group of optionGroups) {
            group.hidden = group.dataset.optionsFor !== activeCheat;
        }
        // Keep the same option card highlighted when switching cheat levels
        for (const btn of optionButtons) {
            const isActive = btn.dataset.value === activeOption;
            btn.dataset.active = String(isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        }
        for (const panel of detailPanels) {
            panel.hidden =
                panel.dataset.cheat !== activeCheat ||
                    panel.dataset.option !== activeOption;
        }
    };
    root.addEventListener("choiceSelection", (event) => {
        const { group, value } = event.detail;
        if (group === "cheat") {
            activeCheat = value;
            sync();
        }
        else if (group === "option") {
            activeOption = value;
            sync();
        }
    });
    if (toggleBtn && optionsSection) {
        toggleBtn.addEventListener("click", () => {
            const willShow = optionsSection.hidden;
            optionsSection.hidden = !willShow;
            toggleBtn.setAttribute("aria-expanded", String(willShow));
            toggleBtn.textContent = willShow
                ? "Hide Anti-Cheat Options"
                : "Show Anti-Cheat Options";
        });
    }
    sync();
}
mountAll("anticheat-matchup", initAnticheatMatchup);
//# sourceMappingURL=anticheat-matchup.js.map