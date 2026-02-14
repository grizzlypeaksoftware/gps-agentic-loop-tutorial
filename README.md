# GPS Agentic Loop Tutorial

Build your own AI agent from scratch in JavaScript. This project demonstrates the core pattern behind tools like Claude Code, Cursor, and other agentic AI systems — the **agentic loop**.

## What's In Here?

| File | What It Does |
|------|-------------|
| `agent.js` | The agentic loop engine — calls Claude, processes tool requests, feeds results back, repeats |
| `tools.js` | Tool definitions and implementations: weather, calculator, file read/write/list |
| `tools-v2.js` | Extended tools with shell command execution |
| `main.js` | Entry point with test scenarios |
| `test-road-trip.js` | Multi-step reasoning demo: gas cost calculation + weather checks |
| `test-file-analysis.js` | File analysis demo: list, read, and summarize files into a report |
| `test-refactor.js` | Self-modifying code demo: the agent adds a new tool to its own toolset |
| `guide.md` | Full walkthrough article explaining how everything works |

## Quick Start

### Prerequisites

- Node.js v18+
- An [Anthropic API key](https://console.anthropic.com)

### Setup

```bash
git clone <this-repo>
cd gps-agentic-loop-tutorial
npm install
```

Create a `.env` file with your API key:

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### Run It

```bash
# Run the main test suite
node main.js

# Try the road trip planner (multi-step reasoning)
node test-road-trip.js

# Try file analysis (chained tool calls)
node test-file-analysis.js

# Try self-refactoring (agent modifies its own code)
node test-refactor.js
```

## How It Works

The agentic loop is surprisingly simple:

```
          ┌──────────────┐
          │  User Prompt │
          └──────┬───────┘
                 ▼
          ┌──────────────┐
     ┌───▶│    Claude    │
     │    └──────┬───────┘
     │           ▼
     │    ┌──────────────┐    YES    ┌──────────────┐
     │    │ Needs a tool?├──────────▶│   Run tool   │
     │    └──────┬───────┘           └──────┬───────┘
     │           │ NO                       │
     │           ▼                          │
     │    ┌──────────────┐                  │
     │    │    Done!     │                  │
     │    └──────────────┘                  │
     │                                      │
     └──────────────────────────────────────┘
```

The model decides when to use tools, which tools to use, and when it has enough information to answer. Your code just provides the loop and the tools — Claude handles the reasoning.

## Project Structure

```
gps-agentic-loop-tutorial/
├── agent.js              # Core agentic loop
├── tools.js              # Tool definitions + implementations
├── tools-v2.js           # Extended tools (adds shell commands)
├── main.js               # Main test entry point
├── test-road-trip.js     # Road trip planning demo
├── test-file-analysis.js # File analysis demo
├── test-refactor.js      # Self-refactoring demo
├── guide.md              # Full tutorial article
├── package.json
└── .env                  # Your API key (not committed)
```

## Dependencies

- [`@anthropic-ai/sdk`](https://github.com/anthropics/anthropic-sdk-node) — Official Anthropic SDK for Node.js
- [`dotenv`](https://github.com/motdotla/dotenv) — Loads environment variables from `.env`

## Learn More

- Read [guide.md](guide.md) for the full walkthrough
- [Anthropic Tool Use Docs](https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview)
- [Anthropic Cookbook](https://github.com/anthropics/anthropic-cookbook)

## Author

Shane Larson — [Grizzly Peak Software](https://grizzlypeaksoftware.com)

## License

ISC
