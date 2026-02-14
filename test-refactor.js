const { runAgent } = require("./agent");

async function main() {
  // ── File refactoring + self-verification ─────
  // The agent should read tools.js, write a new
  // version with an added tool, then read both
  // files back and verify correctness.
  // Expected: 4-5+ loop iterations.
  console.log("═══════════════════════════════════════════");
  console.log("TEST: File refactoring with self-verification");
  console.log("═══════════════════════════════════════════");

  const answer = await runAgent(
    "Read tools.js, then write a new version of it to tools-v2.js that adds a 'run_shell_command' tool. Include the definition and a working implementation that uses child_process.exec. Then read both files back and confirm the new version has everything the original had plus the new tool."
  );
  console.log("Final answer:", answer);
}

main().catch(console.error);