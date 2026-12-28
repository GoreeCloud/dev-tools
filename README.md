# GoreeCloud Dev Tools

| Document control | Value |
| --- | --- |
| Internal document revision | rev.2 |
| External document version | 1.0.0 (first explicitly numbered edition) |
| Last edited | 2026-12-28T19:42:04+00:00 |

**Build, inspect, and transform with confidence.**

An open-source monorepo for privacy-first developer utilities, with independently testable tools and shared contracts. This is a development foundation, not a released application.

## Available source modules

- `tools/json-validator`: validates JSON syntax without returning parsed values or altering numeric precision in the original text.
- `tools/text-inspector`: reports Unicode code-point, UTF-8 byte and logical line counts; input remains local.

Both are dependency-free ECMAScript modules usable from a compatible JavaScript runtime. No network access, persistence, telemetry, account, or deployment is implemented.

## Development

Node.js 22+ is the planned supported development baseline. Run `npm test` from the repository root. The repository contains no third-party runtime dependencies.

The monorepo owns developer-facing utility modules; UCLI Tools retains command-line tooling ownership and Server Tools retains server operations ownership. Do not duplicate their implementations. Any user-facing web application, CLI integration, platform support, release and MIPS integration require separate qualification.

See [roadmap](docs/ROADMAP.md), [implemented features](docs/IMPLEMENTED%20FEATURES.md), [planned features](docs/PLANNED%20FEATURES.md), [integrations](docs/INTEGRATIONS.md), [competitive objectives](docs/COMPETITIVE-OBJECTIVES.md) and [changelogs](docs/CHANGELOGS.md).

License: MIT.

## Bounded local tool adapter

Use the source-only [tool contract v1](docs/TOOL-CONTRACT.md) to discover and run the two existing tools and RFC 3986 URL component encoding/decoding with bounded UTF-8 inputs and stable error codes. Existing direct APIs are unchanged. No network transport or deployment.

Static discovery: export `describeTools()` from the local adapter to inspect a detached, versioned metadata envelope. No transport or execution permission is granted.
