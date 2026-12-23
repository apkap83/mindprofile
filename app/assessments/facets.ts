export const facets = [
  {
    slug: "assertiveness", name: "Assertiveness", code: "E3", guide: "big-five-extraversion", domain: "Extraversion",
    art: "relationships-and-social-energy",
    intro: "When a group needs direction, do you step in, voice an opinion or leave room for someone else to lead?",
    scene: "The train is cancelled. Six friends stand under the departures board. You know a bus route, but the person who organised the trip is on the phone. Saying “There’s a bus at four” and getting everyone to the bus stop are two different moves.",
    scope: "These items emphasise influence and visibility in groups. They say little about how well you set personal boundaries or how others experience your leadership.",
    higher: "Your responses lean towards taking a visible role. In a group without a plan, your first suggestion may quickly become everyone’s default. Notice whether the group had time to offer alternatives.",
    lower: "Your responses lean towards leaving the first move to others. You might still influence a decision by spotting a constraint once there’s a proposal on the table. Think about when your opinion becomes easiest to share.",
    pair: [1, 10], lens: "Taking charge and voicing disagreement",
    contrast: "Organising a group and saying what you think can feel different. Recall a plan you helped carry out. Did you also say which parts you would change?",
    practice: "At your next group decision, write down your preference privately. Afterwards compare it with what you said aloud and what the group chose. Which gap mattered most?",
  },
  {
    slug: "self-efficacy", name: "Self-efficacy", code: "C1", guide: "big-five-conscientiousness", domain: "Conscientiousness",
    art: "mindset-and-growth",
    intro: "How capable do you feel when a task calls for judgement, a solution and a finished piece of work?",
    scene: "You’ve fixed the same problem three times for a colleague. Today you have to explain the fix to a room of strangers. The technical work is familiar, but the audience changes how certain you feel about doing it well.",
    scope: "This facet asks how effectively you see yourself handling tasks. It measures a self-perception. It cannot certify competence or estimate your chances of succeeding at a particular job.",
    higher: "You tend to describe yourself as capable of finding a way through a task. Consider which conditions made earlier successes possible, especially the time, tools and people you had available.",
    lower: "You express reservations about how smoothly you handle tasks. If a recent setback came to mind, compare it with a familiar task before generalising. A low expectation can coexist with a well-executed result.",
    pair: [1, 7], lens: "Finishing a task and feeling sure",
    contrast: "You can deliver something useful while feeling uncertain, or feel certain before a task is complete. Think back to a recent deadline. When did your confidence change?",
    practice: "Before a small task, predict the step that will take the longest. Afterwards record what actually slowed you down and what you solved without help. Use that comparison to plan the next attempt.",
  },
  {
    slug: "adventurousness", name: "Adventurousness", code: "O4", guide: "big-five-openness", domain: "Openness",
    art: "emotional-patterns",
    intro: "Where do you welcome variety, and when do you prefer a familiar way of doing things?",
    scene: "You book a weekend in a town you’ve never seen. On the first morning you order the same breakfast you eat at home. A new place and a familiar ritual can be part of the very same choice.",
    scope: "The items cover novelty, routines and reactions to change. They cannot establish courage or predict how much physical or financial risk you would take.",
    higher: "Your descriptions lean towards variety and trying things out. Think about what happens once the first few days of a new activity are over. Which part keeps your interest when it becomes familiar?",
    lower: "Your responses lean towards familiar routines. Repetition may give you time to notice small differences or get better at something. Consider where predictability frees up attention for other choices.",
    pair: [3, 9], lens: "New places and new food",
    contrast: "A change of scenery and a change of menu offer different kinds of novelty. Which feels more appealing when you have a say in the choice? What happens when someone else chooses?",
    practice: "Change one part of a familiar walk and keep the rest the same. Before you set out, predict how much you’ll enjoy it. At the end, note which part you would repeat.",
  },
] as const;

export type Facet = (typeof facets)[number];
export function source(slug: Facet["slug"]) {
  return "https://ipip.ori.org/newNEOKey.htm#" + slug;
}
