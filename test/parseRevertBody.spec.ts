import assert from "assert";
import parseRevertBody from "../src/parseRevertBody";

describe("parseRevertBody", () => {
  it("should parse a revert body with a commit hash", async () => {
    const result = await parseRevertBody("This reverts commit 7ec9e81e765a457f012bf0747f7a5a60831899e2.");

    assert.strictEqual(result, "7ec9e81e765a457f012bf0747f7a5a60831899e2");
  });

  it("should return null when the body has no commit hash", async () => {
    const result = await parseRevertBody("This reverts commit abc.");

    assert.strictEqual(result, null);
  });

  it("should return null when there is no body at all", async () => {
    const result = await parseRevertBody();

    assert.strictEqual(result, null);
  });
});
