const situations = [
  {
    "heading": "Joining a conversation",
    "variants": [
      [
        "Listening first can help you hear what everyone else missed. If a meeting moves quickly, the group may decide before you share it.",
        "Write down one question before a meeting. Ask it before the first decision and notice whether it changes the discussion."
      ],
      [
        "You might lead a conversation with friends and wait for an invitation among strangers. A single total hides that distinction.",
        "Compare two conversations of similar size. Record who spoke first and when you felt comfortable joining in."
      ],
      [
        "Breaking a silence can help a new group get going. Speaking first can also make your idea the one everyone else reacts to.",
        "Ask for two suggestions before offering yours. Did either change the proposal you had in mind?"
      ]
    ]
  },
  {
    "heading": "When someone needs support",
    "variants": [
      [
        "A practical fix can be a generous response. A friend who has just had bad news may need a little time before discussing solutions.",
        "Before giving advice, ask “Would you like ideas or would it help to talk it through?” Compare the answer with your first guess."
      ],
      [
        "You may find it easier to offer time than reassurance, or the other way round. People close to you might only notice one of these forms of care.",
        "Offer two specific kinds of help, such as a call or an errand. Notice which is welcomed and which you can sustain."
      ],
      [
        "Picking up a change in tone can make someone feel seen. It can also tempt you to take responsibility for a problem they want to handle themselves.",
        "Check your impression before making a promise. Offer a specific amount of time and leave room for a different request."
      ]
    ]
  },
  {
    "heading": "Finishing a project",
    "variants": [
      [
        "Keeping a plan loose can leave room to adapt. The last small step, like sending the finished file, can easily slip out of view.",
        "Define one visible sign of completion before starting. Check for it when you close your laptop."
      ],
      [
        "A deadline set by someone else may bring out habits that disappear on a personal project. The difference could be the reminder, the audience or the task itself.",
        "Borrow one routine from a task you finish reliably. Try it on a personal project and record how far you get."
      ],
      [
        "A detailed plan can make handovers easy. When the brief changes, protecting the original plan may cost more than revising it.",
        "Set a stopping rule for revisions. When you reach it, show someone the draft and ask which detail actually matters."
      ]
    ]
  },
  {
    "heading": "Responding under pressure",
    "variants": [
      [
        "You may notice signs of trouble early. A short message can leave enough gaps for several worrying explanations to feel equally plausible.",
        "Write the exact words you received beside your interpretation. Ask one question that would distinguish two possible meanings."
      ],
      [
        "A sudden change and a long wait can feel very different. Your total leaves open which part of uncertainty takes more effort.",
        "Compare your first reaction with how you felt an hour later. Note what new information arrived in between."
      ],
      [
        "Staying steady can help you choose the next step. Others may read your composure as a sign that the problem feels unimportant to you.",
        "Name the consequence that matters to the other person before suggesting a solution. Ask whether you understood it correctly."
      ]
    ]
  },
  {
    "heading": "Choosing between ideas",
    "variants": [
      [
        "Starting with a familiar example can make a decision concrete. It can also narrow the options before you have checked what changed.",
        "Find one difference between this decision and the last similar one. Ask whether it changes your preferred option."
      ],
      [
        "You might enjoy exploring possibilities once a concrete example gives you a starting point. Without one, a promising idea may be hard to discuss.",
        "Sketch two versions of the same idea. Show both to someone and ask which difference they noticed first."
      ],
      [
        "Generating alternatives may come easily. Each new possibility can reopen a decision that was nearly settled.",
        "Choose one criterion before brainstorming. After ten minutes, use it to pick one idea for a small trial."
      ]
    ]
  }
];

// This band selects editorial exercises, never a population classification.
export function practice(scores: readonly number[]) {
  if (scores.length !== situations.length || !Array.from(scores).every(n => Number.isInteger(n) && n >= 10 && n <= 50)) return null;
  return situations.map(({heading, variants}, index) => {
    const total = scores[index];
    const [reflection, exercise] = variants[total < 27 ? 0 : total > 33 ? 2 : 1];
    return {heading, total, reflection, exercise};
  });
}

// Both scores select independent parts of the same situation.
const pairs = [
  {
    traits: [0, 1],
    title: "When a friend changes your plans",
    strength: [
      "Taking time to reply may help you work out what you want. Silence can also sound like agreement.",
      "You might speak up with a close friend but hesitate in a group chat. The group may miss a preference you would share privately.",
      "A quick reply can get everyone moving. It may also set the plan before quieter friends have weighed in."
    ],
    experiment: [
      "Before proposing an alternative, ask what changed for your friend. Did their answer change your suggestion?",
      "Name one part of the plan you can change and one you want to keep. Which was easier to say?",
      "Before agreeing to help, check your calendar. Offer a time that works for you too. Did you still feel good about it the next day?"
    ]
  },
  {
    traits: [4, 2],
    title: "Choosing how to work on a new project",
    strength: [
      "A familiar template can save a morning of guesswork. It may carry over steps this project no longer needs.",
      "You may like having a starting example and room to adapt it. An unclear brief can make it hard to decide when to stop exploring.",
      "Seeing several ways to solve a problem can help a team escape a dead end. Each new idea can also delay the first draft."
    ],
    experiment: [
      "Give yourself twenty minutes to make a rough version in any order. How much did you finish with just one deadline?",
      "Try one work session with a checklist and one with only a goal. Which left you with less rework?",
      "Schedule one short trial before writing a detailed plan. Which steps could you leave out after the trial?"
    ]
  },
  {
    traits: [3, 0],
    title: "Handling a tense message",
    strength: [
      "You may pick up on a sharp tone quickly. That can alert you to friction, though a short reply can also come from someone in a hurry.",
      "A blunt message might bother you more on a busy day. Checking your workload first can help you separate timing from tone.",
      "Staying calm may help you read a difficult message carefully. You might still miss how urgent it feels to the sender."
    ],
    experiment: [
      "Draft a reply privately. Replace one guess about the sender’s intent with a question. What did you learn from the answer?",
      "Ask whether a call or a written reply would help more. Which made the next step clearer?",
      "If you talk it through, let the other person finish before suggesting a fix. What did their last sentence add?"
    ]
  }
] as const;

export function premiumReport(scores: readonly number[]) {
  const rows = practice(scores);
  if (!rows) return null;
  const band = (i: number) => scores[i] < 27 ? 0 : scores[i] > 33 ? 2 : 1;
  const chapters = pairs.map(({traits, title, strength, experiment}) => ({
    traits, title, reading: strength[band(traits[0])], exercise: experiment[band(traits[1])]
  }));
  return { rows, chapters };
}
