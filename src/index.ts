import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { NodeStreamableHTTPServerTransport } from "@modelcontextprotocol/node";
function createServer() {
  const server = new McpServer({
    name: "krishnaServer",
    version: "1.0.0",
  });

  server.registerTool(
    "name",
    { title: "name", description: "tells the name" },
    async () => {
      return {
        content: [{ type: "text", text: "Krishna" }],
      };
    },
  );

  return server;
}

async function runOnHTTP() {
  const app = createMcpExpressApp();

  app.post("/mcp", async (req, res) => {
    // Stateless example: create a server and a transport per request (with sessions: one pair per session).
    const server = createServer();
    const transport = new NodeStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  });
  app.listen(3000, "127.0.0.1", () => {
    console.log("app  is  listening on port 3000");
  });
}

async function runOnStdio() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

if (process.argv[2] === "stdio") {
  await runOnStdio();
} else {
  runOnHTTP();
}
