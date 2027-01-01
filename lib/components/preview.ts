const reflections = [
  "Listening first can help you hear what everyone else missed. If a meeting moves quickly, the group may decide before you share it.",
  "You might lead a conversation with friends and wait for an invitation among strangers. A single total hides that distinction.",
  "Breaking a silence can help a new group get going. Speaking first can also make your idea the one everyone else reacts to."
];

export function preview(total: number) {
  return reflections[total < 27 ? 0 : total > 33 ? 2 : 1];
}

// Short public examples. Full readings and exercises stay on the server.
const topics = [
  {
    label: "Relationships", traits: [0, 1],
    readings: [
      "You might wait for a quiet moment to tell a friend what you need.",
      "You might speak freely with one friend and hold back in a group.",
      "You might be the first to suggest what everyone could do together."
    ],
    prompts: [
      "When you disagree, how do you show that you heard the other person?",
      "When did you last find a compromise that worked for both of you?",
      "When you say yes to a friend, how often do you check what you want first?"
    ]
  },
  {
    label: "Work", traits: [4, 2],
    readings: [
      "A worked example may help you get started on an unfamiliar task.",
      "You might borrow a familiar approach and change one part to see what happens.",
      "You may see several promising directions before you start a project."
    ],
    prompts: [
      "What would a useful first draft look like by the end of today?",
      "Which part needs a deadline and which part needs room to change?",
      "When has a detailed plan helped you start, and when has it delayed you?"
    ]
  },
  {
    label: "Pressure", traits: [3, 0],
    readings: [
      "A sudden change of plans may stay on your mind after the details are settled.",
      "A last-minute change may feel manageable one day and unsettling the next.",
      "You may move quickly from a sudden change to the next practical step."
    ],
    prompts: [
      "What becomes clearer when you take a moment alone before responding?",
      "When does talking it through help more than a few minutes on your own?",
      "Who could help you think aloud without rushing to a decision?"
    ]
  }
] as const;

export function reportPreviews(scores: readonly number[]) {
  const band = (value: number) => value < 27 ? 0 : value > 33 ? 2 : 1;
  return topics.map(({ label, traits, readings, prompts }) => ({
    label, traits,
    reading: readings[band(scores[traits[0]])],
    prompt: prompts[band(scores[traits[1]])]
  }));
}
