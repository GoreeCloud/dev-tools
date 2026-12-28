// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import { runTool, listTools, describeTools, MAX_INPUT_BYTES, MAX_OUTPUT_BYTES } from "./tool-runner.js";

const fail = code => ({ version: 1, ok: false, error: { code } });
const ok = result => ({ version: 1, ok: true, result });

test("closed tool list and safe identifiers", () => {
  const ids = listTools();
  assert.deepEqual(ids, ["json.validate", "text.inspect", "url.component.encode", "url.component.decode"]);
  ids.length = 0;
  assert.equal(listTools().length, 4);
  for (const id of ["__proto__", "constructor", "toString", "../x", null]) {
    assert.deepEqual(runTool(id, "secret"), fail("UNKNOWN_TOOL"));
  }
});
test("existing utility semantics are preserved and inputs are not echoed by validators", () => {
  assert.deepEqual(runTool("json.validate", '{"n":9007199254740993}'), ok({ valid: true }));
  assert.deepEqual(runTool("json.validate", '{"private":}'), ok({ valid: false }));
  assert.deepEqual(runTool("text.inspect", "é😀"), ok({ codePoints: 2, utf8Bytes: 6, lines: 1 }));
});
test("reject invalid inputs and malformed Unicode without echo", () => {
  for (const value of [null, 42, {}, ["a"]]) assert.deepEqual(runTool("text.inspect", value), fail("INVALID_INPUT"));
  for (const value of ["\ud800", "\udc00", "x\ud800y"]) assert.deepEqual(runTool("text.inspect", value), fail("INVALID_UNICODE"));
});
test("exact UTF-8 input boundary and oversized rejection", () => {
  assert.equal(runTool("text.inspect", "a".repeat(MAX_INPUT_BYTES)).ok, true);
  assert.equal(runTool("text.inspect", "é".repeat(MAX_INPUT_BYTES / 2)).ok, true);
  assert.deepEqual(runTool("text.inspect", "a".repeat(MAX_INPUT_BYTES + 1)), fail("INPUT_LIMIT"));
  assert.deepEqual(runTool("text.inspect", "é".repeat(MAX_INPUT_BYTES / 2 + 1)), fail("INPUT_LIMIT"));
});
test("pre-start cancellation does not return results", () => {
  const controller = new AbortController();
  controller.abort("private");
  assert.deepEqual(runTool("url.component.encode", "private", { signal: controller.signal }), fail("CANCELLED"));
});
test("RFC 3986 component encoding and Unicode round-trip", () => {
  const input = "a b+/!?&=é😀'()*~";
  const encoded = "a%20b%2B%2F%21%3F%26%3D%C3%A9%F0%9F%98%80%27%28%29%2A~";
  assert.deepEqual(runTool("url.component.encode", input), ok({ text: encoded }));
  assert.deepEqual(runTool("url.component.decode", encoded), ok({ text: input }));
  assert.deepEqual(runTool("url.component.decode", "a+b%2520"), ok({ text: "a+b%20" }));
});
test("malformed percent and UTF-8 sequences fail without echo", () => {
  for (const value of ["%", "%G0", "%C0%AF", "%ED%A0%80", "%F0%9F", "%FF"]) {
    assert.deepEqual(runTool("url.component.decode", value), fail("INVALID_ENCODING"));
  }
});
test("bounded output on expanded Unicode encoding", () => {
  assert.equal(MAX_OUTPUT_BYTES, 262144);
  const value = "😀".repeat(MAX_INPUT_BYTES / 4);
  assert.deepEqual(runTool("url.component.encode", value), {version:1,ok:true,result:{text:"%F0%9F%98%80".repeat(MAX_INPUT_BYTES/4)}});
});
test("empty string and literal delimiters", () => {
  assert.deepEqual(runTool("url.component.encode", ""), ok({ text: "" }));
  assert.deepEqual(runTool("url.component.decode", "%00%0A%2F"), ok({ text: "\0\n/" }));
});

test("rejects JSON-escaped output that exceeds the result ceiling", () => {
  assert.deepEqual(runTool("url.component.decode", "\0".repeat(MAX_INPUT_BYTES)), fail("OUTPUT_LIMIT"));
});

test("static discovery is deterministic, detached and never grants execution", () => {
  const first = describeTools();
  assert.deepEqual(first.tools.map(tool => tool.id), listTools());
  assert.equal(first.schema_version, 1);
  assert.equal(first.contract_version, 1);
  assert.equal(first.input_utf8_bytes_max, MAX_INPUT_BYTES);
  assert.equal(first.result_json_utf8_bytes_max, MAX_OUTPUT_BYTES);
  assert.equal(first.remote_execution_allowed, false);
  assert.equal(first.production_authorized, false);
  first.tools[0].id = "changed";
  first.remote_execution_allowed = true;
  assert.equal(describeTools().tools[0].id, "json.validate");
  assert.equal(describeTools().remote_execution_allowed, false);
});
