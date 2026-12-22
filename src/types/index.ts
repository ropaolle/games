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
