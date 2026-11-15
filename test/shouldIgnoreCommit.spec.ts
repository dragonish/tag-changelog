import assert from "assert";
import shouldIgnoreCommit from "../src/shouldIgnoreCommit";

describe("shouldIgnoreCommit", () => {
  it("should ignore an initial commit", () => {
    assert.strictEqual(shouldIgnoreCommit("Initial commit"), true);
  });

  it("should ignore an initial commit regardless of casing", () => {
    assert.strictEqual(shouldIgnoreCommit("initial commit"), true);
    assert.strictEqual(shouldIgnoreCommit("INITIAL COMMIT"), true);
    assert.strictEqual(shouldIgnoreCommit("Initial Commit"), true);
  });

  it("should ignore an initial commit with surrounding whitespace", () => {
    assert.strictEqual(shouldIgnoreCommit("  Initial commit  "), true);
    assert.strictEqual(shouldIgnoreCommit("Initial commit\r"), true);
  });

  it("should only look at the first line", () => {
    assert.strictEqual(shouldIgnoreCommit("Initial commit\n\nSome body text"), true);
  });

  it("should not ignore an initial commit with a conventional commit prefix", () => {
    assert.strictEqual(shouldIgnoreCommit("feat: Initial commit"), false);
    assert.strictEqual(shouldIgnoreCommit("fix: initial commit"), false);
  });

  it("should not ignore subjects that only contain the text", () => {
    assert.strictEqual(shouldIgnoreCommit("Initial commit (#123)"), false);
    assert.strictEqual(shouldIgnoreCommit('Revert "Initial commit"'), false);
    assert.strictEqual(shouldIgnoreCommit("Initial"), false);
  });

  it("should not ignore a regular commit", () => {
    assert.strictEqual(shouldIgnoreCommit("feat: This is a feature"), false);
  });
});
