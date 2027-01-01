import { ReverseLab, Percentile, Dinner, PracticeWeek, ProjectClock } from "./ReadingRoom";

type Insert = { after: number; content: React.ReactNode };

const inserts: Record<string, Insert> = {
  "reverse-scoring": { after: 2, content: <ReverseLab /> },
  "personality-percentiles": { after: 1, content: <Percentile /> },
  "personality-and-context": { after: 0, content: <Dinner /> },
  "progress-without-a-streak": { after: 0, content: <PracticeWeek /> },
  "the-missing-hours": { after: 0, content: <ProjectClock /> },
  "reading-a-short-message": {
    after: 1,
    content: (
      <aside className="proof">
        <h3>In the drafts folder</h3>
        <p><del>Sorry, I know the last part is a mess. I can redo it tonight.</del></p>
        <p>What would you like to cover? I can bring the figures if that helps.</p>
        <small>The first draft promises an evening’s work before anyone has asked for a change.</small>
      </aside>
    ),
  },
  "making-a-plan-you-can-start": {
    after: 2,
    content: (
      <figure className="proof">
        <figcaption>One Saturday, three possible starts</figcaption>
        <dl>
          <dt>Home</dt><dd>Cup in sink → open the project folder.</dd>
          <dt>On a train</dt><dd>Ticket checked → circle one photo on the contact sheet.</dd>
          <dt>At the library</dt><dd>Bag under desk → write the first caption.</dd>
        </dl>
      </figure>
    ),
  },
  "responding-to-good-news": {
    after: 0,
    content: (
      <aside className="proof">
        <h3>Forty seconds outside the gallery</h3>
        <p>“They want the river pictures. All six.”</p>
        <p>“Even the one you nearly painted over?”</p>
        <p>“That’s the one they want on the invitation.”</p>
        <small>It took one question to get from the size of the show to the detail that made it worth celebrating.</small>
      </aside>
    ),
  },
  "a-word-for-pressure": {
    after: 2,
    content: (
      <blockquote className="pullquote">“I can deliver it by Friday. What I can’t do is promise Friday to both of you.”</blockquote>
    ),
  },
  "after-a-first-conversation": {
    after: 1,
    content: (
      <aside className="proof">
        <h3>Two notes from the bus home</h3>
        <p>8.14 pm · I talked about my kitchen for twenty minutes. I didn’t even ask where she works.</p>
        <p>8.17 pm · I hope he sends the name of that green paint. I’d love it for the hallway.</p>
        <small>Two invented diary entries. Neither writer gets to read the other’s.</small>
      </aside>
    ),
  },
  "intentions-and-evidence": {
    after: 0,
    content: (
      <blockquote className="pullquote">“I’m terrible at calling my sister. I’ve picked her up from the late shift every Friday since March.”</blockquote>
    ),
  },
  "after-the-tutorial": {
    after: 2,
    content: (
      <figure className="proof">
        <svg viewBox="0 0 540 150" role="img" aria-label="Two identical buildings with a low horizon on the left and a high horizon on the right">
          {[105, 45].map((y, i) => (
            <g key={y} transform={`translate(${i * 274} 0)`} fill="none" stroke="currentColor" strokeWidth="2">
              <path d={`M5 ${y}H260`} stroke="#a85536" strokeDasharray="5 4" />
              <path d="M37 121V33H129V121Z M55 121V82H79V121 M95 52H112V70H95Z" />
              <path d={`M129 33L251 ${y}L129 121 M191  ${(y+33)/2}V${(y+121)/2}`} />
            </g>
          ))}
        </svg>
        <figcaption>Same façade, different eye level</figcaption>
        <p>Cover the right drawing. Where would the top edge of the side wall meet the dashed line? Now uncover it and compare the slopes.</p>
      </figure>
    ),
  },
};

export function Marginalia({ slug, index }: { slug: string; index: number }) {
  const insert = inserts[slug];
  return insert?.after === index ? insert.content : null;
}
