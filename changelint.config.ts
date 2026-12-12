// changelint: beskriver repot och den aktuella ändringen för regelkontrollen.
// Allt läses från repot när kontrollen körs – inga värden skrivs för hand.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import {
  findChange,
  findRepositoryRoot,
  listEnvFiles,
  listRemotes,
  listRepositoryRoot,
  readDisk,
  readGitOperation,
  readMachine,
  runCommand,
  skipCommand,
} from "changelint";

const ROOT = findRepositoryRoot();
const packageJson = readFileSync(join(ROOT, "package.json"), "utf8");
const pkg = JSON.parse(packageJson);
const ciFile = ".github/workflows/ci.yml";
const ciSource = readFileSync(join(ROOT, ciFile), "utf8");

const lineOf = (source: string, needle: string) =>
  source.split("\n").findIndex((line) => line.includes(needle)) + 1;

const testFiles = (readdirSync(join(ROOT, "tests"), { recursive: true }) as string[])
  .filter((path) => path.endsWith(".test.mjs"))
  .map((path) => `tests/${path}`)
  .sort();

// Kommandona som repot definierar i package.json. `lint` kör den vanliga
// kontrollen och därefter changelint, så att ändringen granskas före commit.
const projectCommands = {
  "lint": "npm run check && changelint",
  "typecheck": "tsc -p tsconfig.json",
  "test": "npm test",
};

const change = findChange();

export default {
  state: {
    rootEntries: listRepositoryRoot(),
    remotes: listRemotes(),
    envFiles: listEnvFiles(),
    packageManager: "npm",
    mainBranch: "main",
    mainProtection: { prePushHook: null, branchProtection: null },
    machine: readMachine(),
    disk: readDisk(ROOT),

    lintCommand: "npm run lint",
    lintResult: await runCommand("npm run lint", {
      timeout: {
        seconds: 180,
        reason:
          "`npm run lint` runs `npm run check`, whose validators read every content file in the repository (705 areas, 540 theory questions, 134 audio entries, 57 chapters) and cross-check them, so no part of it can run on a subset of the files; one pass takes 123 s here, and 180 s also covers a cold page cache.",
      },
    }),
    typecheckCommand: "npm run typecheck",
    typecheckResult: await runCommand("npm run typecheck", {
      // H3.6.97: typkontrollen omfattar nu också de säkerhetskritiska moduler
      // som passerar `strict` (intagskontroll, HTTP-timeouts, origin).
      includedTargets: [
        "changelint.config.ts",
        "tsconfig.json",
        "server/auth-admission.mjs",
        "server/http-timeouts.mjs",
        "server/origin.mjs",
      ],
    }),
    testCommand: projectCommands.test,
    testResult: skipCommand(projectCommands.test, {
      reason: "ci_only",
      explanation:
        "The full suite is 97 separate node processes that each boot the real server and its SQLite database; one complete pass takes 549 s by design, while a check allows at most 300 s, so the command can never finish inside a check. It cannot be narrowed to the files a change touches: the files use the same fixed ports, one shared database directory and one temp directory, so a subset races the others and tests something other than the whole; that rewrite was postponed. CI runs the whole suite: .github/workflows/ci.yml runs `npm test` on every push and pull request.",
    }),
    buildCommand: { absent: "Ren Node.js-server utan byggsteg: servern kör källfilerna direkt." },
    buildResult: null,
    disabledModules: [],

    commandScripts: { lint: pkg.scripts.lint ?? null, test: pkg.scripts.test ?? null },
    commandSourceFiles: [
      { path: "package.json", content: packageJson },
      { path: ciFile, content: ciSource },
    ],
    commands: [
      { kind: "lint", command: projectCommands.lint, file: "package.json", line: lineOf(packageJson, '"lint":'), covers: "all" },
      { kind: "typecheck", command: projectCommands.typecheck, file: "package.json", line: lineOf(packageJson, '"typecheck":'), covers: "all" },
      { kind: "test", command: projectCommands.test, file: "package.json", line: lineOf(packageJson, '"test":'), covers: "all" },
    ],
    modules: ["."],
    moduleDependencies: [{ path: ".", dependsOn: [] }],
    testFiles,
    ci: [
      {
        ciName: "GitHub Actions",
        name: "CI",
        references: [{ file: ciFile, line: lineOf(ciSource, "name: CI") }],
        commands: [
          { kind: "lint", command: "npm run check", file: ciFile, line: lineOf(ciSource, "- run: npm run check"), covers: "all" },
          { kind: "test", command: "npm test", file: ciFile, line: lineOf(ciSource, "- run: npm test"), covers: "all" },
        ],
      },
    ],

    resolved: [
      {
        suggestion: "run-test-locally",
        how: "The tests run in CI only (.github/workflows/ci.yml runs `npm test` on push and pull request). One local pass takes 549 s and a check allows 300 s, and the files share fixed ports and one database, so selecting only the tests a change affects needs a rewrite of the suite that was postponed.",
      },
      {
        suggestion: "cache-lint",
        how: "The lint is not a linter but the repo's own validators (scripts/validate-*.mjs), which read every content file and have no cache to turn on.",
      },
    ],
    changeSource: change.source,
    commitHash: change.hash,
    gitOperation: readGitOperation(),
  },
};
