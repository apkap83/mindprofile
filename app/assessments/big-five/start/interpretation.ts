// Editorial prompts, not additional psychometric scales.
// The numbers refer to the published one-based IPIP item order.
export const readings = [
  {
    higher: "Your answers lean towards taking part openly. In a group, that might mean breaking the first silence or making introductions. Notice whether starting a conversation and keeping it going take the same amount of effort.",
    lower: "Your answers lean towards a quieter role. You may prefer to get a sense of the room before joining in. The questionnaire cannot tell whether you enjoy that position or sometimes want a clearer invitation.",
    pairs: [
      [21, 41, "Starting a conversation and being the focus of one are different experiences. Picture introducing two friends, then giving a toast at the same dinner. Which would you choose?"],
      [11, 46, "Familiarity may matter here. Compare your first ten minutes in a group with the same ten minutes a month later."],
      [31, 1, "Talking with people one at a time can carry you around a whole room without ever holding the floor. Which part of a party do you remember afterwards?"],
    ],
  },
  {
    higher: "Your answers suggest you often notice other people’s needs. In a difficult conversation, you may pick up a shift in tone before anyone names it. Check your impression by asking what the other person would find useful.",
    lower: "You gave less weight to several descriptions of sympathy or involvement. That leaves open how you show care in practice. Think of a time you helped someone by solving a problem or being direct.",
    pairs: [
      [42, 37, "Sharing someone’s feelings and making time to help can pull apart. Think of the last favour you offered. How much did your availability shape what you did?"],
      [7, 47, "Curiosity about someone and putting them at ease call for different things. Recall a first meeting. Which question seemed to help them relax?"],
      [17, 22, "Understanding a feeling can be easier than getting involved in the problem behind it. Where did you draw that line most recently?"],
    ],
  },
  {
    higher: "Your responses lean towards structure and follow-through. A routine might let you finish work without having to decide where to start each day. Watch what happens to that routine when someone changes the plan.",
    lower: "Several routines in these questions seem less typical of you. You might rely on a deadline or a visible cue to begin. Compare a task you finished easily with one you kept moving to tomorrow.",
    pairs: [
      [13, 28, "Care with details and putting things away can depend on different cues. Compare the last piece of work you checked with the desk you left behind."],
      [33, 23, "Wanting order and starting a chore are separate steps. When you notice a task, what usually gets you moving?"],
      [43, 48, "A timetable controls when you work. Your standards shape when you stop. Which one decided the end of your last project?"],
    ],
  },
  {
    higher: "You describe a relatively steady response to everyday pressures across these items. Consider whether you stay settled during the event itself or recover quickly afterwards. Those experiences can look similar in a total.",
    lower: "Your answers give more weight to worry or changes in feeling. A demanding week can colour these ratings. Try recalling one ordinary day and one unusually difficult day before treating this as a lasting pattern.",
    pairs: [
      [9, 14, "Feeling relaxed during the day can coexist with thinking ahead about problems. When did the last worry appear, and what were you doing just before it?"],
      [4, 44, "Pressure can feel intense without spilling into irritation, and a small interruption can be irritating on an otherwise calm day. Which example comes to mind first?"],
      [34, 49, "How often your mood changes and how often you feel low are different questions. Think about the direction and duration of the last change you noticed."],
    ],
  },
  {
    higher: "You identify with several descriptions of curiosity, imagination or verbal fluency. Notice where you spend an extra half hour by choice, whether exploring a concept or inventing a different way to do something.",
    lower: "Some of the abstract or language-heavy descriptions fit you less well. Think about the last skill you learned by making something. Curiosity expressed through hands-on practice may be less visible in these questions.",
    pairs: [
      [15, 20, "Imagining a vivid scene and enjoying an abstract argument draw on different interests. What did you choose the last time you could spend an hour on either?"],
      [5, 40, "Knowing a wide range of words and choosing complex ones in conversation can differ. Think of how you explain the same idea to a friend and a colleague."],
      [45, 50, "Staying with a single question and generating many possibilities are different ways to explore. Which part held your attention on your last project?"],
    ],
  },
] as const;
