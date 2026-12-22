import type { GameType } from "../../types";

interface StatusIconProps {
  value: boolean | string;
  icon: string;
  title: string;
}

export function StatusIcon({ value, icon, title }: StatusIconProps) {
  if (!value) return null;

  return (
    <p className="text-right font-medium text-xl text-black" title={title}>
      {icon}
    </p>
  );
}

interface Props {
  game: GameType;
}

const updateValue = ({ latestUpdate, version }: GameType) =>
  Boolean(latestUpdate && version && latestUpdate !== "No Update" && latestUpdate > version);

const updateTitle = ({ latestUpdate, version }: GameType) =>
  `${version ?? "Unknown"} (latest ${latestUpdate ?? "Unknown"})`;

export default function StatusIcons({ game }: Props) {
  return (
    <>
      <StatusIcon value={updateValue(game)} icon="⚠️" title={updateTitle(game)} />
      <StatusIcon value={game.dlcs ?? ""} icon="📦" title={game.dlcs ?? "DLC"} />
      <StatusIcon value={game.owner ?? false} icon="💳" title="Köpt i PSN" />
      <StatusIcon value={game.completed} icon="👍" title="Completed" />
      <StatusIcon value={game.backup} icon="💾" title={game.backup} />
    </>
  );
}
