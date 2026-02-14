const { runAgent } = require("./agent");

async function main() {
  // ── Test 1: Simple tool use ──────────────────
  // The agent should call get_weather once, then answer.
  console.log("═══════════════════════════════════════════");
  console.log("TEST 1: Simple tool use");
  console.log("═══════════════════════════════════════════");

  const answer1 = await runAgent("What's the weather like in Anchorage right now?");
  console.log("Final answer:", answer1);


  // ── Test 2: Multi-step reasoning ─────────────
  // The agent should call calculate AND get_weather,
  // then combine the results to answer.
  console.log("\n\n═══════════════════════════════════════════");
  console.log("TEST 2: Multi-step reasoning");
  console.log("═══════════════════════════════════════════");

  const answer2 = await runAgent(
    "What's 42 * 17? And is that number higher or lower than the temperature in New York?"
  );
  console.log("Final answer:", answer2);


  // ── Test 3: File operations ──────────────────
  // The agent should read package.json and summarize it.
  console.log("\n\n═══════════════════════════════════════════");
  console.log("TEST 3: File operations");
  console.log("═══════════════════════════════════════════");

  const answer3 = await runAgent(
    "Read my package.json file and tell me what dependencies I have installed."
  );
  console.log("Final answer:", answer3);


  // ── Test 4: Chained file operations ──────────
  // The agent should list files, then read one of them.
  console.log("\n\n═══════════════════════════════════════════");
  console.log("TEST 4: Chained tool calls");
  console.log("═══════════════════════════════════════════");

  const answer4 = await runAgent(
    "List the files in the current directory, then read the contents of agent.js and give me a one-paragraph summary of what it does."
  );
  console.log("Final answer:", answer4);
}

main().catch(console.error);
