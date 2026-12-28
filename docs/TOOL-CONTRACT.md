# Local tool contract v1

| Document control | Value |
| --- | --- |
| Internal document revision | rev.2 |
| External document version | 1.0.0 |
| Last edited | 2026-12-28T19:42:04+00:00 |

Development source only. Import `listTools` and `runTool` from the repository-root `tool-runner.js`. The closed-set, synchronous adapter returns version 1, an `ok` boolean and either a tool-specific `result` or an `error.code`. Unknown IDs, invalid types, malformed Unicode, limits, pre-start cancellation and invalid URL encodings receive stable non-echoing error codes. JSON validity false is a successful syntax inspection, not a dispatcher failure.

| ID | Result |
| --- | --- |
| json.validate | valid boolean; syntax only |
| text.inspect | codePoints, utf8Bytes, lines |
| url.component.encode | text; RFC 3986 percent-encoded component |
| url.component.decode | text; one strict percent-decoding pass |

Input is a well-formed Unicode string, up to 64 KiB UTF-8; result JSON is limited to 256 KiB. Length is checked before encoding to bound allocation. Limits apply to this adapter, not the older direct module APIs. Cancellation is checked before work only. There is no process isolation, worker timeout or mid-operation abort. Use only trusted local in-process callers; a transport must independently validate serialized envelopes, authorization, deadlines, rate limits, resource budgets and output handling. Outputs can contain original sensitive data and control characters; no automatic logging, rendering as HTML, navigation or shell execution. URL components are not whole URLs or HTML form data; '+' remains literal when decoding. No network, filesystem, telemetry or external runtime dependencies. No transport, UCLI or Mesh integration is claimed; route to the owning engine only after compatibility, privacy and denial tests.

## Static discovery envelope

`describeTools()` returns schema version 1, owner, contract version, actual input/result limits, pre-start-only cancellation, trusted-local-in-process execution scope, explicit false remote/production flags and ordered tool IDs/input/result kinds. It is deterministic, detached and does not execute any operation. Consumers must independently validate and pin reviewed metadata. This is not installed/runtime readiness, source provenance or permission to run.
