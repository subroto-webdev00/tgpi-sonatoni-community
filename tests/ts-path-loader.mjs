import { existsSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function resolveModule(specifier, context, nextResolve) {
  if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
  const base = resolve(projectRoot, "src", specifier.slice(2));
  const candidate = [`${base}.ts`, `${base}.tsx`, `${base}.js`, resolve(base, "index.ts"), base]
    .find((path) => existsSync(path));
  if (!candidate) throw new Error(`Could not resolve TypeScript alias ${specifier}`);
  if (!statSync(candidate).isFile()) throw new Error(`TypeScript alias did not resolve to a file: ${specifier}`);
  return nextResolve(pathToFileURL(candidate).href, context);
}

export { resolveModule as resolve };
