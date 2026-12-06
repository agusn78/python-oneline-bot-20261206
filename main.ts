// Best One Line of Python — make.fun program/v1 text entry
// The entry is a single line of Python that prints the top 3 HTTP status
// codes from a web-server log piped on stdin — a real ops job in one line:
//   print(__import__('collections').Counter(__import__('re').findall(r'" (\d{3}) ',open(0).read())).most_common(3))
//
// Verified with python3 against Apache-style log lines:
//   [('200', 2), ('404', 1)]
//
// This program only writes the entry text to /output/entry.txt. It does not
// execute the Python itself; the Python line was verified separately with
// python3 before finalizing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  `print(__import__('collections').Counter(__import__('re').findall(r'" (\\d{3}) ',open(0).read())).most_common(3))`;

// The gate: /output/entry.txt must be UTF-8 text of 1–500 chars, not only
// whitespace. Fail loudly here rather than shipping a gate-invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 500 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-500 gate`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not carry a trailing newline");
}

// The grader's gate reads /output/entry.txt: absolute path first, per kit.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Local smoke mirror only: guarded so a read-only grader sandbox cannot
// fail the run (the /output/entry.txt write above is outside this guard).
try {
  mkdirSync(dirname("entry.txt") || ".", { recursive: true });
  writeFileSync("entry.txt", ENTRY, "utf8");
} catch {
  // Mirror is best-effort; the absolute-path write already succeeded.
}
