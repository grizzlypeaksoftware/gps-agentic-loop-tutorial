require("dotenv").config();
const Anthropic = require("@anthropic-ai/sdk").default;
const { toolDefinitions, toolImplementations } = require("./tools");

const client = new Anthropic();

/**
 * Runs an agentic loop: sends a user message to Claude,
 * and keeps looping as long as the model wants to call tools.
 *
 * @param {string} userMessage - The user's input
 * @param {object} options - Configuration options
 * @returns {string} The agent's final text response
 */
async function runAgent(userMessage, options = {}) {
  const {
    model = "claude-sonnet-4-5-20250929",
    maxIterations = 10,
    systemPrompt = "You are a helpful assistant with access to tools. Use them when needed to answer questions accurately. Think step by step.",
    verbose = true
  } = options;

  // ─── The conversation history ──────────────────────
  // This array grows as the loop runs. It accumulates:
  //   1. The original user message
  //   2. Assistant responses (including tool_use blocks)
  //   3. Tool results (fed back as user messages)
  const messages = [
    { role: "user", content: userMessage }
  ];

  // ─── The Loop ──────────────────────────────────────
  for (let iteration = 0; iteration < maxIterations; iteration++) {
    if (verbose) {
      console.log(`\n${"─".repeat(50)}`);
      console.log(`Iteration ${iteration + 1}`);
      console.log(`${"─".repeat(50)}`);
    }

    // ── STEP A: Call the model ──────────────────────
    const response = await client.messages.create({
      model,
      max_tokens: 4096,
      system: systemPrompt,
      tools: toolDefinitions,
      messages
    });

    if (verbose) {
      console.log(`Stop reason: ${response.stop_reason}`);
      console.log(`Input tokens: ${response.usage.input_tokens}`);
      console.log(`Output tokens: ${response.usage.output_tokens}`);
    }

    // ── STEP B: Check if the model is done ─────────
    // stop_reason === "end_turn" means the model has
    // no more tool calls and is returning its final answer.
    if (response.stop_reason === "end_turn") {
      const finalText = response.content
        .filter(block => block.type === "text")
        .map(block => block.text)
        .join("\n");

      if (verbose) console.log("\n✅ Agent finished.\n");
      return finalText;
    }

    // ── STEP C: Process tool calls ─────────────────
    // The model returned tool_use blocks. We need to:
    //   1. Add the assistant's response to the history
    //   2. Execute each tool
    //   3. Feed results back as a user message

    // Add the full assistant response (includes both
    // text and tool_use blocks) to the conversation
    messages.push({
      role: "assistant",
      content: response.content
    });

    // Execute each tool call
    const toolResults = [];

    for (const block of response.content) {
      if (block.type !== "tool_use") continue;

      const { id, name, input } = block;

      if (verbose) {
        console.log(`\n🔧 Tool call: ${name}`);
        console.log(`   Input: ${JSON.stringify(input)}`);
      }

      // Look up the implementation and run it
      const impl = toolImplementations[name];
      let result;

      if (impl) {
        try {
          result = await impl(input);
        } catch (err) {
          result = `Tool execution error: ${err.message}`;
        }
      } else {
        result = `Error: Unknown tool "${name}"`;
      }

      if (verbose) {
        const preview = result.length > 200
          ? result.substring(0, 200) + "..."
          : result;
        console.log(`   Result: ${preview}`);
      }

      // Collect the result in the format the API expects
      toolResults.push({
        type: "tool_result",
        tool_use_id: id,   // Must match the tool_use block's id
        content: result
      });
    }

    // ── STEP D: Feed results back ──────────────────
    // Tool results go in a "user" role message.
    // The loop then continues — the model will see
    // these results and decide what to do next.
    messages.push({
      role: "user",
      content: toolResults
    });

    // Back to Step A...
  }

  // Safety net: if we hit maxIterations, bail out
  return "⚠️ Agent reached maximum iterations without completing.";
}

module.exports = { runAgent };
