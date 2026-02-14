const { runAgent } = require("./agent");

async function main() {
  // ── Math + reasoning chain ───────────────────
  // The agent should call calculate for the gas math,
  // call get_weather twice (Anchorage + Fairbanks),
  // then synthesize everything into a final answer.
  // Expected: 3-4 loop iterations.
  console.log("═══════════════════════════════════════════");
  console.log("TEST: Math + weather reasoning chain");
  console.log("═══════════════════════════════════════════");

  const answer = await runAgent(
    "I'm planning a road trip from Anchorage to Fairbanks, which is 358 miles. If gas costs $4.29 per gallon and my truck gets 18 miles per gallon, how much will gas cost for the round trip? Also check the weather in both cities and tell me if I should be worried about driving conditions. when completed save the final answer to a file called ROAD_TRIP_PLAN.md"
  );
  console.log("Final answer:", answer);
}

main().catch(console.error);