import { test } from "node:test";
import assert from "node:assert/strict";
import { createSession, directions, rotate, results } from "./cognitive.ts";

test("five challenges have unique options and correct answer keys", () => {
  let seed = 12;
  for (let i=0; i<100; i++) {
    const tasks = createSession(() => (seed = seed*16807 % 2147483647)/2147483647);
    assert.deepEqual(tasks.map(t=>t.length), [3,3,3,3,3]);
    for (const {choices,answer} of tasks.flat()) {
      assert.equal(new Set(choices).size, choices.length);
      assert.ok(choices.includes(answer));
    }
    for (const {prompt,answer} of tasks[0]) {
      const [a,b,,d] = prompt.split(/ +/).map(x=>directions.indexOf(x));
      assert.equal(answer, directions[(d+b-a+8)%8]);
    }
    for (const {prompt,answer} of tasks[1]) assert.equal(answer,[...prompt].reverse().join(""));
    tasks[2].forEach(({prompt,answer},j)=>{
      const [,b,c,d] = prompt.split(" · ").map(Number);
      assert.equal(+answer, [d+d-c,d*2,d+(d-c)+(d-2*c+b)][j]);
    });
    for (const {prompt,answer} of tasks[3]) assert.equal(answer,rotate(prompt));
    for (const {prompt,answer} of tasks[4]) {
      const [a,b]=prompt.split(" / ");
      assert.equal(answer,a===b?"same":"different");
    }
    assert.deepEqual(results(tasks,tasks.flat().map(t=>t.answer)),[3,3,3,3,3]);
    assert.deepEqual(results(tasks,tasks.flat().map(t=>t.choices.find(c=>c!==t.answer))),[0,0,0,0,0]);
  }
  assert.equal(rotate("123456789"),"741852963");
});
