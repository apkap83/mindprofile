// Saved summaries retain their original English identifiers across languages.
const labels: Record<string, string> = {
  "A shared lead": "A shared lead",
  "A balanced profile": "A balanced profile",
  "A blended profile": "A blended profile",
  "Accountability": "Accountability",
  "Agreeableness": "Agreeableness",
  "Conscientiousness": "Conscientiousness",
  "Consistency": "Consistency",
  "Emotional Sensitivity": "Emotional Sensitivity",
  "Extraversion": "Extraversion",
  "Focus": "Focus",
  "Openness": "Openness",
  "Self-Control": "Self-Control",
  "The Balanced Ambivert": "The Balanced Ambivert",
  "The Balanced Executor": "The Balanced Executor",
  "The Builder": "The Builder",
  "The Calm Regulator": "The Calm Regulator",
  "The Calm Solver": "The Calm Solver",
  "The Deep Thinker": "The Deep Thinker",
  "The Emotional Absorber": "The Emotional Absorber",
  "The Emotional Anchor": "The Emotional Anchor",
  "The Emotional Navigator": "The Emotional Navigator",
  "The Emotional Processor": "The Emotional Processor",
  "The Fast Reactor": "The Fast Reactor",
  "The Free Spirit": "The Free Spirit",
  "The Freedom Explorer": "The Freedom Explorer",
  "The Growth Master": "The Growth Master",
  "The Joy Bringer": "The Joy Bringer",
  "The Loyal Protector": "The Loyal Protector",
  "The Mental Overloader": "The Mental Overloader",
  "The Motivated Sprinter": "The Motivated Sprinter",
  "The Natural Achiever": "The Natural Achiever",
  "The Natural Extrovert": "The Natural Extrovert",
  "The Practical Builder": "The Practical Builder",
  "The Practical Doer": "The Practical Doer",
  "The Reflective Responder": "The Reflective Responder",
  "The Selective Socializer": "The Selective Socializer",
  "The Strategic Builder": "The Strategic Builder",
  "The Strategic Performer": "The Strategic Performer",
  "The Stress Avoider": "The Stress Avoider",
  "The True Introvert": "The True Introvert",
  "The Truth Teller": "The Truth Teller",
  "The Visionary Dreamer": "The Visionary Dreamer",
};

const identifiers = new Map(Object.entries(labels).map(([id, label]) => [label, id]));
export function storedLabel(label: string) {
  return identifiers.get(label) ?? label;
}

export function displayLabel(label?: string) {
  return label && Object.hasOwn(labels, label) ? labels[label] : label;
}
