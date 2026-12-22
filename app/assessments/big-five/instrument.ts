// Public-domain IPIP sample, in published order. Factor indices are zero-based.
// https://ipip.ori.org/new_ipip-50-item-scale.htm
export const items = [
  { question: "Am the life of the party.", factor: 0, reverse: false },
  { question: "Feel little concern for others.", factor: 1, reverse: true },
  { question: "Am always prepared.", factor: 2, reverse: false },
  { question: "Get stressed out easily.", factor: 3, reverse: true },
  { question: "Have a rich vocabulary.", factor: 4, reverse: false },
  { question: "Don't talk a lot.", factor: 0, reverse: true },
  { question: "Am interested in people.", factor: 1, reverse: false },
  { question: "Leave my belongings around.", factor: 2, reverse: true },
  { question: "Am relaxed most of the time.", factor: 3, reverse: false },
  { question: "Have difficulty understanding abstract ideas.", factor: 4, reverse: true },
  { question: "Feel comfortable around people.", factor: 0, reverse: false },
  { question: "Insult people.", factor: 1, reverse: true },
  { question: "Pay attention to details.", factor: 2, reverse: false },
  { question: "Worry about things.", factor: 3, reverse: true },
  { question: "Have a vivid imagination.", factor: 4, reverse: false },
  { question: "Keep in the background.", factor: 0, reverse: true },
  { question: "Sympathize with others' feelings.", factor: 1, reverse: false },
  { question: "Make a mess of things.", factor: 2, reverse: true },
  { question: "Seldom feel blue.", factor: 3, reverse: false },
  { question: "Am not interested in abstract ideas.", factor: 4, reverse: true },
  { question: "Start conversations.", factor: 0, reverse: false },
  { question: "Am not interested in other people's problems.", factor: 1, reverse: true },
  { question: "Get chores done right away.", factor: 2, reverse: false },
  { question: "Am easily disturbed.", factor: 3, reverse: true },
  { question: "Have excellent ideas.", factor: 4, reverse: false },
  { question: "Have little to say.", factor: 0, reverse: true },
  { question: "Have a soft heart.", factor: 1, reverse: false },
  { question: "Often forget to put things back in their proper place.", factor: 2, reverse: true },
  { question: "Get upset easily.", factor: 3, reverse: true },
  { question: "Do not have a good imagination.", factor: 4, reverse: true },
  { question: "Talk to a lot of different people at parties.", factor: 0, reverse: false },
  { question: "Am not really interested in others.", factor: 1, reverse: true },
  { question: "Like order.", factor: 2, reverse: false },
  { question: "Change my mood a lot.", factor: 3, reverse: true },
  { question: "Am quick to understand things.", factor: 4, reverse: false },
  { question: "Don't like to draw attention to myself.", factor: 0, reverse: true },
  { question: "Take time out for others.", factor: 1, reverse: false },
  { question: "Shirk my duties.", factor: 2, reverse: true },
  { question: "Have frequent mood swings.", factor: 3, reverse: true },
  { question: "Use difficult words.", factor: 4, reverse: false },
  { question: "Don't mind being the center of attention.", factor: 0, reverse: false },
  { question: "Feel others' emotions.", factor: 1, reverse: false },
  { question: "Follow a schedule.", factor: 2, reverse: false },
  { question: "Get irritated easily.", factor: 3, reverse: true },
  { question: "Spend time reflecting on things.", factor: 4, reverse: false },
  { question: "Am quiet around strangers.", factor: 0, reverse: true },
  { question: "Make people feel at ease.", factor: 1, reverse: false },
  { question: "Am exacting in my work.", factor: 2, reverse: false },
  { question: "Often feel blue.", factor: 3, reverse: true },
  { question: "Am full of ideas.", factor: 4, reverse: false },
] as const;

export const factors = [
  ["Extraversion", "Starting conversations, speaking up and feeling at ease with people.", "Think of the last group you joined. Did knowing one person change how quickly you spoke?"],
  ["Agreeableness", "Taking an interest in others and responding to their feelings.", "Recall a disagreement. What did you understand about the other person even as you held your ground?"],
  ["Conscientiousness", "Keeping things in order, following through and attending to detail.", "Which task gets done reliably even when nobody checks? What makes that one easier?"],
  ["Emotional Stability", "Feeling relaxed and experiencing fewer shifts in mood or worry.", "Would you have answered differently during a quieter week? Consider what was happening around you."],
  ["Intellect/Imagination", "Enjoying ideas, abstract thinking and imaginative activity. This scale does not measure IQ.", "When did you last follow an idea just to see where it led?"],
] as const;

export function analyse(answers: Readonly<Record<number, number>>) {
  const distribution = [0, 0, 0, 0, 0];
  const responses = items.map((item, index) => {
    const rating = answers[index];
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Every statement needs a rating from 1 to 5.");
    }
    distribution[rating - 1]++;
    return { ...item, number: index + 1, rating, points: item.reverse ? 6 - rating : rating };
  });
  const traits = factors.map(([name, meaning, prompt], index) => {
    const rows = responses.filter(row => row.factor === index);
    const total = rows.reduce((sum, row) => sum + row.points, 0);
    const above = rows.filter(row => row.points > 3).length;
    const below = rows.filter(row => row.points < 3).length;
    return { name, meaning, prompt, rows, total, above, below, middle: rows.length - above - below };
  });
  return { traits, distribution, responses };
}

export function score(answers: Readonly<Record<number, number>>) {
  return analyse(answers).traits.map(trait => trait.total);
}
