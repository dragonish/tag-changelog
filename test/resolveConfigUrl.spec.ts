import assert from "assert";
import resolveConfigUrl from "../src/resolveConfigUrl";

describe("resolveConfigUrl", () => {
  it("should create a file URL from a workspace and a relative config path", () => {
    const windows = process.platform === "win32";
    const workspace = windows ? "D:\\a\\TrayVol\\TrayVol" : "/home/runner/work/TrayVol/TrayVol";
    const expected = windows
      ? "file:///D:/a/TrayVol/TrayVol/.github/scripts/tag-changelog-config.cjs"
      : "file:///home/runner/work/TrayVol/TrayVol/.github/scripts/tag-changelog-config.cjs";

    assert.strictEqual(resolveConfigUrl(workspace, ".github/scripts/tag-changelog-config.cjs"), expected);
  });

  it("should keep an absolute config path", () => {
    const windows = process.platform === "win32";
    const workspace = windows ? "D:\\other" : "/other";
    const config = windows ? "D:\\repo\\.github\\config.cjs" : "/repo/.github/config.cjs";
    const expected = windows ? "file:///D:/repo/.github/config.cjs" : "file:///repo/.github/config.cjs";

    assert.strictEqual(resolveConfigUrl(workspace, config), expected);
  });

  it("should always produce a file URL", () => {
    assert.ok(resolveConfigUrl(process.cwd(), "config.cjs").startsWith("file:///"));
  });
});
