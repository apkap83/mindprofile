// Display, export and autosave must use the same tie rule.
export function leadingResult<K extends string>(scores: Record<K, number>, labels: Record<K, string>) {
  const keys = Object.keys(labels) as K[];
  const score = Math.max(...keys.map(key => scores[key]));
  const leaders = keys.filter(key => scores[key] === score);
  const dimension = leaders.length === 1 ? leaders[0] : null;
  return { leaders, dimension, score, label: dimension === null ? "A shared lead" : labels[dimension] };
}
