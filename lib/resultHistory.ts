export type Snapshot = { date: number; scores?: number[]; label?: string };
export type Entry = Snapshot & { slug: string; history?: Snapshot[]; saveId?: string };

function snapshot(value: unknown, count: number): Snapshot | undefined {
  if (!value || typeof value !== "object") return;
  const { date, label, scores } = value as Snapshot;
  if (!Number.isSafeInteger(date) || !Number.isFinite(new Date(date).getTime())) return;
  if (!count) return typeof label === "string" && label.length > 0 && label.length <= 150 ? { date, label } : undefined;
  if (Array.isArray(scores) && scores.length === count &&
    scores.every(n => Number.isInteger(n) && n >= 10 && n <= 50)) return { date, scores };
}

// Accept legacy latest-only saves. Never trust a browser record to contain only summary fields.
export function readEntry(raw: string | null, slug: string, count: number): Entry | undefined {
  if (!raw) return;
  try {
    const row = JSON.parse(raw);
    const latest = snapshot(row, count);
    if (!latest || row.slug !== slug) return;
    const entry: Entry = { ...latest, slug };
    if (typeof row.saveId === "string") entry.saveId = row.saveId;
    if (Array.isArray(row.history)) {
      entry.history = row.history.slice(0, 5).map((value: unknown) => snapshot(value, count))
        .filter((value: Snapshot | undefined) => value !== undefined);
    }
    return entry;
  } catch { return; }
}

export function nextEntry(previous: Entry | undefined, latest: Entry): Entry {
  const count = latest.scores?.length ?? 0;
  const current = snapshot(latest, count);
  if (!current) throw Error("Invalid summary");
  const entry = { ...current, slug: latest.slug, saveId: latest.saveId };
  if (!previous || previous.slug !== latest.slug) return entry;
  if (latest.saveId && latest.saveId === previous.saveId) return previous;
  const prior = snapshot(previous, count);
  if (!prior || !previous.history) return entry;
  return { ...entry, history: [prior, ...previous.history].slice(0, 5) };
}
