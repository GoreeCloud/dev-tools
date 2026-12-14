import test from "node:test";
import assert from "node:assert/strict";
import { inspectText } from "./index.js";

test("empty input", () => {
  assert.deepEqual(inspectText(""), { codePoints: 0, utf8Bytes: 0, lines: 0 });
});
test("Unicode and UTF-8 counts are distinct", () => {
  assert.deepEqual(inspectText("é😀"), { codePoints: 2, utf8Bytes: 6, lines: 1 });
});
test("CRLF, CR, LF and trailing empty line", () => {
  assert.deepEqual(inspectText("a\r\nb\rc\n"), { codePoints: 7, utf8Bytes: 7, lines: 4 });
});
test("rejects non-string input", () => {
  assert.throws(() => inspectText(42), TypeError);
});
