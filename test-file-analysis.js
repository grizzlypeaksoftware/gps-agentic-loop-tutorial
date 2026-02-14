const { runAgent } = require("./agent");

async function main() {
  // ── Multi-step file analysis ─────────────────
  // The agent should list files, read each JS file,
  // reason about their contents, and write a report.
  // Expected: 4-5+ loop iterations.
  console.log("═══════════════════════════════════════════");
  console.log("TEST: Multi-step file analysis");
  console.log("═══════════════════════════════════════════");

  const answer = await runAgent(
    "List all the files in this directory, read each JavaScript file, and write a summary report to a file called REPORT.md that includes the filename, line count, and a one-sentence description of what each file does."
  );
  console.log("Final answer:", answer);
}

main().catch(console.error);