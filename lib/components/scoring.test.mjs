import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { quizzes } from "./catalog.ts";
import { leadingResult } from "./leader.ts";

// Load the actual page-local keys and pure scorers without mounting Next or
// adding invalid named exports to App Router pages.
function instrument(href) {
  const file = 'app/(allPages)' + href + '/start/page.tsx';
  const page = readFileSync(file, 'utf8');
  const tree = ts.createSourceFile(file, page, ts.ScriptTarget.Latest);
  const declarations = tree.statements.filter(node =>
    ts.isVariableStatement(node) || (ts.isFunctionDeclaration(node) &&
    !node.modifiers?.some(mod => mod.kind === ts.SyntaxKind.DefaultKeyword)));
  const code = declarations.map(node => node.getText(tree)).join('\n');
  const js = ts.transpile(code, {target:ts.ScriptTarget.ES2022});
  const names = ['questions','dimensionLabels','calculateScores','getResult','getDisciplineLevel','profiles'];
  const present = names.filter(name => new RegExp('(?:const|function) ' + name + '\\b').test(code));
  return {page, ...Function(js + '\nreturn {' + present.join(',') + '}')()};
}

for (const {slug, href, count} of quizzes) test(slug + ' scoring and reachable outcomes', () => {
  const {questions, dimensionLabels: labels, calculateScores: score, getResult, getDisciplineLevel: level, profiles, page} = instrument(href);
  assert.equal(questions.length, count);
  if (getResult) {
    const keys = Object.keys(profiles);
    const run = pattern => getResult(questions.map(({answers},i) =>
      answers.find(a => a.profile === keys[pattern[i % pattern.length]]))).title;
    keys.forEach((key,i) => assert.equal(run([i]), profiles[key].title));
    assert.equal(run([0,1]), 'A blended profile');
    assert.equal(run([0,1,2,3]), 'A balanced profile');
    return;
  }
  const keys = Object.keys(score([]));
  const choice = !!questions[0].answers;
  const ratings = points => questions.map(q => q.reverse ? 6 - points(q.dimension) : points(q.dimension));
  if (choice) {
    for (const q of questions) assert.deepEqual(q.answers.map(a => a.dimension).sort(), [...keys].sort());
  } else {
    assert.match(page, /score \/ 50/);
    for (const k of keys) assert.equal(questions.filter(q => q.dimension === k).length,10);
    for (const points of [1,3,5]) assert.ok(Object.values(score(ratings(() => points))).every(n => n === 10*points));
    questions.forEach((q,i) => {
      const reverse = slug === "deep-personality" ? i % 2 === 1 :
        slug === "how-disciplined-are-you" && i % 10 >= 5;
      assert.equal(q.reverse, reverse, slug + " item " + (i+1));
      const row = Array(count).fill(3);
      row[i] = 5;
      assert.equal(score(row)[q.dimension], reverse ? 28 : 32);
    });
  }
  if (level) {
    const titles = ['The Free Spirit','The Motivated Sprinter','The Strategic Performer','The Natural Achiever'];
    for (let total=40; total<=200; total++) {
      const answers = questions.map((q,i) => {
        const points = 1 + Math.max(0, Math.min(4, total-40-i*4));
        return q.reverse ? 6-points : points;
      });
      const sum = Object.values(score(answers)).reduce((a,b)=>a+b);
      assert.equal(sum,total);
      assert.equal(level(sum).title,titles[[100,135,170].filter(t=>total>=t).length]);
    }
    return;
  }
  assert.match(page,/leadingResult\(finalScores, dimensionLabels\)/);
  assert.equal(new Set(Object.values(labels)).size,keys.length);
  for (const key of keys) {
    const result = leadingResult(score(choice ? Array(count).fill(key) : ratings(k=>k===key?5:1)), labels);
    assert.equal(result.dimension,key);
    assert.equal(result.score,choice ? count : 50);
    assert.equal(result.label,labels[key]);
  }
  const tie = leadingResult(score(choice ? questions.map((_,i)=>keys[i%keys.length]) : ratings(()=>3)),labels);
  assert.deepEqual(tie.leaders.sort(), [...keys].sort());
  assert.equal(tie.dimension,null);
  assert.equal(tie.label,'A shared lead');
});
