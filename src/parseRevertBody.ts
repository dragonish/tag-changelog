export default function parseRevertBody(body?: string): string | null {
  const match = body?.match(/[a-f0-9]{40}/i);
  if (match) {
    return match[0];
  }
  return null;
}
