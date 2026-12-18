import { useEffect, useRef, useState } from "react";
import { setupGameSelection } from "./game-selection";
import { updateDisplayedGridSize, type GameType } from "./utils";

interface Props {
  games: GameType[];
}

const getGenreCounts = (games: GameType[]) => {
  const counts = new Map<string, number>();

  for (const game of games) {
    const genres = new Set(
      game.genre
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean),
    );
    for (const genre of genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1);
    }
  }

  return [...counts].map(([genre, count]) => ({ genre, count })).sort((a, b) => a.genre.localeCompare(b.genre));
};

const getPlatformCounts = (games: GameType[]) => {
  const counts = new Map<string, number>();

  for (const game of games) {
    counts.set(game.type, (counts.get(game.type) ?? 0) + 1);
  }

  return [...counts]
    .map(([platform, count]) => ({ platform, count }))
    .sort((a, b) => a.platform.localeCompare(b.platform));
};

export default function GameFilters({ games }: Props) {
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [sort, setSort] = useState("");
  const [completedOnly, setCompletedOnly] = useState(false);
  const [playingOnly, setPlayingOnly] = useState(false);
  const [selectedOnly, setSelectedOnly] = useState(false);
  const [selectionChangeCount, setSelectionChangeCount] = useState(0);
  const originalCardsByGrid = useRef<Map<HTMLElement, HTMLElement[]> | null>(null);

  useEffect(() => {
    const removeSelectionHandler = setupGameSelection();
    const handleSelectionChange = () => setSelectionChangeCount((count) => count + 1);
    document.addEventListener("game-selection-change", handleSelectionChange);

    return () => {
      removeSelectionHandler();
      document.removeEventListener("game-selection-change", handleSelectionChange);
    };
  }, []);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-game-card]"));

    if (!originalCardsByGrid.current) {
      const originalCards = new Map<HTMLElement, HTMLElement[]>();
      for (const card of cards) {
        const grid = card.parentElement;
        if (!grid) continue;
        const gridCards = originalCards.get(grid) ?? [];
        gridCards.push(card);
        originalCards.set(grid, gridCards);
      }
      originalCardsByGrid.current = originalCards;
    }

    const [field, direction] = sort.split("-");
    const originalCards = originalCardsByGrid.current;
    const multiplier = direction === "asc" ? 1 : -1;

    for (const [grid, initialCards] of originalCards) {
      if (!field || !direction) {
        grid.append(...initialCards);
        continue;
      }

      const sortedCards = [...initialCards];
      sortedCards.sort((a, b) => {
        if (field === "size") {
          return (Number(a.dataset.gameSize) - Number(b.dataset.gameSize)) * multiplier;
        }

        const aValue = field === "name" ? (a.dataset.gameTitle ?? "") : (a.dataset.gameId ?? "");
        const bValue = field === "name" ? (b.dataset.gameTitle ?? "") : (b.dataset.gameId ?? "");
        return aValue.localeCompare(bValue, undefined, { numeric: true, sensitivity: "base" }) * multiplier;
      });
      grid.append(...sortedCards);
    }

    const normalizedQuery = query.trim().toLowerCase();
    const normalizedGenre = selectedGenre.toLowerCase();
    const normalizedPlatform = selectedPlatform.toLowerCase();
    let visibleCount = 0;

    for (const card of cards) {
      const title = card.dataset.gameTitle?.toLowerCase() ?? "";
      const genre = card.dataset.gameGenre?.toLowerCase() ?? "";
      const platform = card.dataset.gamePlatform?.toLowerCase() ?? "";
      const isCompleted = card.dataset.gameCompleted === "true";
      const isPlaying = card.dataset.gamePlaying === "true";
      const isSelected = card.dataset.gameSelected === "true";
      const matchesText = title.includes(normalizedQuery) || genre.includes(normalizedQuery);
      const matchesGenre =
        !normalizedGenre || genre.split(",").some((value) => value.trim() === normalizedGenre);
      const matchesPlatform = !normalizedPlatform || platform === normalizedPlatform;
      const isVisible =
        matchesText &&
        matchesGenre &&
        matchesPlatform &&
        (!completedOnly || isCompleted) &&
        (!playingOnly || isPlaying) &&
        (!selectedOnly || isSelected);

      card.style.display = isVisible ? "" : "none";
      if (isVisible) visibleCount++;
    }

    const visibleGameCount = document.querySelector<HTMLElement>("[data-visible-game-count]");
    if (visibleGameCount) visibleGameCount.textContent = String(visibleCount);

    document.querySelectorAll<HTMLElement>("[data-game-grid]").forEach((grid) => {
      const hasVisibleGames = Array.from(grid.querySelectorAll<HTMLElement>("[data-game-card]")).some(
        (card) => card.style.display !== "none",
      );
      grid.hidden = !hasVisibleGames;
      updateDisplayedGridSize(grid);
    });
  }, [completedOnly, playingOnly, query, selectedGenre, selectedPlatform, selectedOnly, selectionChangeCount, sort]);

  const genreCounts = getGenreCounts(games);
  const platformCounts = getPlatformCounts(games);

  return (
    <>
      <div className="flex flex-wrap items-center99 items-start gap-4 mb-8x">
        <div className="w-full min-w-96 flex-1">
          <input
            type="search"
            placeholder="Filter games by title or genre..."
            aria-label="Filter games by title or genre"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
          <div data-game-count className="text-sm text-gray-600 mt-2 mb-8x" aria-live="polite">
            Showing <span data-visible-game-count>{games.length}</span> of {games.length} games (
            <span data-game-selection-count>0 selected</span>)
          </div>
        </div>

        <label className="sr-only" htmlFor="genre-filter">
          Filter games by genre
        </label>
        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={(event) => setSelectedGenre(event.target.value)}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 capitalize"
        >
          <option value="">- All genres -</option>
          {genreCounts.map(({ genre, count }) => (
            <option key={genre} value={genre}>
              {genre} ({count})
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="platform-filter">
          Filter games by platform
        </label>
        <select
          id="platform-filter"
          value={selectedPlatform}
          onChange={(event) => setSelectedPlatform(event.target.value)}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 capitalize"
        >
          <option value="">- All Platforms -</option>
          {platformCounts.map(({ platform, count }) => (
            <option key={platform} value={platform}>
              {platform} ({count})
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="sort-games">
          Sort games
        </label>
        <select
          id="sort-games"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        >
          <option value="">- Original order -</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="size-asc">Size (smallest first)</option>
          <option value="size-desc">Size (largest first)</option>
          <option value="id-asc">ID (ascending)</option>
          <option value="id-desc">ID (descending)</option>
        </select>
      </div>

      <div className="flex justify-end gap-4 mt-2 mb-8">
        <label className="inline-flex items-center gap-2 text-sm text-gray-700 max-w-40">
          <input
            type="checkbox"
            checked={completedOnly}
            onChange={(event) => setCompletedOnly(event.target.checked)}
            className="size-6 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Completed</span>
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-gray-700 max-w-40">
          <input
            type="checkbox"
            checked={playingOnly}
            onChange={(event) => setPlayingOnly(event.target.checked)}
            className="size-6 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Playing</span>
        </label>
        <label className="inline-flex items-center gap-2 text-sm text-gray-700 max-w-40">
          <input
            type="checkbox"
            checked={selectedOnly}
            onChange={(event) => setSelectedOnly(event.target.checked)}
            className="size-6 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Selected</span>
        </label>
      </div>
    </>
  );
}
