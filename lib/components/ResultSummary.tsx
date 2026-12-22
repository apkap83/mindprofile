type Props<Key extends string> = {
  scores: Record<Key, number>;
  labels: Record<Key, string>;
  describe: (key: Key) => string;
};

export default function ResultSummary<Key extends string>({ scores, labels, describe }: Props<Key>) {
  const keys = Object.keys(labels) as Key[];
  const highest = Math.max(...keys.map(key => scores[key]));
  const leaders = keys.filter(key => scores[key] === highest);
  const tied = leaders.length > 1;

  return (
    <>
      <h1 className="mb-5 text-4xl font-bold md:text-6xl">
        {tied ? "A shared lead" : labels[leaders[0]]}
      </h1>
      {tied && (
        <p className="mb-6">
          {leaders.length} patterns scored {highest} each. Can you recall a different
          situation where each one fits?
        </p>
      )}
      {leaders.map(key => (
        <div key={key} className={tied ? "w-full text-left" : undefined}>
          {tied && <h2 className="mb-2 text-xl text-purple-200">{labels[key]}</h2>}
          <p className="mb-8 text-lg leading-8 text-slate-200">{describe(key)}</p>
        </div>
      ))}
    </>
  );
}
