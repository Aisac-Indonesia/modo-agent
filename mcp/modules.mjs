// What the MCP servers of MODO Agent know and can do. See mcp/README.md.
//
// `ops` are the tools made for this project. Tools for the files of a module (list,
// read, search, change) come from kit.mjs by themselves.

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

import { oneOf, openProject, outline, Refused, section, text } from "./kit.mjs";

const project = openProject(import.meta.url);

export { project };
export const key = "modo-agent";
export const name = "MODO Agent";
export const about =
  "MODO Agent is a story writing assistant: a desktop app (Electron, Windows and Linux) and a terminal command that work on the user's MODO projects with their own AI. This server is about the app itself (install, commands, AI, privacy, Linux packaging). The data of MODO (projects, stories, scripts, accounts) is NOT here: it is reached through the MCP server of the website MODO (user and admin), for the user side https://stoodio.qmodo.co/mcp. This repository has no source code of the app: only the documents and the Linux packaging. Users read Indonesian, keep it that way.";

/** A module without `door` is there for everybody. `edit` says which of its files the admin server may change. */
export const modules = {
  aplikasi: { title: "Aplikasi", about: "What the app is, install, terminal commands, AI, privacy, third-party software.", files: ["README.md", "THIRD-PARTY.md"], edit: true },
  linux: { title: "Paket Linux", about: "Puts the released Windows app on Linux's Electron.", files: ["linux/**"], edit: ["linux/*.mjs"], door: "admin" },
  rilis: { title: "Build dan rilis", about: "Version, electron-builder settings, the Linux workflow.", files: ["package.json", ".github/**", ".gitignore"], edit: ["package.json", ".github/**"], door: "admin" },
};

export const scripts = {};

const readme = () => project.read("README.md");
const TOPICS = { terminal: "Mulai di terminal", ai: "AI yang bisa dipakai", privacy: "Yang dijaga", install: "Memasang" };
const refuse = (message) => {
  throw new Refused(message);
};

/** Rows of the command table in the README. */
const commands = () => [...readme().matchAll(/^\| `(\/[\w-]+)` \| (.+?) \|$/gm)].map((m) => ({ command: m[1], does: m[2] }));

function problems() {
  const found = [];
  const pkg = project.json("package.json");
  const workflow = project.read(".github/workflows/linux.yml");
  const repack = project.read("linux/repack.mjs");
  if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) found.push("package.json: version is not x.y.z");
  const build = pkg.build ?? refuse("package.json has no build settings");
  if (!build.linux?.icon || !existsSync(project.at(build.linux.icon))) found.push("package.json: build.linux.icon is not there");
  if (!pkg.devDependencies?.electron) found.push("package.json: electron is missing in devDependencies");
  for (const file of ["linux/repack.mjs"]) if (!workflow.includes(file) || !existsSync(project.at(file))) found.push(`${file} is not there or not used by the workflow`);
  const expected = build.linux?.artifactName?.replace("${version}", "$VERSION").replace(".${ext}", ".deb");
  if (!expected || !workflow.includes(expected)) found.push(`the workflow does not use the file name of build.linux.artifactName (${expected})`);
  if (!workflow.includes(`try deb ${build.linux?.executableName}`) || !repack.includes(`"${build.linux?.executableName}"`)) found.push("build.linux.executableName differs from the name in the workflow or in linux/repack.mjs");
  const run = spawnSync(process.execPath, ["--check", project.at("linux/repack.mjs")], { encoding: "utf8", timeout: 20_000 });
  if (run.status !== 0) found.push(`node --check linux/repack.mjs: ${run.stderr.trim().split("\n").slice(0, 5).join(" | ")}`);
  return found;
}

export const ops = [
  {
    module: "aplikasi", name: "get_app", kind: "read", title: "About the app", about: "What the app is, its two forms, version and the sections of the README.", input: {},
    run: () => {
      const pkg = project.json("package.json");
      const source = readme();
      return { app: pkg.productName, version: pkg.version, description: pkg.description, download: pkg.homepage, website_mcp: "https://stoodio.qmodo.co/mcp", intro: source.slice(0, source.indexOf("\n## ")).trim(), topics: Object.keys(TOPICS), sections: outline(source).headings.map((h) => h.text) };
    },
  },
  {
    module: "aplikasi", name: "get_guide", kind: "read", title: "Guide", about: "One part of the guide: start in the terminal, supported AI, what is protected (privacy), or installing.", input: { topic: oneOf(Object.keys(TOPICS)) },
    run: ({ topic }) => section(readme(), TOPICS[topic]),
  },
  { module: "aplikasi", name: "list_commands", kind: "read", title: "Commands", about: "The ready-made commands typed in the terminal form, with what they do.", input: {}, run: () => commands() },

  // ── Only for maintainers ──
  {
    module: "rilis", name: "get_release_setup", kind: "read", door: "admin", title: "How a release is built", about: "Version, electron-builder settings and the steps of the Linux workflow. The Windows installer is not built from this repository.", input: {},
    run: () => {
      const pkg = project.json("package.json");
      const workflow = project.read(".github/workflows/linux.yml");
      return { version: pkg.version, release_needed: `v${pkg.version} with MODO-Agent-Setup-${pkg.version}.exe`, build: pkg.build, devDependencies: pkg.devDependencies, started: /workflow_dispatch/.test(workflow) ? "by hand (workflow_dispatch)" : "see the workflow", steps: [...workflow.matchAll(/^ {6}- name: (.+)$/gm)].map((m) => m[1]) };
    },
  },
  {
    module: "rilis", name: "check_project", kind: "read", door: "admin", title: "Check the project", about: "package.json and build settings, files they name, names used by the workflow and the repack script, node --check.", input: {},
    run: () => {
      const found = problems();
      return { ok: found.length === 0, problems: found, version: project.json("package.json").version };
    },
  },
  {
    module: "rilis", name: "set_version", kind: "change", door: "admin", title: "Change the version", about: "Sets the version in package.json. The Linux workflow only works once the release v<version> holds the Windows installer of the same version.", input: { version: text(20, "x.y.z") },
    run: ({ version }) => {
      if (!/^\d+\.\d+\.\d+$/.test(version)) refuse("The version is three numbers, such as 0.3.0.");
      const before = project.json("package.json").version;
      project.write("package.json", project.read("package.json").replace(`"version": ${JSON.stringify(before)}`, () => `"version": "${version}"`));
      return { before, now: project.json("package.json").version };
    },
  },
];
