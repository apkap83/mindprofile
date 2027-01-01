export type Trial = {
  prompt: string;
  answer: string;
  choices: string[];
  rule?: string;
};

export const rounds = 3;
export const directions = ["↑","↗","→","↘","↓","↙","←","↖"];

export function rotate(grid: string) {
  return [6,3,0,7,4,1,8,5,2].map(i => grid[i]).join("");
}

export function createSession(random = Math.random): Trial[][] {
  const pick = (n: number) => Math.floor(random() * n);
  function shuffle<T>(values: T[]) {
    const copy = [...values];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = pick(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function trial(prompt: string, answer: string, others: string[]) {
    return { prompt, answer, choices: shuffle([answer, ...others]) };
  }
  const numbers = [0,1,2,3,4,5,6,7,8,9];
  const patterns = [2, -1, 3].map(step => {
    const start = pick(8);
    const arrow = (i: number) => directions[(start + step * i + 8) % 8];
    return trial([0,1,2,3].map(arrow).join("  ") + "  ?", arrow(4), [1,2,3].map(arrow));
  });
  const memory = [4,5,6].map(length => {
    const digits = shuffle(numbers).slice(0, length);
    const reversed = [...digits].reverse();
    const swap = (i: number) => {
      const copy = [...reversed];
      [copy[i],copy[i+1]] = [copy[i+1],copy[i]];
      return copy.join("");
    };
    return trial(digits.join(""), reversed.join(""), [swap(0),swap(1),swap(length-2)]);
  });
  const series = [0,1,2].map(level => {
    const first = pick(6) + 2;
    const step = pick(5) + 3;
    const terms = [0,1,2,3,4].map(i => level === 0 ? first + step*i :
      level === 1 ? first * 2**i : first + i*step + i*(i-1)/2);
    const answer = terms[4];
    const rule = level === 1 ? "× 2" :
      terms.slice(1).map((value,i) => "+" + (value - terms[i])).join("  ");
    return {
      ...trial(terms.slice(0,4).join(" · ") + " · ?", String(answer),
        [answer-1, answer+2, answer-step].map(String)),
      rule,
    };
  });
  const spatial = shuffle(["110100100","101011001","011110001"]).map(base => {
    let grid = base;
    for (let i = pick(4); i > 0; i--) grid = rotate(grid);
    const right = rotate(grid);
    return trial(grid, right, [grid, rotate(right), rotate(rotate(right))]);
  });
  const match = shuffle([true,false,!!pick(2)]);
  const comparison = [5,7,9].map((length,i) => {
    const digits = shuffle(numbers).slice(0,length);
    const other = [...digits];
    const j = pick(length-1);
    if (!match[i]) [other[j],other[j+1]] = [other[j+1],other[j]];
    return trial(digits.join("") + " / " + other.join(""), match[i] ? "same" : "different",
      [match[i] ? "different" : "same"]);
  });
  return [patterns,memory,series,spatial,comparison];
}

export function results(tasks: Trial[][], answers: string[]) {
  return tasks.map((group,i) => group.filter((task,j) => task.answer === answers[i*rounds+j]).length);
}
