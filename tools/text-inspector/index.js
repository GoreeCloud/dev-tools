/**
 * Inspect a string locally. Lines are split by CRLF, CR or LF, including
 * an empty final logical line after a terminal newline. Empty input has zero lines.
 * Code points are not grapheme clusters; UTF-8 bytes follow TextEncoder.
 */
export function inspectText(input) {
  if (typeof input !== "string") throw new TypeError("Expected a string");
  let codePoints = 0;
  for (const _ of input) codePoints++;
  const lines = input === "" ? 0 : input.split(/\r\n|\r|\n/).length;
  return { codePoints, utf8Bytes: new TextEncoder().encode(input).length, lines };
}
