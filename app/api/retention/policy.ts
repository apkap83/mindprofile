export const retentionDays = 90;

export function cutoff(now: Date) {
  return new Date(now.getTime() - retentionDays * 86400000);
}

type Store = {
  count: (query: { where: { createdAt: { lt: Date } } }) => Promise<number>;
  deleteMany: (query: { where: { createdAt: { lt: Date } } }) => Promise<{ count: number }>;
};

export async function expire(store: Store, now: Date, enabled: boolean) {
  const query = { where: { createdAt: { lt: cutoff(now) } } };
  if (!enabled) return { dryRun: true, eligible: await store.count(query), deleted: 0 };
  const { count } = await store.deleteMany(query);
  return { dryRun: false, deleted: count };
}
