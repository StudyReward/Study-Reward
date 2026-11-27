// Engelska – nivå 7 (Gy25).
//
// Four chapters: critical analysis, independent research, academic argument and
// English in a globalised world.

export const engelska7 = {
  'critical-analysis': {
    title: 'Critical analysis',
    summary:
      'This chapter covers advanced analysis of argument, ideology and rhetorical strategy in complex texts, including how framing shapes what a reader accepts.',
    concepts: ['ideology', 'framing', 'assumption', 'rhetorical strategy', 'interpretation'],
    intro: [
      'At level 7 you are expected to analyse not only what a text argues but also what it takes for granted.',
      'This chapter covers how to uncover assumptions and evaluate the strategies a text uses.',
    ],
    parts: [
      {
        heading: '1. Surface and underlying argument',
        paragraphs: [
          'A text may argue one thing explicitly while presupposing something else entirely.',
          'Presuppositions are claims smuggled in through wording, such as describing a policy as a rescue.',
          'Identifying what a text takes for granted is often more revealing than listing its stated reasons.',
          'An analysis separates the stated claim, the supporting reasons and the unstated assumptions.',
        ],
      },
      {
        heading: '2. Ideology in language',
        paragraphs: [
          'Ideology here means a set of assumptions about how the world is or should be.',
          'Word choice can naturalise a position so that it no longer looks like a position.',
          'Passive constructions can hide agency, as in mistakes were made.',
          'Analysing ideology means showing how language makes certain views seem obvious.',
        ],
      },
      {
        heading: '3. Rhetorical strategy',
        paragraphs: [
          'Texts combine appeals to credibility, emotion and reason depending on audience and purpose.',
          'Structural choices, such as what is placed first or last, affect emphasis.',
          'Concessions can be strategic: granting a small point to win a larger one.',
          'Naming a strategy is only useful when you explain its effect on the reader.',
        ],
      },
      {
        heading: '4. Evaluation',
        paragraphs: [
          'An evaluation asks whether the evidence supports the claim at the strength asserted.',
          'Distorting an opponent’s position is a weakness even when the conclusion is correct.',
          'A text can be rhetorically effective and epistemically weak at the same time.',
          'A defensible interpretation is supported by textual evidence and acknowledges alternatives.',
        ],
      },
    ],
    model: {
      title: 'Model: critical analysis',
      formula: 'claim + reasons + assumptions + rhetorical effect + evaluation',
      symbols: [
        { symbol: 'presupposition', meaning: 'something treated as given rather than argued' },
        { symbol: 'ideology', meaning: 'a set of assumptions about how the world is or should be' },
        { symbol: 'naturalisation', meaning: 'making a position appear self-evident' },
      ],
      note: 'The most persuasive moves in a text are often the ones it does not argue for at all.',
    },
    process: {
      title: 'Analyse a complex text',
      steps: [
        { label: '1. Map the argument', text: 'State the claim and the reasons given for it.' },
        { label: '2. List assumptions', text: 'What must be true for the argument to work?' },
        { label: '3. Track the rhetoric', text: 'Which appeals and structural choices are used, and to what effect?' },
        { label: '4. Test the evidence', text: 'Does it support the claim at the strength asserted?' },
        { label: '5. Evaluate', text: 'How convincing is the text, and where does it fail?' },
      ],
      note: 'Quote the exact wording when you claim a text implies something. Paraphrase can hide the evidence.',
    },
    example: {
      title: 'Worked example: an editorial on reform',
      steps: [
        { label: '1. Claim', text: 'The reform is necessary to protect public services.' },
        { label: '2. Assumption', text: 'No alternative funding model could achieve the same result.' },
        { label: '3. Rhetoric', text: 'The passive voice hides who decided the reform.' },
        { label: '4. Evidence', text: 'One forecast is cited; its assumptions are not examined.' },
        { label: '5. Evaluation', text: 'Persuasive framing, but the central assumption remains unargued.' },
      ],
    },
    misconceptions: [
      { myth: 'Critical analysis means criticising the text.', correction: 'It means examining how the text works, which may lead to praise as well as criticism.' },
      { myth: 'If the conclusion is true, the argument is good.', correction: 'A true conclusion can rest on faulty reasoning.' },
      { myth: 'Rhetoric is decoration added after the argument.', correction: 'Rhetoric shapes how the argument is received and what seems obvious.' },
      { myth: 'Any reading of a text is equally valid.', correction: 'Interpretations must be supported by evidence and respond to alternatives.' },
    ],
    exam: [
      'Be able to identify unstated assumptions in an argument.',
      'Be able to explain how word choice naturalises a position.',
      'Be able to analyse the rhetorical strategy of a text.',
      'Be able to evaluate evidence against the strength of a claim.',
      'Be able to distinguish rhetorical effectiveness from sound reasoning.',
      'Be able to defend an interpretation with textual evidence.',
    ],
    inquiry: 'Analyse an editorial and show how its framing shapes what the reader accepts as given.',
    assessment:
      'You show you have the topic when you can expose assumptions and evaluate rhetoric with textual evidence.',
  },

  'independent-research': {
    title: 'Independent research',
    summary:
      'This chapter covers designing a small research task, selecting and reading sources efficiently, managing references and presenting findings.',
    concepts: ['research design', 'source selection', 'note-taking', 'referencing', 'presentation'],
    intro: [
      'Independent research requires narrowing a topic, choosing sources deliberately and keeping track of what you read.',
      'This chapter covers a process that can be applied to any extended assignment.',
    ],
    parts: [
      {
        heading: '1. Designing the task',
        paragraphs: [
          'A workable research question is narrow, answerable and connected to available sources.',
          'The scope must fit the time available, which usually means cutting the topic down twice.',
          'A hypothesis can guide the search but must be revisable in the light of evidence.',
          'Ethical considerations apply when research involves people, personal data or sensitive material.',
        ],
      },
      {
        heading: '2. Finding and selecting sources',
        paragraphs: [
          'Search terms determine what you find, so several formulations are usually needed.',
          'Filtering by publication type and date is faster than reading everything returned.',
          'Abstracts and conclusions give enough information to decide whether a source is relevant.',
          'A mix of scholarly, primary and journalistic sources gives both depth and context.',
        ],
      },
      {
        heading: '3. Reading and note-taking',
        paragraphs: [
          'Notes should record the source, a page reference and your own comment on relevance.',
          'Copying text without marking it as a quotation leads to accidental plagiarism.',
          'Grouping notes by theme rather than by source makes synthesis much easier.',
          'Summarising each source in one sentence forces you to decide what it actually contributes.',
        ],
      },
      {
        heading: '4. Presenting findings',
        paragraphs: [
          'A research presentation states the question, the method, the findings and their limits.',
          'Visuals should support the spoken argument rather than duplicate it.',
          'Uncertainty should be reported rather than smoothed over.',
          'A reference list allows the audience to check the basis of the claims.',
        ],
      },
    ],
    model: {
      title: 'Model: research cycle',
      formula: 'question + sources + notes + synthesis + presentation',
      symbols: [
        { symbol: 'scope', meaning: 'how much a research question attempts to cover' },
        { symbol: 'abstract', meaning: 'a short summary at the start of a scholarly article' },
        { symbol: 'synthesis', meaning: 'combining findings into a coherent answer' },
      ],
      note: 'Keep a running reference list from the first day. Reconstructing it later is slow and error-prone.',
    },
    process: {
      title: 'Carry out a small research task',
      steps: [
        { label: '1. Narrow the question', text: 'Make it specific and answerable in the time available.' },
        { label: '2. Search systematically', text: 'Use several search terms and record what you find.' },
        { label: '3. Read selectively', text: 'Start with abstracts and conclusions, then read in full.' },
        { label: '4. Take structured notes', text: 'Source, page, summary and your own comment.' },
        { label: '5. Present', text: 'State the answer, the evidence and the limits.' },
      ],
      note: 'Record page numbers while reading. Going back to find them costs more time than noting them.',
    },
    example: {
      title: 'Worked example: research on reading habits',
      steps: [
        { label: '1. Question', text: 'How do upper-secondary students choose what to read in English?' },
        { label: '2. Sources', text: 'Two surveys, one interview study and a library report.' },
        { label: '3. Notes', text: 'Each source summarised in one sentence with its main finding.' },
        { label: '4. Synthesis', text: 'Recommendations matter more than level for voluntary reading.' },
        { label: '5. Presentation', text: 'Findings presented with a clear statement of the sample’s limits.' },
      ],
    },
    misconceptions: [
      { myth: 'A broad topic gives more to write about.', correction: 'A broad topic is hard to answer. Narrow questions produce clearer conclusions.' },
      { myth: 'Taking notes means copying relevant paragraphs.', correction: 'Effective notes summarise and record your own assessment of relevance.' },
      { myth: 'More sources mean better research.', correction: 'Relevant, well-used sources matter more than a long list.' },
      { myth: 'Research must confirm the hypothesis.', correction: 'Research tests a hypothesis, and a negative result is a result.' },
    ],
    exam: [
      'Be able to formulate a narrow research question.',
      'Be able to select relevant sources efficiently.',
      'Be able to take notes with source and page references.',
      'Be able to synthesise findings from several sources.',
      'Be able to present findings with their limitations.',
      'Be able to explain ethical considerations in research.',
    ],
    inquiry: 'Carry out a small research task and present the question, findings and limitations.',
    assessment:
      'You show you have the topic when you can design and complete a small study and report it accurately.',
  },

  'academic-argument-and-style': {
    title: 'Academic argument and style',
    summary:
      'This chapter covers advanced essay construction, precise academic style, hedging and the use of evidence in extended argument.',
    concepts: ['thesis', 'hedging', 'cohesion', 'precision', 'evidence'],
    intro: [
      'Advanced academic writing is judged on clarity of argument and precision of language.',
      'This chapter covers the choices that distinguish a well-argued essay from a merely correct one.',
    ],
    parts: [
      {
        heading: '1. Building the argument',
        paragraphs: [
          'The thesis should make a claim that the essay can actually demonstrate within its length.',
          'Each section should advance the argument rather than repeat the previous point.',
          'Transitions should show the logical relation between sections, not merely announce a new topic.',
          'The conclusion should state what has been established and what remains uncertain.',
        ],
      },
      {
        heading: '2. Precision and hedging',
        paragraphs: [
          'Precise verbs such as argues, demonstrates or suggests distinguish different kinds of support.',
          'Hedging limits a claim to what the evidence allows, which strengthens rather than weakens it.',
          'Overgeneralisation is one of the most common weaknesses in student essays.',
          'Avoiding absolute terms unless they are justified makes the argument more credible.',
        ],
      },
      {
        heading: '3. Using evidence',
        paragraphs: [
          'Evidence should be introduced, quoted accurately and then interpreted.',
          'Long quotations should be shortened to the part that carries the point.',
          'Conflicting evidence should be discussed rather than omitted.',
          'A claim without evidence is an opinion, however plausible it sounds.',
        ],
      },
      {
        heading: '4. Cohesion and style',
        paragraphs: [
          'Cohesion is created by linking words, consistent terminology and clear references.',
          'Nominalisation, turning verbs into nouns, suits formal writing but can make prose abstract.',
          'Varying sentence length keeps the reader engaged and clarifies emphasis.',
          'Editing for concision usually improves academic prose.',
        ],
      },
    ],
    model: {
      title: 'Model: academic claim',
      formula: 'hedged claim + specific evidence + interpretation',
      symbols: [
        { symbol: 'hedging', meaning: 'language that limits a claim to the available evidence' },
        { symbol: 'nominalisation', meaning: 'expressing an action as a noun' },
        { symbol: 'cohesion', meaning: 'how the parts of a text hold together' },
      ],
      note: 'A hedged claim is not a weaker claim. It is a claim that matches its evidence.',
    },
    process: {
      title: 'Revise an academic essay',
      steps: [
        { label: '1. Check the thesis', text: 'Is the claim demonstrable within the essay’s length?' },
        { label: '2. Check the progression', text: 'Does each section advance the argument?' },
        { label: '3. Check the evidence', text: 'Is every claim supported and interpreted?' },
        { label: '4. Check precision', text: 'Are verbs and hedges accurate?' },
        { label: '5. Edit for concision', text: 'Remove repetition and unnecessary abstraction.' },
      ],
      note: 'Read only the topic sentences in order. If they do not form a coherent argument, the essay needs restructuring.',
    },
    example: {
      title: 'Worked example: strengthening a claim',
      steps: [
        { label: '1. Original', text: 'Social media destroys concentration in all young people.' },
        { label: '2. Problem', text: 'The claim is absolute and unsupported by the cited study.' },
        { label: '3. Revision', text: 'Some studies suggest that frequent social media use is associated with reduced focus.' },
        { label: '4. Evidence', text: 'Two studies are cited with their sample limits noted.' },
        { label: '5. Effect', text: 'The claim is now defensible and still worth arguing.' },
      ],
    },
    misconceptions: [
      { myth: 'Hedging makes writing vague.', correction: 'Hedging makes a claim accurate. Vagueness comes from unclear terms.' },
      { myth: 'Complex sentences signal academic ability.', correction: 'Clarity and precision are the markers of advanced writing.' },
      { myth: 'Contradictory evidence should be left out.', correction: 'Addressing it shows the argument has been tested.' },
      { myth: 'Quotations prove a point on their own.', correction: 'Every quotation needs interpretation connecting it to your claim.' },
    ],
    exam: [
      'Be able to write a thesis that can be demonstrated in the essay.',
      'Be able to use hedging accurately.',
      'Be able to introduce and interpret evidence.',
      'Be able to discuss conflicting evidence.',
      'Be able to create cohesion through linking and terminology.',
      'Be able to edit a text for precision and concision.',
    ],
    inquiry: 'Revise a previous essay for precision, hedging and evidence, and explain each change.',
    assessment:
      'You show you have the topic when you can write and revise an essay with a precise, well-supported argument.',
  },

  'english-in-a-globalised-world': {
    title: 'English in a globalised world',
    summary:
      'This chapter covers global Englishes, language policy, digital communication and the cultural politics of a dominant language.',
    concepts: ['global English', 'language policy', 'digital communication', 'identity', 'power'],
    intro: [
      'English is the most widely used second language in the world, which raises questions about access, identity and fairness.',
      'This chapter covers those questions and how they are debated.',
    ],
    parts: [
      {
        heading: '1. Global Englishes',
        paragraphs: [
          'Most users of English are not native speakers, and many use it mainly with other non-native speakers.',
          'New varieties have developed their own norms, vocabulary and literary traditions.',
          'Intelligibility matters more than conformity to one native model in international communication.',
          'Debates about which model to teach have practical consequences for education.',
        ],
      },
      {
        heading: '2. Language and policy',
        paragraphs: [
          'Decisions about language of instruction affect educational outcomes and social mobility.',
          'English-medium education can widen access internationally while disadvantaging local-language speakers.',
          'Research published only in English can exclude knowledge produced elsewhere.',
          'Language policy is shaped by economic interests as much as by educational ones.',
        ],
      },
      {
        heading: '3. Digital communication',
        paragraphs: [
          'Online platforms favour dominant languages through network effects and moderation tools.',
          'Minority languages find new audiences online but also face pressure to switch.',
          'Digital genres have their own norms for brevity, informality and tone.',
          'Machine translation changes how people read across languages but not always how they understand.',
        ],
      },
      {
        heading: '4. Identity and power',
        paragraphs: [
          'Using a global language can be both an opportunity and a threat to local identity.',
          'Accent and fluency are often used, unfairly, as measures of competence.',
          'The prestige of English reflects historical and economic power, not inherent linguistic value.',
          'A critical view asks who gains from a language arrangement, not only how efficient it is.',
        ],
      },
    ],
    model: {
      title: 'Model: language and power',
      formula: 'access + status + institutions + identity',
      symbols: [
        { symbol: 'global English', meaning: 'English used internationally across many varieties' },
        { symbol: 'intelligibility', meaning: 'being understood across speakers and varieties' },
        { symbol: 'network effect', meaning: 'a language becomes more useful as more people use it' },
      ],
      note: 'Efficiency arguments for a global language are real, but they are not the whole question.',
    },
    process: {
      title: 'Argue a language policy question',
      steps: [
        { label: '1. State the question', text: 'For example, whether English should be the working language of an organisation.' },
        { label: '2. Map the interests', text: 'Who gains access, and who carries the cost?' },
        { label: '3. Find evidence', text: 'Which studies or examples show the effects in practice?' },
        { label: '4. Consider alternatives', text: 'Translation, multilingual policy or mixed models.' },
        { label: '5. Conclude', text: 'State a position and the conditions under which it holds.' },
      ],
      note: 'Weigh efficiency against fairness explicitly. Arguments that ignore one of them are incomplete.',
    },
    example: {
      title: 'Worked example: English in international research',
      steps: [
        { label: '1. Question', text: 'Should all academic publishing be in English?' },
        { label: '2. Interests', text: 'Wider readership for authors, but disadvantage for those writing in a second language.' },
        { label: '3. Evidence', text: 'Studies show longer review times and higher rejection rates for non-native writers.' },
        { label: '4. Alternatives', text: 'Bilingual abstracts and support for translation.' },
        { label: '5. Conclusion', text: 'English as a common language is useful, but support measures are needed for fairness.' },
      ],
    },
    misconceptions: [
      { myth: 'A global language removes all communication problems.', correction: 'It lowers some barriers while creating new inequalities and misunderstandings.' },
      { myth: 'Non-native speakers should imitate one native accent.', correction: 'Intelligibility and effective communication matter more than accent conformity.' },
      { myth: 'English is more logical than other languages.', correction: 'No language is inherently more logical. Prestige reflects power, not structure.' },
      { myth: 'Digital media automatically support minority languages.', correction: 'Platforms often favour dominant languages through design and network effects.' },
    ],
    exam: [
      'Be able to describe what global Englishes are.',
      'Be able to discuss language policy with examples.',
      'Be able to analyse the effects of English-medium education.',
      'Be able to describe how digital platforms affect language use.',
      'Be able to explain the relationship between language and power.',
      'Be able to argue a language policy question with evidence.',
    ],
    inquiry: 'Write an argumentative essay on a language policy question, using evidence and addressing counterarguments.',
    assessment:
      'You show you have the topic when you can argue a language question with evidence, nuance and awareness of power.',
  },
};

export const engelska7Chapters = Object.entries(engelska7).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
