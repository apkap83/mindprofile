// The order matches the puzzle engine. Slugs and one-based numbers are public links.
export const categories = [
  { slug: "riddles", title: "What am I? Riddles with answers",
    intro: "Solve 40 short riddles. Look for an everyday object hiding behind a surprising description, then reveal a second clue if you get stuck." },
  { slug: "number-sequences", title: "Number sequence puzzles",
    intro: "Find the next number in 100 sequences. Start with the gaps between neighbours. If the gaps alternate, compare every other step." },
  { slug: "symbol-equations", title: "Symbol equation puzzles",
    intro: "Crack 100 picture equations. Give each shape a value, carry it into the next line and watch for a change of sign in the final row." },
  { slug: "clock-puzzles", title: "Clock and elapsed time puzzles",
    intro: "Move a 24-hour clock forwards or backwards in 100 time puzzles. Try splitting a journey at the hour or at midnight." },
  { slug: "dominoes", title: "Domino sequence puzzles",
    intro: "Predict the next domino in 100 chains. Read the left and right halves as separate sequences, with zero just after six." },
  { slug: "mirror-grids", title: "Mirror image puzzles",
    intro: "Reflect 100 grids across horizontal, vertical and diagonal lines. Start with a corner and check which squares stay still." },
  { slug: "direction-puzzles", title: "Direction and distance puzzles",
    intro: "Trace 100 walks and find the shortest way home along a grid. Pair off opposite arrows before counting the steps left." },
  { slug: "balance-scales", title: "Balance scale puzzles",
    intro: "Calculate the weight of one box in 100 balance puzzles. Take away the loose weights before dividing the rest between the boxes." },
  { slug: "odd-one-out", title: "Odd one out number puzzles",
    intro: "Spot the exception in 100 groups of numbers. Three choices divide evenly by the number shown. Which one leaves a remainder?" },
  { slug: "missing-operators", title: "Missing operation puzzles",
    intro: "Restore the missing sign in 100 equations. Work backwards from the total to find the value you need inside the brackets." },
  { slug: "number-pyramids", title: "Number pyramid puzzles",
    intro: "Fill the gap in 100 number pyramids. Add two neighbours to climb up a row or use subtraction to work your way down." },
  { slug: "daily", title: "Daily brain teaser",
    intro: "Play one free puzzle every day. Try it without a hint, check the solution and send the same puzzle to a friend. A new challenge arrives at midnight UTC." },
];

export const categoryPath = (slug: string) => "/puzzles/" + slug;
