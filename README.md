# mcp

A minimal Model Context Protocol (MCP) server example built with Bun, supporting both Streamable HTTP and stdio transports.

## Setup

Install dependencies:

```bash
bun install
```

## Usage

### HTTP (default)

```bash
bun run start
```

Starts the server at `http://127.0.0.1:3000/mcp`.

### stdio

```bash
bun run start:stdio
```

Or explicitly:

```bash
bun run src/index.ts stdio
```

## Tools

- `name` — returns the text `"Krishna"`.

## Scripts

| Command | Description |
| --- | --- |
| `bun run start` | Start the HTTP server on `127.0.0.1:3000` |
| `bun run start:stdio` | Start the server over stdio |
| `bun run typecheck` | Check TypeScript types |

## HTTP example

```bash
curl -s -X POST http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'
```

Call the tool:

```bash
curl -s -X POST http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"name","arguments":{}}}'
```

## stdio example

Send newline-delimited JSON-RPC messages over stdin:

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"test","version":"1.0"}}}' \
  '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"name","arguments":{}}}' \
  | bun run src/index.ts stdio
```

## MCP client configuration

HTTP client config:

```json
{
  "mcpServers": {
    "krishnaServer": {
      "url": "http://127.0.0.1:3000/mcp"
    }
  }
}
```

stdio client config:

```json
{
  "mcpServers": {
    "krishnaServer": {
      "command": "bun",
      "args": ["run", "/absolute/path/to/src/index.ts", "stdio"]
    }
  }
}
```
