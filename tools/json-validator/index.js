/**
 * Validate syntax only; never retain or return parsed input.
 * Duplicate keys are accepted by JSON.parse; semantic/schema validation is out of scope.
 */
export function validateJson(input) {
  if (typeof input !== "string") throw new TypeError("Expected a string");
  try {
    JSON.parse(input);
    return { valid: true };
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return { valid: false };
  }
}
