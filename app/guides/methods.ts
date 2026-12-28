export const methods = [
  {
    slug: "how-personality-tests-work",
    quiz: "deep-personality",
    title: "How do personality tests actually work?",
    intro: "Follow a single claim about being organised from the choice of questions to the limits of the final report.",
    sections: [
      [
        "What counts as evidence?",
        "Imagine designing a measure of organisation. You could ask who owns a calendar. That might separate people whose employers issue calendars from everyone else. Asking how often people check tomorrow’s commitments gets closer to a habit. Even then, someone with a predictable routine may rarely need to check."
      ],
      [
        "From observations to a scale",
        "A self-report asks you to sample memories. A scoring key groups the ratings that belong together and sets their direction. Suppose planning, finding materials and following up earn 5, 2 and 5. Their mean is 4. A report that shows only the mean loses the clue about missing materials."
      ],
      [
        "Test the interpretation",
        "To claim that this score predicts missed deadlines, a researcher would need independent records of deadlines, a relevant sample and a test of the prediction on new cases. For reflection, try a smaller experiment. Log the next three delays and check whether searching for materials actually cost you time."
      ],
      [
        "How a question earns its place",
        "Give two volunteers the statement “I keep my desk clear” and ask each to explain their rating. One describes sorting paperwork every afternoon. The other shares a desk and has to empty it after every shift. Both choose 5. Only one describes a habit they chose. A designer can catch this problem by asking people to talk through their answers before collecting hundreds of ratings.",
        "A second check uses the pattern across respondents. Does the desk item tend to move with keeping track of appointments and organising files, or mainly with other questions about tidiness? If tidiness forms its own cluster, the designer has a decision to make. Reporting a separate score might preserve information that disappears in a broad average. That choice needs checking in another sample."
      ]
    ],
    question: "Which report would you keep?",
    explanation: "One says you are disorganised. Another says you usually meet deadlines but often need help finding the latest document. The second gives you a claim you can check. Try one shared folder for two weeks and count requests for missing files. Improvement would tell you something useful about the folder, even if your trait score stayed the same.",
    source: "AERA, APA & NCME · Standards for Educational and Psychological Testing",
    url: "https://www.testingstandards.net/"
  },
  {
    slug: "why-questions-repeat",
    quiz: "are-you-emotionally-reactive",
    title: "Why do personality questionnaires repeat questions?",
    intro: "Three questions about patience can capture different moments in the same argument. Learn when repetition helps and when it adds noise.",
    sections: [
      [
        "The first minute and the next hour",
        "You feel irritated immediately, wait before replying, then replay the conversation for an hour. Asked whether you get upset quickly, snap at others and recover quickly, you might agree once and disagree twice. Those answers describe onset, outward behaviour and recovery. Forcing them to match would erase useful detail."
      ],
      [
        "When more items buy very little",
        "Several observations can reduce the influence of one unusual memory. But five near copies of a question about queues give queues five votes. They may agree closely while telling you little about waiting for a colleague to learn a task. High internal consistency can coexist with narrow coverage."
      ],
      [
        "Read each sentence afresh",
        "Watch for a change from often to rarely. In a study of a fatigue questionnaire, reversed wording introduced confusion. That finding concerns a particular instrument. It gives you a reason to slow down, and no basis for assuming every repeated item is a lie detector."
      ],
      [
        "How repetition changes the weight of an answer",
        "Build a miniature patience scale. Give waiting in traffic a 2 and helping a beginner a 5. Weight the two situations equally and the mean is 3.5. Now add two more traffic questions, both rated 2. The mean falls to 2.75. You have learned nothing new about the beginner, yet the overall impression has changed.",
        "For a driving study, that emphasis might be useful. For a mentoring programme, it would be hard to defend. Try sorting the questions you remember by setting, person and time period. Repeated wording may conceal a change in setting. Completely different wording can still ask you to recall the same incident."
      ]
    ],
    question: "Do these answers contradict each other?",
    explanation: "“I enjoy meeting strangers” and “I rarely introduce myself” can both fit. At a weekly class a teacher may make every introduction. Change the scene to a reception where nobody knows the host. Would either answer change? You have separated enjoyment from taking the initiative, two qualities a broad sociability score might combine.",
    source: "van Sonderen, Sanderman & Coyne (2013) · PLOS ONE",
    url: "https://pubmed.ncbi.nlm.nih.gov/23935915/"
  },
  {
    slug: "reverse-scoring",
    quiz: "how-disciplined-are-you",
    title: "How reverse scoring works",
    intro: "Audit a four-item scale by hand and catch two common mistakes, using the wrong endpoints and reversing a response twice.",
    sections: [
      [
        "Choose the direction first",
        "Suppose higher totals mean more follow-through. Finishing chores points up. Leaving chores half done points down, even though the sentence contains no grammatical negative. The published key determines which responses to reverse. As a respondent, simply rate each statement as written."
      ],
      [
        "Mirror the endpoints",
        "Add the minimum and maximum, then subtract the response. On a 1–5 scale the rule is 6 − x. A 1 becomes 5, a 2 becomes 4 and 3 stays put. On a 0–4 scale the rule becomes 4 − x. Check both endpoints before calculating a total."
      ],
      [
        "Find the spreadsheet error",
        "Take raw ratings 5, 1, 3, 2. Reverse only positions two and four. The points become 5, 5, 3, 4 for a total of 17. If a spreadsheet gives 11, check whether you imported points and reversed them again. Keep separate columns for answers and points. A blank has no mirror value."
      ],
      [
        "When the same answer changes meaning",
        "Consider “I worry about small things.” A rating of 5 might contribute five points to a worry scale and one point to a scale of emotional stability. Before comparing two reports, write down what a high score means on each. Reversing a number aligns the direction. It cannot make two different sets of questions interchangeable.",
        "There is one useful shortcut when every item in the very same scale changes direction. Ten items scored from 1 to 5 contribute ten copies of 6 in the reversal formula. A total of 42 becomes 60 − 42 = 18. Subtracting from 50 would give 8, below the smallest possible total of 10. If only some items change direction, go back to those individual ratings."
      ]
    ],
    question: "Can an error hide in a correct total?",
    explanation: "Yes. Suppose the two reversed responses were 1 and 5. Their raw sum is 6. Their keyed sum is also 6. A check of the total alone would miss both mistakes. Change just the first response to 2. A correctly reversed total must fall by one point. Testing one item at a time exposes the direction.",
    source: "IPIP · Converting Item Responses to Scale Scores",
    url: "https://ipip.ori.org/newScoringInstructions.htm"
  },
  {
    slug: "intelligence-and-personality",
    quiz: "thinker-or-doer",
    title: "Intelligence and personality measure different things",
    intro: "Does a love of puzzles mean you solve them well? Compare preference, performance and practice before interpreting an Intellect score.",
    sections: [
      [
        "Two tasks at the same desk",
        "Rate how often you seek out number puzzles. Now complete the sequence 2, 6, 12, 20 using products of consecutive integers. The next term is 5 × 6 = 30. Only the second task has an answer key for correctness. One puzzle alone gives very little evidence about general ability."
      ],
      [
        "Why the two can travel together",
        "Interest can lead to practice. Early success can also make a hobby more attractive. A review of abilities, interests and personality found overlap in some domains. A correlation alone cannot tell us which route a particular learner took or convert a preference into an IQ score."
      ],
      [
        "Read the scale name carefully",
        "MindProfile’s Intellect/Imagination items ask how you describe your habits around ideas. For a learning decision, keep two records for a week. What did you choose to study when free? What could you demonstrate without notes the next day? The gap suggests where a different practice method might help."
      ],
      [
        "The puzzle nobody chose",
        "A teacher offers a choice between a word puzzle and a spatial puzzle. Most students who choose words finish quickly. Does the class have stronger verbal skills? We have no word scores for the students who chose shapes. The choice itself has decided whose performance we get to see.",
        "A better classroom exercise records everyone’s first choice, then gives everyone both tasks. Half start with words and half with shapes so that fatigue does not always fall on the same task. Compare how accurately students predicted their own stronger performance. Even here, an easier word puzzle could give the whole class an apparent verbal advantage. Difficulty matters as much as order."
      ]
    ],
    question: "Would a timer settle the question?",
    explanation: "Give one reader ten minutes and another thirty seconds. A difference in correct answers could now reflect the time limit. Even with identical timing, familiarity with the puzzle format matters. Before comparing performance, check what the task samples and whether the instructions, practice opportunities and scoring conditions were comparable.",
    source: "Ackerman & Heggestad (1997) · Psychological Bulletin",
    url: "https://pubmed.ncbi.nlm.nih.gov/9100487/"
  },
  {
    slug: "personality-change-after-40",
    quiz: "builder-or-dreamer",
    title: "Can personality change after 40?",
    intro: "Yes. A person can become more outgoing while keeping the same position among friends. Two ways of measuring change explain how.",
    sections: [
      [
        "The reunion experiment",
        "At 42, three friends score 20, 25 and 30 on an invented sociability scale. At 52 they score 24, 29 and 34. Their average rose from 25 to 29. Their order stayed identical. A study of rank stability and a study of average change could report different headlines about these same people."
      ],
      [
        "Why follow the same people?",
        "Comparing today’s 40-year-olds with today’s 60-year-olds mixes ageing with differences in upbringing. Longitudinal studies revisit participants. A large synthesis found both stability and change across adulthood. Neither a birthday nor a group trend sets a deadline for individual development."
      ],
      [
        "Separate opportunity from habit",
        "After a promotion you may lead more meetings by necessity. Check whether you also initiate conversations outside work. Record invitations made per opportunity in comparable weeks. One higher retest score after a busy month could reflect a new role, temporary circumstances or measurement error."
      ],
      [
        "What changed when the children moved out?",
        "At 48, Elena accepts two dinner invitations out of four. At 51 she accepts six out of twelve. Her diary shows three times as many evenings out. Her acceptance rate stayed at half. She also started a book group that generated eight of the invitations. Which part looks most like a change in initiative?",
        "Starting the group is easy to miss if you count only evenings out. To follow your own pattern, separate invitations received, plans proposed and enjoyment afterwards. Repeat the record in a comparable season. If you also repeat a questionnaire, keep the version and language constant and note any change in whom you imagined as a typical comparison."
      ]
    ],
    question: "Can an unchanged average hide personal change?",
    explanation: "Return to the three friends. This time their later scores are 30, 25 and 20. Both averages equal 25, yet two friends moved ten points in opposite directions. A claim that the group stayed stable needs a second question. How widely did individual changes vary, and how precisely were they measured?",
    source: "Bleidorn et al. (2022) · Psychological Bulletin",
    url: "https://pubmed.ncbi.nlm.nih.gov/35834197/"
  },
  {
    slug: "online-test-reliability",
    quiz: "who-are-you-really",
    title: "How reliable are online personality tests?",
    intro: "Check what a repeat score can tell you, why a label might flip overnight and which evidence to look for before trusting an online report.",
    sections: [
      [
        "Which kind of consistency?",
        "Internal consistency asks how closely items on one scale fit together in a sample. Test–retest reliability asks how consistently people score across occasions. A report should specify the interval. Repeating within minutes invites recall. Repeating after years allows real change. Neither estimate establishes that a score predicts something you care about."
      ],
      [
        "A dramatic change of headline",
        "Imagine two patterns tied at 8 choices each. Switching one answer moves the counts to 9 and 7. A shared lead becomes a single winner even though almost every answer stayed the same. Look at the margin and the questions behind it before building a story about personal transformation."
      ],
      [
        "Trace the evidence",
        "Find the questionnaire name, item count, language, sample and scoring key. Evidence for a longer scale in another language may travel poorly. MindProfile separates published IPIP keys from exploratory quizzes. Our software checks verify arithmetic. Estimating reliability here would require response data and a study designed for that purpose."
      ],
      [
        "Why a perfect correlation can miss a problem",
        "Three people score 18, 27 and 36 on Monday. On Friday the same people score 23, 32 and 41. Plot each Monday score against its Friday partner and the points form a perfectly straight line. The correlation is +1. Yet every person gained five points. A reader tracking their own progress would care about that shift.",
        "For a retest report, look for the average difference between occasions and the spread of individual differences. In this example the differences are 5, 5 and 5. A second group with changes of −5, 5 and 15 has the same average gain, with much less agreement about what happened to each person. Three fictional cases illustrate the calculation. Estimating precision for real users takes a larger, relevant sample."
      ]
    ],
    question: "Is a reliability of 0.90 a personal guarantee?",
    explanation: "An advertised coefficient of 0.90 would need a method and a sample. It does not mean nine of ten sentences in your report are true. If a provider offers a range around your score, ask how it estimated measurement error. Without that information, avoid treating a one-point difference as a meaningful gain.",
    source: "AERA, APA & NCME · Standards for Educational and Psychological Testing",
    url: "https://www.testingstandards.net/"
  },
  {
    slug: "introversion-and-social-anxiety",
    quiz: "introvert-extrovert-or-ambivert",
    title: "Introversion or social anxiety?",
    intro: "Declining an invitation can reflect preference, fear or both. Explore what a sociability score leaves unanswered.",
    sections: [
      [
        "Two empty seats",
        "Alex turns down a crowded dinner and happily arranges coffee with one friend. Sam wants to go, spends days imagining a humiliating silence and cancels. Both could tick the same box about avoiding parties. Only the story behind the answer tells us what each person wanted."
      ],
      [
        "Preference and distress can coexist",
        "Lower extraversion can include enjoying quieter settings. Social anxiety involves fear of scrutiny or negative judgement. Someone who loves company can fear speaking in public. Someone who enjoys solitude can also worry about judgement. A trait score cannot establish the severity, persistence or impact of that fear."
      ],
      [
        "What did the decision cost?",
        "Think about an invitation you declined. If you knew everyone would be welcoming, would you still prefer a quiet evening? Did you miss something important to you? These are prompts for reflection. If persistent fear disrupts work, school or relationships, consider speaking with a qualified mental health professional."
      ],
      [
        "The meeting that looks different from the inside",
        "Two colleagues both speak once during a meeting. One spends the first half listening, asks the question she prepared and leaves satisfied. The other rehearses a comment repeatedly, misses the chance to raise an important concern and spends the evening worrying about how she sounded. A tally of contributions gives them identical scores.",
        "To describe an experience like this, divide a page into before, during and afterwards. What did you want to do? What occupied your attention? What, if anything, went unfinished? Add one detail about the setting, such as whether interruptions were common. This account can help you explain a concern to someone you trust without having to decide on a label first."
      ]
    ],
    question: "What would you ask a friend?",
    explanation: "Try asking which part of the evening sounded appealing and which part felt difficult. Someone may want to see friends but find a noisy venue exhausting. A quieter meeting could suit them well. Leave room for their explanation. Accepting a smaller invitation or declining both tells you little about a diagnosis.",
    source: "NIMH · Social Anxiety Disorder: What You Need to Know",
    url: "https://www.nimh.nih.gov/health/publications/social-anxiety-disorder-more-than-just-shyness"
  },
  {
    slug: "response-bias",
    quiz: "what-kind-of-friend-are-you",
    title: "Can people manipulate personality test results?",
    intro: "An idealised answer can move a score. Discover why even an unusually flattering profile cannot establish dishonesty.",
    sections: [
      [
        "Answering for an imagined audience",
        "Imagine rating how often you make time for friends. You first recall two missed calls and choose 3. Then you picture a friend reading the report and change it to 5. On a directly keyed ten-item sum that adds two points and shifts the item average by 0.2. Your behaviour stayed the same."
      ],
      [
        "Several paths to a high rating",
        "A generous answer might reflect deliberate impression management, selective memory or genuinely consistent support. A meta-analysis compared applicants and other respondents and found average differences on several traits. Group comparisons cannot reveal the intention behind one person’s answer. Even an apparent contradiction can reflect different settings."
      ],
      [
        "Make the memory search fairer",
        "Before rating yourself, recall one occasion when you helped and one when you were unavailable. Count opportunities as well as successes. Four calls returned out of four tell a different story from four out of twenty. Keep the questionnaire’s own time frame throughout."
      ],
      [
        "What a change of audience can reveal",
        "Try describing your punctuality twice. Write one sentence for a close friend and another for a prospective manager. Perhaps you tell the friend about arriving late to dinner and the manager about opening the shop on time for a year. Both accounts can be accurate. Each audience brought a different set of memories to mind.",
        "Now fix the evidence. Use the same ten appointments and define late as arriving after the agreed time. Count the late arrivals before writing either sentence again. If the stories still differ, underline the words that changed. “Only twice” and “twice already” put a different emphasis on the same record. A rating scale rarely shows that choice of emphasis."
      ]
    ],
    question: "Does an anonymous answer settle the issue?",
    explanation: "Even alone, you might remember the night you helped a friend move more easily than a month of small missed commitments. Try listing the last five requests in order before choosing a rating. If the answer changes, you have learned something about how you selected memories. You have no proof that either answer was deliberately false.",
    source: "Birkeland et al. (2006) · A Meta-analytic Investigation of Applicant Faking on Personality Measures",
    url: "https://digitalcommons.usf.edu/psy_facpub/2324/"
  },
  {
    slug: "psychometrics-at-work",
    quiz: "how-do-you-handle-stress",
    title: "How employers use psychometric assessments",
    intro: "Follow a hiring team from a specific job task to a work sample, a questionnaire and a decision that needs evidence.",
    sections: [
      [
        "Start with a task",
        "A dispatcher must notice conflicting delivery windows and tell a driver what changed. A job analysis asks experienced staff when conflicts arise, what competent handling looks like and which mistakes matter. This gives the team something more precise to assess than a vague wish for a calm personality."
      ],
      [
        "What does each tool add?",
        "A reasoning task might test timetable comparisons. A work sample might ask candidates to draft the message, scored against the same criteria for clarity and accuracy. A questionnaire asks how they usually respond to pressure. Someone can feel tense and still write an excellent message. Compare the evidence before combining scores."
      ],
      [
        "Questions for the recruiter",
        "Ask which skill the test addresses, how results influence the decision and whom to contact about accommodations. A useful follow-up for employers is whether the questionnaire improves prediction beyond the work sample in comparable candidates. MindProfile has no hiring validation or selection cutoffs. Keep its reports for personal reflection."
      ],
      [
        "How a scoring rule changes a shortlist",
        "Imagine two parts of the dispatch exercise, spotting scheduling errors and explaining the correction. Each has ten possible points. A candidate earns 10 and 4. Another earns 7 and 7. Adding the parts gives both 14. Requiring at least 6 on each part would advance only the second candidate. The same observations support two different decisions because the rules answer different questions.",
        "Can excellent error detection compensate for a message that sends a driver to the wrong address? To investigate, the team could collect examples of actual dispatch mistakes and ask experienced staff to score anonymised messages independently. If reviewers disagree about what counts as a clear instruction, refine the scoring examples before debating a passing mark. The numbers here are invented for the exercise."
      ]
    ],
    question: "Who is missing from the follow-up?",
    explanation: "Suppose only hired applicants get performance reviews. If everyone below a questionnaire cutoff was rejected, the team never observes how those candidates would have performed. Evidence from hires alone leaves that comparison open. A team evaluating the procedure should document this limitation before claiming that its cutoff identifies everyone capable of the job.",
    source: "U.S. Office of Personnel Management · Job Analysis",
    url: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/job-analysis/"
  },
  {
    slug: "personality-percentiles",
    quiz: "deep-personality",
    title: "Understanding personality percentiles",
    intro: "Calculate a rank with ten fictional scores. Then change the comparison group and watch the same raw score move.",
    sections: [
      [
        "Count the scores below yours",
        "Suppose you score 32. The reference scores are 18, 22, 24, 26, 28, 30, 32, 32, 38 and 41. Six of ten fall strictly below you. Under that convention your percentile rank is 60. Dividing 32 by the maximum of 50 gives 64%, a fraction of the maximum that uses no reference group."
      ],
      [
        "What about the two ties?",
        "A midpoint convention counts half of the two ties, giving (6 + 1) ÷ 10 × 100 = 70. Counting everyone at or below gives 80. Check the manual before comparing reports. In this tiny example each person carries ten percentage points, making the choice especially visible."
      ],
      [
        "Who belongs in the comparison?",
        "Replace 18 and 22 with 35 and 37. Only four scores now fall below 32, giving 40 by the first rule. Ask how the sample was recruited, when, in which language and with which version. MindProfile reports raw IPIP totals. These invented groups supply no population norms."
      ],
      [
        "Why two reports can disagree about the same person",
        "Imagine a volunteer survey with 80 members of a public speaking club and 20 members of a reading group. Your score exceeds 20 of the speakers’ scores and 15 of the readers’ scores. Using the strict rule, you rank at 25 within the speaking club and 75 within the reading group. What rank would you expect in the combined survey?",
        "Averaging 25 and 75 gives 50, which gives each club equal influence. Counting participants gives 35 out of 100. The larger club contributes four times as many observations. Neither calculation tells us where you stand among all adults. To interpret a published rank, check whether the report counted every respondent equally or adjusted the group weights, and which population those weights were meant to represent."
      ]
    ],
    question: "Are equal jumps in rank equally large?",
    explanation: "Using the original group and the strict rule, moving from 30 to 31 passes one person. Moving from 38 to 41 also passes one person. Both changes add ten percentile points, although the raw changes are one and three. The spacing depends on where the comparison scores cluster. Subtracting ranks can hide that spacing.",
    source: "Angoff · Scales, Norms, and Equivalent Scores (ETS)",
    url: "https://www.ets.org/Media/Research/pdf/Angoff.Scales.Norms.Equiv.Scores.pdf"
  }
];
