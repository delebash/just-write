// SPDX-License-Identifier: MIT
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { findServerCheckout } from "../../just-core/scripts/lib/checkouts.js";

const root = dirname(import.meta.dirname);
const docgen = process.env.FAMILY_DOCGEN_DIR || findServerCheckout(dirname(root), "just-ai-i18n-docgen-server");
if (!docgen) throw new Error("The docgen checkout was not found beside this app. Set FAMILY_DOCGEN_DIR to its path.");
const result = spawnSync(process.execPath, [
  join(docgen, "scripts/node24.js"), join(docgen, "server/src/cli.js"),
  "extract", "just-ai-i18n-docgen/config.json", "--check",
], { cwd: root, stdio: "inherit" });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
