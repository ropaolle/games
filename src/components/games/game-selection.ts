const selectedCardClasses = ["border-blue-600", "bg-blue-50", "shadow-xl", "ring-4", "ring-blue-400"];

export const setupGameSelection = (): (() => void) => {
  const updateCount = () => {
    const count = document.querySelectorAll<HTMLElement>("[data-game-card][data-game-selected='true']").length;
    const label = `${count} selected`;

    document.querySelectorAll<HTMLElement>("[data-game-selection-count]").forEach((counter) => {
      counter.textContent = label;
    });
  };

  const handleClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest<HTMLButtonElement>("[data-game-select]");
    const card = button?.closest<HTMLElement>("[data-game-card]");
    if (!button || !card) return;

    const isSelected = card.dataset.gameSelected !== "true";
    card.dataset.gameSelected = String(isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.setAttribute("aria-label", `${isSelected ? "Deselect" : "Select"} ${card.dataset.gameTitle ?? "game"}`);
    selectedCardClasses.forEach((className) => card.classList.toggle(className, isSelected));
    updateCount();
    document.dispatchEvent(new Event("game-selection-change"));
  };

  document.addEventListener("click", handleClick);
  updateCount();

  return () => document.removeEventListener("click", handleClick);
};
