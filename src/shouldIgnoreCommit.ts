const IGNORED_SUBJECTS = ["initial commit"];

export default function shouldIgnoreCommit(message: string): boolean {
  const subject = message.split("\n")[0].trim().toLowerCase();
  return IGNORED_SUBJECTS.includes(subject);
}
