import usFlag from "../assets/images/us_flag.svg";
import euFlag from "../assets/images/eu_flag.svg";
import japanFlag from "../assets/images/japan_flag.svg";

export type GameType = {
  id: string;
  altName?: string;
  backup: string;
  comment: string;
  completed: boolean;
  date: string;
  description: string;
  dlcs?: string;
  genre: string;
  inputs?: Record<string, boolean | undefined>;
  latestUpdate?: string;
  name: string;
  owner?: boolean;
  playing: boolean;
  region: string;
  size: number;
  type: string;
  version?: string;
  working?: boolean;
  src: string | undefined;
};

const FLAGS: Record<string, string> = {
  EU: euFlag.src,
  PAL: euFlag.src,
  US: usFlag.src,
  "NTSC-U": usFlag.src,
  JAPAN: japanFlag.src,
};

export const getRegionFlag = (region: string): string => FLAGS[region] ?? "";

export const formatBytes = (bytes: number, decimals = 0): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

export const getTotalSize = (games: { size: number }[]): number =>
  games.reduce((totalSize, game) => totalSize + game.size, 0);
