// Public-domain IPIP facet keys, interleaved by scoring direction.
// https://ipip.ori.org/newNEOKey.htm
export const keys = {
  "assertiveness": [
    { question: "Take charge.", reverse: false },
    { question: "Wait for others to lead the way.", reverse: true },
    { question: "Try to lead others.", reverse: false },
    { question: "Keep in the background.", reverse: true },
    { question: "Can talk others into doing things.", reverse: false },
    { question: "Have little to say.", reverse: true },
    { question: "Seek to influence others.", reverse: false },
    { question: "Don't like to draw attention to myself.", reverse: true },
    { question: "Take control of things.", reverse: false },
    { question: "Hold back my opinions.", reverse: true },
  ],
  "self-efficacy": [
    { question: "Complete tasks successfully.", reverse: false },
    { question: "Misjudge situations.", reverse: true },
    { question: "Excel in what I do.", reverse: false },
    { question: "Don't understand things.", reverse: true },
    { question: "Handle tasks smoothly.", reverse: false },
    { question: "Have little to contribute.", reverse: true },
    { question: "Am sure of my ground.", reverse: false },
    { question: "Don't see the consequences of things.", reverse: true },
    { question: "Come up with good solutions.", reverse: false },
    { question: "Know how to get things done.", reverse: false },
  ],
  "adventurousness": [
    { question: "Prefer variety to routine.", reverse: false },
    { question: "Prefer to stick with things that I know.", reverse: true },
    { question: "Like to visit new places.", reverse: false },
    { question: "Dislike changes.", reverse: true },
    { question: "Am interested in many things.", reverse: false },
    { question: "Don't like the idea of change.", reverse: true },
    { question: "Like to begin new things.", reverse: false },
    { question: "Am a creature of habit.", reverse: true },
    { question: "Dislike new foods.", reverse: true },
    { question: "Am attached to conventional ways.", reverse: true },
  ],
  altruism: [
    { question: "Make people feel welcome.", reverse: false },
    { question: "Look down on others.", reverse: true },
    { question: "Anticipate the needs of others.", reverse: false },
    { question: "Am indifferent to the feelings of others.", reverse: true },
    { question: "Love to help others.", reverse: false },
    { question: "Make people feel uncomfortable.", reverse: true },
    { question: "Am concerned about others.", reverse: false },
    { question: "Turn my back on others.", reverse: true },
    { question: "Have a good word for everyone.", reverse: false },
    { question: "Take no time for others.", reverse: true },
  ],
  orderliness: [
    { question: "Like order.", reverse: false },
    { question: "Often forget to put things back in their proper place.", reverse: true },
    { question: "Like to tidy up.", reverse: false },
    { question: "Leave a mess in my room.", reverse: true },
    { question: "Want everything to be \"just right.\"", reverse: false },
    { question: "Leave my belongings around.", reverse: true },
    { question: "Love order and regularity.", reverse: false },
    { question: "Am not bothered by messy people.", reverse: true },
    { question: "Do things according to a plan.", reverse: false },
    { question: "Am not bothered by disorder.", reverse: true },
  ],
} as const;

export function profile(slug: keyof typeof keys, answers: Record<number, number>) {
  const rows = keys[slug].map(({question, reverse}, index) => {
    const rating = answers[index];
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw Error("Incomplete ratings");
    return { question, reverse, rating, points: reverse ? 6 - rating : rating };
  });
  const total = rows.reduce((sum, row) => sum + row.points, 0);
  const above = rows.filter(row => row.points > 3).length;
  const below = rows.filter(row => row.points < 3).length;
  return { rows, total, above, below, neutral: rows.length - above - below };
}
