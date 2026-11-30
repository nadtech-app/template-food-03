import fs from "node:fs";
import path from "node:path";
import routes from "@/data/routes.json";

export type SitePage = { route: string; title: string; description: string; bodyClass: string; html: string };
export { routes };

const dir = path.join(process.cwd(), "src/data/pages");

export function getPage(slug: string[] = []): SitePage | null {
  const route = slug.map(decodeURIComponent).join("/");
  if (!routes.includes(route)) return null;
  return JSON.parse(fs.readFileSync(path.join(dir, `${route ? route.replaceAll("/", "__") : "index"}.json`), "utf8"));
}
