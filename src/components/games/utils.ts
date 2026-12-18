export type GameType = {
  id: string;
  altName?: string; // PS4
  backup: string;
  comment: string;
  completed: boolean;
  date: string;
  description: string;
  dlcs?: string; // PS4
  genre: string;
  inputs?: Record<string, boolean | undefined>; // Wii
  latestUpdate?: string; // PS4
  name: string;
  owner?: boolean; // PS4
  playing: boolean;
  region: string;
  size: number;
  type: string;
  version?: string; // PS4
  src: string;
};

export const formatBytes = (bytes: number, decimals = 0): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

export const getTotalSize = (games: { size: number }[]): number =>
  games.reduce((totalSize, game) => totalSize + game.size, 0);

export const updateDisplayedGridSize = (grid: HTMLElement): void => {
  const visibleCards = Array.from(grid.querySelectorAll<HTMLElement>("[data-game-card]")).filter(
    (card) => card.style.display !== "none",
  );
  const size = visibleCards.reduce((total, card) => total + Number(card.dataset.gameSize), 0);
  const sizeElement = grid.querySelector<HTMLElement>("[data-game-grid-size]");

  if (sizeElement) sizeElement.textContent = formatBytes(size);
};
