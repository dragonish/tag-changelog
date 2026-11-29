import { resolve as resolvePath } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Joins a workspace directory and a user supplied config path into a file URL.
 *
 * Node's ESM loader only accepts file:, data: and node: URLs, so a plain Windows path like
 * D:\a\repo\repo\.github\config.cjs is read as the unknown protocol "d:". Going through
 * pathToFileURL keeps this working on both Windows and POSIX.
 */
export default function resolveConfigUrl(workspace: string, path: string): string {
  return pathToFileURL(resolvePath(workspace, path)).href;
}
