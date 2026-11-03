import parseRevertBody from "./parseRevertBody";
import type { ParsedCommit, TypeDefinition, CommitGroup } from "./types";

export default function groupByType(commits: ParsedCommit[], typeConfig: TypeDefinition[]): CommitGroup[] {
  // Find all the commits of the revert type, and remember which commit they revert
  // by mapping the reverted sha to the sha of the revert commit itself.
  const revertDict: Record<string, string> = {};
  commits.forEach(commit => {
    if (commit.type === "revert") {
      const hash = parseRevertBody(commit.body);
      if (hash && commit.sha) {
        revertDict[hash] = commit.sha;
      }
    }
  });

  // Only ignore hashes when both the reverted commit and the revert commit itself
  // are part of the commits we're generating a changelog for.
  const ignoreHashes = new Set<string>();
  const revertHashes = Object.keys(revertDict);
  if (revertHashes.length > 0) {
    commits.forEach(commit => {
      if (commit.sha && revertHashes.includes(commit.sha)) {
        ignoreHashes.add(commit.sha);
        ignoreHashes.add(revertDict[commit.sha]);
      }
    });
  }

  // First, group all the commits by their types.
  // We end up with a dictionary where the key is the type, and the values is an array of commits.
  const byType: Record<string, ParsedCommit[]> = {};
  commits.forEach(commit => {
    if (commit.sha && ignoreHashes.has(commit.sha)) {
      return;
    }

    if (!byType[commit.type]) {
      byType[commit.type] = [];
    }
    byType[commit.type].push(commit);
  });

  // Turn that dictionary into an array of objects,
  // where the key is the type, and the values is an array of commits.
  const byTypeArray: CommitGroup[] = [];
  Object.keys(byType).forEach(key => {
    byTypeArray.push({
      type: key,
      commits: byType[key],
    });
  });

  // And now we sort that array using the TYPES object.
  byTypeArray.sort((a, b) => {
    let aOrder = typeConfig.findIndex(t => t.types.includes(a.type));
    if (aOrder === -1) aOrder = 999;
    let bOrder = typeConfig.findIndex(t => t.types.includes(b.type));
    if (bOrder === -1) bOrder = 999;
    return aOrder - bOrder;
  });

  return byTypeArray;
}
