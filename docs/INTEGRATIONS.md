# Integrations

| Document control | Value |
| --- | --- |
| Internal document revision | rev.2 |
| External document version | 1.0.0 (first explicitly numbered edition) |
| Last edited | 2026-12-28T19:42:04+00:00 |

No platform integration is implemented. Review independently:
- GC UI: pending for any user-facing interface.
- Mesh: pending for scoped interoperability; do not enable remote execution implicitly.
- Identity: not required for the current account-free local functions; reassess for authenticated services.
- Open Sync: no application state exists; reassess only if optional state is introduced.
- Wardveil: pending security qualification.
- GoreeShield: pending privacy qualification; no analytics or remote processing currently implemented.
- GoreeCloud AI and Notify: separately assess when there is a justified use case; no external processing by default.

UCLI Tools and Server Tools retain existing CLI and infrastructure ownership. Reuse through documented contracts when justified rather than duplicating implementations.

## Local contract boundary

Versioned source-only adapter: [Tool Contract](TOOL-CONTRACT.md). UCLI/Mesh routing is unqualified and requires independently authenticated authorization, transport limits, cancellation and denied-path tests; local output may be sensitive. No automatic remote execution or network access.

The static discovery envelope is a consumer compatibility surface only; no remote or production grants. See [Tool Contract](TOOL-CONTRACT.md).
