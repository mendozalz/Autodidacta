import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const LAB_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(LAB_DIR, "..");
const VIRTUAL_ID = "virtual:autodidacta-data";
const RESOLVED_VIRTUAL_ID = "\0" + VIRTUAL_ID;

function readYaml(relPath: string): unknown {
  const fullPath = path.join(REPO_ROOT, relPath);
  return yaml.load(fs.readFileSync(fullPath, "utf-8"));
}

function loadRepoData(): string {
  const curriculum = readYaml("curriculum/curriculum.yaml");
  const progress = readYaml("progress/progress.yaml");
  const evidence = readYaml("progress/evidence_log.yaml");
  const catalogDir = path.join(REPO_ROOT, "resources/catalog");
  const resources = fs
    .readdirSync(catalogDir)
    .filter((name) => name.endsWith(".yaml"))
    .sort()
    .map((name) => readYaml(path.join("resources/catalog", name)));

  const inboxDir = path.join(REPO_ROOT, "resources/inbox");
  const inboxCount = fs.existsSync(inboxDir)
    ? fs
        .readdirSync(inboxDir)
        .filter((name) => name !== "README.md" && !name.startsWith("."))
        .length
    : 0;

  return `export const repoData = ${JSON.stringify({
    curriculum,
    progress,
    evidence,
    resources,
    inboxCount,
  })};`;
}

function autodidactaDataPlugin(): Plugin {
  const watchedPaths = [
    path.join(REPO_ROOT, "curriculum/curriculum.yaml"),
    path.join(REPO_ROOT, "progress/progress.yaml"),
    path.join(REPO_ROOT, "progress/evidence_log.yaml"),
    path.join(REPO_ROOT, "resources/catalog"),
    path.join(REPO_ROOT, "resources/inbox"),
  ];

  return {
    name: "autodidacta-yaml-data",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return loadRepoData();
      }
      return null;
    },
    configureServer(server) {
      for (const wp of watchedPaths) {
        server.watcher.add(wp);
      }
      server.watcher.on("change", (changed) => {
        if (
          watchedPaths.some(
            (wp) => changed === wp || changed.startsWith(wp + path.sep),
          )
        ) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: "full-reload" });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), autodidactaDataPlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
