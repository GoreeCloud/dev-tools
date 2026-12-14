import test from "node:test";
import assert from "node:assert/strict";
import { validateJson } from "./index.js";

test("accepts valid JSON values without returning contents", () => {
  for (const value of ['{"n":9007199254740993}', 'null', '[1,true,"x"]', '"hello"']) {
    assert.deepEqual(validateJson(value), { valid: true });
  }
});
test("rejects malformed input without echoing data", () => {
  for (const value of ['', '{"x":}', '[1,]', 'NaN', '{} trailing']) {
    assert.deepEqual(validateJson(value), { valid: false });
  }
});
test("rejects non-string input", () => {
  assert.throws(() => validateJson(null), TypeError);
});
