export const formatBytes = (bytes: number, decimals = 0): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

export const getTotalSize = (games: { size: number }[]): number =>
  games.reduce((totalSize, game) => totalSize + game.size, 0);

/**
 * Prepends the configured Astro base path to app-relative hrefs while leaving
 * external URLs, protocol-relative URLs, fragments, queries, and parent-relative
 * paths unchanged.
 */
export function withBase(href: string, base: string = import.meta.env.BASE_URL): string {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("?") ||
    href.startsWith("//") ||
    href === ".." ||
    href.startsWith("../") ||
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(href)
  ) {
    return href;
  }

  const normalizedBase = base.replace(/\/+$/, "");
  const cleanPath = href === "." ? "" : href.replace(/^(?:\.\/|\/)+/, "");

  return `${normalizedBase}/${cleanPath}`;
}
