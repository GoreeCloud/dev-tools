// SPDX-License-Identifier: MIT
import { validateJson } from "./tools/json-validator/index.js";
import { inspectText } from "./tools/text-inspector/index.js";

export const TOOL_CONTRACT_VERSION = 1;
export const MAX_INPUT_BYTES = 64 * 1024;
export const MAX_OUTPUT_BYTES = 256 * 1024;
const encoder = new TextEncoder();

// These are RFC 3986 component transforms, not whole-URL or form encoders.
function encodeComponent(input) {
  return { text: encodeURIComponent(input).replace(/[!'()*]/g,
    ch => "%" + ch.charCodeAt(0).toString(16).toUpperCase()) };
}
function decodeComponent(input) {
  // decodeURIComponent rejects malformed percent sequences and invalid UTF-8.
  // Literal '+' is intentionally not translated to a space.
  return { text: decodeURIComponent(input) };
}
const tools = new Map([
  ["json.validate", validateJson],
  ["text.inspect", inspectText],
  ["url.component.encode", encodeComponent],
  ["url.component.decode", decodeComponent],
]);
export function listTools() {
  return [...tools.keys()];
}
// Public static metadata, intentionally separate from execution and admission.
export function describeTools() {
  return {
    schema_version: 1,
    owner: "GoreeCloud/dev-tools",
    contract_version: TOOL_CONTRACT_VERSION,
    input_utf8_bytes_max: MAX_INPUT_BYTES,
    result_json_utf8_bytes_max: MAX_OUTPUT_BYTES,
    cancellation: "pre-start-only",
    execution: "trusted-local-in-process",
    remote_execution_allowed: false,
    production_authorized: false,
    tools: listTools().map(id => ({
      id,
      input: "well-formed-unicode-string",
      result: id === "json.validate" ? "json-validity" :
        id === "text.inspect" ? "text-counts" : "text",
    })),
  };
}
const failure = code => ({ version: TOOL_CONTRACT_VERSION, ok: false, error: { code } });

/**
 * Local, synchronous, closed-set dispatch for trusted in-process callers.
 * Does not read files, run commands, store data or make network requests.
 * Cancellation is pre-start only; no mid-operation cancellation is implied.
 * Successful results contain tool output: callers must treat that as private.
 */
export function runTool(id, input, { signal } = {}) {
  if (typeof id !== "string" || !tools.has(id)) return failure("UNKNOWN_TOOL");
  if (signal?.aborted) return failure("CANCELLED");
  if (typeof input !== "string") return failure("INVALID_INPUT");
  // Each UTF-16 code unit contributes at least one byte. Check length first
  // to bound the subsequent encoder allocation. Reject lone surrogates.
  if (input.length > MAX_INPUT_BYTES) return failure("INPUT_LIMIT");
  if (!input.isWellFormed()) return failure("INVALID_UNICODE");
  if (encoder.encode(input).length > MAX_INPUT_BYTES) return failure("INPUT_LIMIT");
  try {
    const result = tools.get(id)(input);
    if (encoder.encode(JSON.stringify(result)).length > MAX_OUTPUT_BYTES) {
      return failure("OUTPUT_LIMIT");
    }
    return { version: TOOL_CONTRACT_VERSION, ok: true, result };
  } catch (error) {
    return failure(error instanceof URIError ? "INVALID_ENCODING" : "TOOL_FAILED");
  }
}
