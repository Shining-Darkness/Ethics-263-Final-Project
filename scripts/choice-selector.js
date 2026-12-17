import { mountAll } from "./mount.js";
function dispatchChoiceSelection(target, detail) {
    const event = new CustomEvent("choiceSelection", {
        detail,
        bubbles: true,
        cancelable: true,
    });
    return target.dispatchEvent(event);
}
function setActiveChoice(choices, target) {
    for (const choice of choices) {
        const isActive = choice === target;
        choice.dataset.active = String(isActive);
        choice.setAttribute("aria-pressed", String(isActive));
    }
}
function initChoiceSelector(root) {
    const group = root.dataset.group ?? "default";
    const choices = Array.from(root.querySelectorAll("[data-choice]")).filter((el) => el.closest("choice-selector") === root);
    if (choices.length === 0)
        return;
    for (const choice of choices) {
        choice.addEventListener("click", () => {
            const value = choice.dataset.value;
            if (!value)
                return;
            setActiveChoice(choices, choice);
            dispatchChoiceSelection(root, { group, value });
        });
    }
}
mountAll("choice-selector", initChoiceSelector);
//# sourceMappingURL=choice-selector.js.map