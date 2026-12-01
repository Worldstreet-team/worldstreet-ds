const HOST = "https://worldstreet-ds.vercel.app";

// installable samples link to the deployed photos; the docs serve the same files from this site
export function localizeAssets<T>(data: T): T {
  if (typeof data === "string") return (data.startsWith(HOST) ? data.slice(HOST.length) : data) as T;
  if (Array.isArray(data)) return data.map(localizeAssets) as T;
  if (data && typeof data === "object" && Object.getPrototypeOf(data) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, localizeAssets(value)]),
    ) as T;
  }
  return data;
}
