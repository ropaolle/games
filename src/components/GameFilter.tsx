import { useMemo, useState } from "react";

type GameSummary = {
  id: string;
  name: string;
  genre: string;
};

type Props = {
  games: GameSummary[];
};

export default function GameFilter({ games }: Props) {
  const [nameFilter, setNameFilter] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const genres = useMemo(
    () =>
      [
        ...new Set(
          games.flatMap((game) =>
            game.genre
              .split(",")
              .map((genre) => genre.trim())
              .filter(Boolean),
          ),
        ),
      ].sort((a, b) => a.localeCompare(b)),
    [games],
  );

  const normalizedNameFilter = nameFilter.trim().toLocaleLowerCase();
  const matchedGames = games.filter((game) => {
    const matchesName = game.name.toLocaleLowerCase().includes(normalizedNameFilter);
    const matchesGenre =
      !selectedGenre ||
      game.genre
        .split(",")
        .some((genre) => genre.trim().toLocaleLowerCase() === selectedGenre.toLocaleLowerCase());

    return matchesName && matchesGenre;
  });

  return (
    <section className="mb-8">
      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">Game name</span>
          <input
            type="search"
            value={nameFilter}
            onChange={(event) => setNameFilter(event.target.value)}
            placeholder="Search game titles"
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">Genre</span>
          <select
            value={selectedGenre}
            onChange={(event) => setSelectedGenre(event.target.value)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            <option value="">All genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-gray-600" aria-live="polite">
        {matchedGames.length} matching games
      </p>
      {matchedGames.length > 0 ? (
        <ul className="mt-2 list-inside list-disc space-y-1">
          {matchedGames.map((game) => (
            <li key={game.id}>{game.name}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-gray-600">No matching games.</p>
      )}
    </section>
  );
}
