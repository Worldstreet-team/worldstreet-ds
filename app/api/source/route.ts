import { readFile } from "node:fs/promises";
import path from "node:path";
import registry from "@/registry.json";

// Serves the raw source of a registry item, e.g. /api/source?name=folder-component
export async function GET(request: Request) {
  const name = new URL(request.url).searchParams.get("name");
  if (!name) return new Response("Missing 'name' query.", { status: 400 });

  const item = registry.items.find((entry) => entry.name === name);
  const files = item?.files ?? [];
  if (!files.length) return new Response("Source not found.", { status: 404 });

  try {
    const sources = await Promise.all(
      files.map((file) => readFile(path.join(process.cwd(), file.path), "utf8")),
    );
    // patterns ship several files, so each one is labelled with where it installs
    const code =
      sources.length === 1
        ? sources[0]
        : sources
            .map((source, i) => {
              const file = files[i] as { path: string; target?: string };
              const where = (file.target ?? file.path).replace(/^@components\//, "components/");
              return `// ${where}\n\n${source.trimEnd()}`;
            })
            .join("\n\n");
    return new Response(code, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  } catch {
    return new Response("Unable to read source.", { status: 500 });
  }
}
