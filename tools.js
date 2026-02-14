const fs = require("fs").promises;

// ──────────────────────────────────────────────
// Tool Definitions (sent to the API)
// ──────────────────────────────────────────────
// These are JSON schemas that tell Claude what
// tools are available and how to call them.

const toolDefinitions = [
  {
    name: "get_weather",
    description: "Get the current weather for a given city.",
    input_schema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "The city name, e.g. 'San Francisco'"
        }
      },
      required: ["city"]
    }
  },
  {
    name: "calculate",
    description: "Evaluate a mathematical expression and return the result.",
    input_schema: {
      type: "object",
      properties: {
        expression: {
          type: "string",
          description: "A math expression to evaluate, e.g. '2 + 2 * 10'"
        }
      },
      required: ["expression"]
    }
  },
  {
    name: "read_file",
    description: "Read the contents of a file from disk.",
    input_schema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "The file path to read"
        }
      },
      required: ["path"]
    }
  },
  {
    name: "write_file",
    description: "Write content to a file on disk. Creates the file if it doesn't exist.",
    input_schema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "The file path to write to"
        },
        content: {
          type: "string",
          description: "The content to write"
        }
      },
      required: ["path", "content"]
    }
  },
  {
    name: "list_files",
    description: "List files and directories at a given path.",
    input_schema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "The directory path to list (defaults to current directory)"
        }
      },
      required: []
    }
  }
];


// ──────────────────────────────────────────────
// Tool Implementations (actual logic)
// ──────────────────────────────────────────────
// Each key matches a tool name from above.
// Every function receives the tool's input object
// and must return a string.

const toolImplementations = {

  get_weather: async ({ city }) => {
    // In production, you'd call a real weather API here.
    // This is a stub for demonstration purposes.
    const fakeData = {
      "San Francisco": "62°F, foggy",
      "New York": "45°F, cloudy",
      "Anchorage": "12°F, snow",
      "Austin": "78°F, sunny",
      "London": "52°F, rain"
    };
    return fakeData[city] || `No weather data available for "${city}"`;
  },

  calculate: async ({ expression }) => {
    try {
      // ⚠️ WARNING: eval() is used for demo purposes ONLY.
      // In production, use a safe math parser like 'mathjs'.
      const result = eval(expression);
      return String(result);
    } catch (err) {
      return `Error evaluating expression: ${err.message}`;
    }
  },

  read_file: async ({ path }) => {
    try {
      const content = await fs.readFile(path, "utf-8");
      return content;
    } catch (err) {
      return `Error reading file: ${err.message}`;
    }
  },

  write_file: async ({ path, content }) => {
    try {
      await fs.writeFile(path, content, "utf-8");
      return `Successfully wrote ${content.length} characters to ${path}`;
    } catch (err) {
      return `Error writing file: ${err.message}`;
    }
  },

  list_files: async ({ path = "." }) => {
    try {
      const entries = await fs.readdir(path, { withFileTypes: true });
      const formatted = entries.map(e => {
        const type = e.isDirectory() ? "[dir]" : "[file]";
        return `${type} ${e.name}`;
      });
      return formatted.join("\n");
    } catch (err) {
      return `Error listing files: ${err.message}`;
    }
  }
};

module.exports = { toolDefinitions, toolImplementations };
