# Roadmap

| Document control | Value |
| --- | --- |
| Internal document revision | rev.2 |
| External document version | 1.0.0 (first explicitly numbered edition) |
| Last edited | 2026-12-28T19:42:04+00:00 |

- Foundation: establish the public monorepo, independent packages, local test command, protected main and CI.
- Next: define a common tool contract; validate demand and ownership for formatters, converters, encoders, date/time tools and text utilities; add bounded inputs and more edge-case tests.
- Later: design a local-first browser interface using approved GoreeCloud UI and web standards; consider native clients only when justified.
- Release gate: verified platform, privacy, accessibility, security, performance, provenance, CI and applicable MIPS acceptance. No Stable release is claimed.

## First bounded slice

The local tool contract v1 and URL component codec are development source. Next qualify integration without duplicating UCLI CLI or server ownership; review safe output handling, isolation, platform and denial tests.

Static discovery metadata precedes consumer compatibility checks and runtime admission.
