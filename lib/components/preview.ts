const reflections = [
  "Listening first can help you hear what everyone else missed. If a meeting moves quickly, the group may decide before you share it.",
  "You might lead a conversation with friends and wait for an invitation among strangers. A single total hides that distinction.",
  "Breaking a silence can help a new group get going. Speaking first can also make your idea the one everyone else reacts to."
];

export function preview(total: number) {
  return reflections[total < 27 ? 0 : total > 33 ? 2 : 1];
}
