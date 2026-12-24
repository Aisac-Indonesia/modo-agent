// Puts the released Windows app on Linux's own Electron. The program itself is taken
// from the installer as it is; nothing is changed or added.  node linux/repack.mjs <installer.exe>
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";
import { extractFile } from "@electron/asar";

const unpack = (file, to) => execFileSync("7z", ["x", "-y", "-bso0", `-o${to}`, file], { stdio: "inherit" });
for (const dir of ["installer", "windows", "stage"]) rmSync(dir, { recursive: true, force: true });

unpack(process.argv[2], "installer");
unpack(join("installer", "$PLUGINSDIR", "app-64.7z"), "windows");

const asar = join("windows", "resources", "app.asar");
const { version } = JSON.parse(extractFile(asar, "package.json").toString("utf8"));
const wanted = JSON.parse(readFileSync("package.json", "utf8")).version;
if (version !== wanted) throw new Error(`The installer holds ${version}, package.json says ${wanted}`);

cpSync(join("node_modules", "electron", "dist"), "stage", { recursive: true });
renameSync(join("stage", "electron"), join("stage", "modo-agent"));
rmSync(join("stage", "resources", "default_app.asar"), { force: true });
cpSync(asar, join("stage", "resources", "app.asar"));
if (existsSync(`${asar}.unpacked`)) cpSync(`${asar}.unpacked`, join("stage", "resources", "app.asar.unpacked"), { recursive: true });
for (const name of readdirSync(join("stage", "locales"))) if (!["en-US.pak", "id.pak"].includes(name)) rmSync(join("stage", "locales", name));
console.log(`MODO Agent ${version} is ready in stage/`);
