// Engelska – nivå 6 (Gy25).
//
// Four chapters: critical reading and sources, research and academic argument,
// literature and perspectives, and language in context.

export const engelska6 = {
  'critical-reading-and-sources': {
    title: 'Critical reading and source evaluation',
    summary:
      'This chapter covers how to read complex texts critically, evaluate scholarly and media sources and distinguish evidence from interpretation.',
    concepts: ['critical reading', 'source reliability', 'evidence', 'bias', 'peer review'],
    intro: [
      'At level 6 you work with longer and more demanding texts, where the quality of the sources matters as much as the language.',
      'This chapter covers how to judge what a text can legitimately be used to support.',
    ],
    parts: [
      {
        heading: '1. Critical reading',
        paragraphs: [
          'Critical reading means testing the reasoning of a text, not merely understanding it.',
          'You ask what the author assumes, what is left out and what would count as counter-evidence.',
          'Reconstructing the argument in your own words reveals gaps that reading alone can hide.',
          'Agreement is not required for understanding; a text can be analysed on its own terms.',
        ],
      },
      {
        heading: '2. Types of sources',
        paragraphs: [
          'Scholarly articles are usually peer reviewed, which means other researchers have assessed the method.',
          'Journalism is written for a general audience and often simplifies or selects evidence.',
          'Primary sources are closest to the event; secondary sources interpret and summarise.',
          'Interest groups and companies publish material for a purpose, which shapes what they report.',
        ],
      },
      {
        heading: '3. Evidence and interpretation',
        paragraphs: [
          'Data do not interpret themselves; the choice of measure and comparison shapes the conclusion.',
          'Correlation is not causation, and a third factor may explain both variables.',
          'A single study is weak support for a general claim, while a systematic review carries more weight.',
          'The strength of a claim should match the strength of the evidence behind it.',
        ],
      },
      {
        heading: '4. Bias and reliability',
        paragraphs: [
          'Bias is a systematic slant, not necessarily deliberate dishonesty.',
          'A biased source can still supply facts, provided its perspective is accounted for.',
          'Reliability depends on method, transparency and independent confirmation.',
          'Citing a source you have not read, or misrepresenting it, undermines your own credibility.',
        ],
      },
    ],
    model: {
      title: 'Model: source evaluation',
      formula: 'author + method + purpose + independent support',
      symbols: [
        { symbol: 'peer review', meaning: 'assessment of research by other specialists' },
        { symbol: 'primary source', meaning: 'material closest to the original event' },
        { symbol: 'systematic review', meaning: 'a study that summarises research on one question' },
      ],
      note: 'Ask what a source can support, not only whether it is trustworthy in general.',
    },
    process: {
      title: 'Evaluate a source for an essay',
      steps: [
        { label: '1. Identify the author', text: 'What expertise and institutional position do they have?' },
        { label: '2. Check the method', text: 'How was the data collected, and what are its limits?' },
        { label: '3. Establish the purpose', text: 'Who is the intended audience, and why publish this?' },
        { label: '4. Look for confirmation', text: 'Do independent sources report the same finding?' },
        { label: '5. Decide its use', text: 'What claim can this source legitimately support in your text?' },
      ],
      note: 'A weak source can still be useful as an example of a position, but not as proof of a fact.',
    },
    example: {
      title: 'Worked example: evaluating a study on reading',
      steps: [
        { label: '1. Author', text: 'Written by researchers at a university department of education.' },
        { label: '2. Method', text: 'Survey of 300 students in one region, self-reported reading habits.' },
        { label: '3. Purpose', text: 'Published in a peer-reviewed journal aimed at teachers.' },
        { label: '4. Confirmation', text: 'Similar patterns appear in two national surveys.' },
        { label: '5. Use', text: 'Supports a regional claim, but not a statement about all students.' },
      ],
    },
    misconceptions: [
      { myth: 'A published source is reliable by definition.', correction: 'Publication varies in rigour. Peer review and method must be checked.' },
      { myth: 'Bias makes a source useless.', correction: 'Bias limits what the source can prove, but it can still provide information.' },
      { myth: 'Correlation in data proves causation.', correction: 'A third factor may explain the relationship, or the direction may be reversed.' },
      { myth: 'One strong study settles a question.', correction: 'A single study is one piece of evidence, not a conclusion.' },
    ],
    exam: [
      'Be able to reconstruct a complex argument in your own words.',
      'Be able to distinguish primary and secondary sources.',
      'Be able to evaluate a source using author, method and purpose.',
      'Be able to explain the difference between correlation and causation.',
      'Be able to judge what a source can legitimately support.',
      'Be able to identify unstated assumptions in a text.',
    ],
    inquiry: 'Evaluate three sources on the same question and justify which you would rely on and why.',
    assessment:
      'You show you have the topic when you can judge sources by method and purpose and use them accurately.',
  },

  'research-and-academic-argument': {
    title: 'Research and academic argument',
    summary:
      'This chapter covers formulating research questions, building an argument from sources, structuring extended essays and referencing correctly.',
    concepts: ['research question', 'thesis', 'synthesis', 'referencing', 'counterargument'],
    intro: [
      'An academic argument is built from sources, but the argument itself must be yours.',
      'This chapter covers how to move from a question to a supported conclusion.',
    ],
    parts: [
      {
        heading: '1. Research questions',
        paragraphs: [
          'A research question should be narrow enough to answer within the scope of the task.',
          'Questions that can be answered yes or no often need reformulating to invite analysis.',
          'The question determines which sources are relevant and how the essay is structured.',
          'A question that cannot be answered with available evidence should be adjusted early.',
        ],
      },
      {
        heading: '2. Synthesis',
        paragraphs: [
          'Synthesis means combining sources to build a position rather than summarising them one by one.',
          'Sources that disagree are an opportunity to show how the disagreement can be explained.',
          'Grouping sources by theme rather than by author produces a stronger structure.',
          'Your own voice should be visible: sources support your argument, they do not replace it.',
        ],
      },
      {
        heading: '3. Structure of an extended essay',
        paragraphs: [
          'The introduction states the question, the thesis and the approach.',
          'Body sections each develop one part of the argument with evidence and analysis.',
          'A counterargument section demonstrates that the thesis has been tested rather than assumed.',
          'The conclusion answers the research question and states the limits of the answer.',
        ],
      },
      {
        heading: '4. Referencing',
        paragraphs: [
          'Consistent referencing allows a reader to verify every claim you make.',
          'Quotations should be integrated grammatically and explained.',
          'Paraphrasing still requires a reference, since the idea belongs to the source.',
          'A reference list contains only works actually cited in the text.',
        ],
      },
    ],
    model: {
      title: 'Model: argument from sources',
      formula: 'question + thesis + synthesised evidence + counterargument + conclusion',
      symbols: [
        { symbol: 'synthesis', meaning: 'combining sources into a single line of argument' },
        { symbol: 'counterargument', meaning: 'an opposing position that the essay addresses' },
        { symbol: 'reference', meaning: 'information allowing a reader to locate a source' },
      ],
      note: 'An essay that lists what each source says is a summary. An essay that uses them to argue is analysis.',
    },
    process: {
      title: 'Plan a research-based essay',
      steps: [
        { label: '1. Narrow the question', text: 'Make it specific enough to answer in the given length.' },
        { label: '2. Gather sources', text: 'Choose a mix of scholarly and primary material.' },
        { label: '3. Group by theme', text: 'Organise notes under the points of your argument.' },
        { label: '4. Draft the thesis', text: 'State the position the evidence supports.' },
        { label: '5. Build in the counterargument', text: 'Address the strongest objection and answer it.' },
      ],
      note: 'If every source agrees with you, look for the strongest opposing view before writing.',
    },
    example: {
      title: 'Worked example: a question about remote work',
      steps: [
        { label: '1. Question', text: 'How does remote work affect collaboration in small teams?' },
        { label: '2. Sources', text: 'Two workplace studies, one company report and interviews.' },
        { label: '3. Synthesis', text: 'Studies agree on focus benefits but differ on informal learning.' },
        { label: '4. Counterargument', text: 'Company reports claim no loss of collaboration; method is questioned.' },
        { label: '5. Conclusion', text: 'Effects depend on task type and on deliberate team practices.' },
      ],
    },
    misconceptions: [
      { myth: 'More sources always make a stronger essay.', correction: 'Relevant, well-used sources matter more than quantity.' },
      { myth: 'A thesis can be decided before reading.', correction: 'The thesis should develop from the evidence, even if you begin with a hypothesis.' },
      { myth: 'Summarising each source in turn is synthesis.', correction: 'Synthesis combines sources around your own argument.' },
      { myth: 'Paraphrased material needs no reference.', correction: 'Ideas require citation regardless of wording.' },
    ],
    exam: [
      'Be able to formulate a narrow research question.',
      'Be able to write a thesis supported by sources.',
      'Be able to synthesise sources by theme.',
      'Be able to address a counterargument in an essay.',
      'Be able to reference quotations and paraphrases correctly.',
      'Be able to state the limits of a conclusion.',
    ],
    inquiry: 'Write an extended essay section that synthesises three sources and answers one objection.',
    assessment:
      'You show you have the topic when you can build an argument from sources and reference them accurately.',
  },

  'literature-and-perspectives': {
    title: 'Literature and perspectives',
    summary:
      'This chapter covers literary analysis across genres and periods, postcolonial and gender perspectives and the relationship between literature and society.',
    concepts: ['genre', 'literary period', 'postcolonial', 'perspective', 'intertextuality'],
    intro: [
      'Literature can be read as aesthetic form and as a response to the society that produced it.',
      'This chapter covers analytical approaches that connect text, context and reader.',
    ],
    parts: [
      {
        heading: '1. Genre and form',
        paragraphs: [
          'Genre conventions shape what a reader expects and how a text is interpreted.',
          'Poetry works through line breaks, rhythm and compression of meaning.',
          'Drama communicates through dialogue and stage directions as well as action.',
          'Texts often mix genres, which is itself a meaningful choice.',
        ],
      },
      {
        heading: '2. Period and context',
        paragraphs: [
          'Literary periods are useful generalisations, not precise descriptions of every writer.',
          'Historical context explains references that a contemporary reader might miss.',
          'Writers respond to earlier writers, sometimes by imitation and sometimes by rejection.',
          'Reading a text against its context can reveal tensions the text does not state openly.',
        ],
      },
      {
        heading: '3. Postcolonial and gender perspectives',
        paragraphs: [
          'Postcolonial criticism examines how literature represents empire, language and identity.',
          'Writers from former colonies often rewrite canonical texts to give voice to the colonised.',
          'Gender perspectives ask how texts construct and challenge ideas about masculinity and femininity.',
          'A theoretical perspective is a lens, and different lenses reveal different aspects of the same text.',
        ],
      },
      {
        heading: '4. Literature and society',
        paragraphs: [
          'Literature can reinforce or question the values of its time.',
          'Reading practices differ between periods, which affects how texts were understood.',
          'Adaptation and translation change a text’s meaning for new audiences.',
          'Interpretation should be argued with evidence, not asserted as personal taste.',
        ],
      },
    ],
    model: {
      title: 'Model: contextual analysis',
      formula: 'text + context + perspective + evidence',
      symbols: [
        { symbol: 'genre', meaning: 'a category of texts with shared conventions' },
        { symbol: 'intertextuality', meaning: 'references between texts' },
        { symbol: 'lens', meaning: 'a theoretical perspective used to read a text' },
      ],
      note: 'Context should illuminate the text, not replace the reading of it.',
    },
    process: {
      title: 'Write a literary analysis',
      steps: [
        { label: '1. Choose the focus', text: 'Form, theme, perspective or context?' },
        { label: '2. Read closely', text: 'Select passages that carry the pattern you want to discuss.' },
        { label: '3. Place in context', text: 'What does the period or the writer’s situation explain?' },
        { label: '4. Apply a perspective', text: 'Use one lens consistently rather than several at once.' },
        { label: '5. Argue the reading', text: 'Support the interpretation with quotations and reasoning.' },
      ],
      note: 'One lens applied consistently produces a clearer analysis than several mentioned briefly.',
    },
    example: {
      title: 'Worked example: a postcolonial reading',
      steps: [
        { label: '1. Focus', text: 'How language and naming work in a novel about Empire.' },
        { label: '2. Close reading', text: 'The narrator switches between two languages in moments of conflict.' },
        { label: '3. Context', text: 'The novel was written during a movement for independence.' },
        { label: '4. Perspective', text: 'Code-switching can be read as resistance to a single imposed language.' },
        { label: '5. Argument', text: 'The novel makes language itself a site of political struggle.' },
      ],
    },
    misconceptions: [
      { myth: 'A literary text has one correct meaning.', correction: 'Several readings can be valid if they are supported by evidence from the text.' },
      { myth: 'Context explains everything about a text.', correction: 'Context illuminates the text but does not replace close reading.' },
      { myth: 'Literary periods describe every writer of the time.', correction: 'They are useful generalisations, not precise descriptions.' },
      { myth: 'Theory is separate from reading.', correction: 'A perspective is a tool for reading more attentively.' },
    ],
    exam: [
      'Be able to analyse how genre conventions shape meaning.',
      'Be able to relate a text to its historical context.',
      'Be able to explain a postcolonial reading with evidence.',
      'Be able to discuss how a text constructs gender.',
      'Be able to compare two readings of the same passage.',
      'Be able to argue an interpretation with quotations.',
    ],
    inquiry: 'Analyse a literary text from one perspective and support your reading with three quotations.',
    assessment:
      'You show you have the topic when you can argue an interpretation that connects close reading with perspective.',
  },

  'language-in-context': {
    title: 'Language in context',
    summary:
      'This chapter covers sociolinguistic variation, language change, multilingualism and the relationship between language, power and identity.',
    concepts: ['sociolect', 'language change', 'multilingualism', 'standardisation', 'power'],
    intro: [
      'Language varies according to who is speaking, to whom and in what situation.',
      'This chapter covers how that variation relates to society, identity and power.',
    ],
    parts: [
      {
        heading: '1. Variation',
        paragraphs: [
          'Regional accent and dialect signal where a speaker comes from.',
          'Sociolect signals social group and is often linked to education and class.',
          'Register changes with situation, and speakers switch between them constantly.',
          'Variation is systematic, not random, and follows observable patterns.',
        ],
      },
      {
        heading: '2. Language change',
        paragraphs: [
          'Languages change through contact, technology and generational use.',
          'Loanwords are a normal result of cultural contact rather than a sign of decline.',
          'Standardisation is a political process that elevates one variety above others.',
          'Prescriptive complaints about change have existed in every century.',
        ],
      },
      {
        heading: '3. Multilingualism',
        paragraphs: [
          'Most of the world’s population uses more than one language regularly.',
          'Code-switching is rule-governed and serves social functions.',
          'Language loss often follows from policy and unequal status rather than from lack of usefulness.',
          'Education systems can either support or suppress home languages.',
        ],
      },
      {
        heading: '4. Language and power',
        paragraphs: [
          'The variety used in institutions carries prestige and affects access to opportunities.',
          'Language can be used to include or exclude, which makes it a question of power.',
          'Naming and labelling shape how groups are perceived in public debate.',
          'Linguistic prejudice is usually about social attitudes rather than linguistic facts.',
        ],
      },
    ],
    model: {
      title: 'Model: language variation',
      formula: 'speaker + situation + variety + effect',
      symbols: [
        { symbol: 'sociolect', meaning: 'a variety associated with a social group' },
        { symbol: 'standardisation', meaning: 'the process of elevating one variety as standard' },
        { symbol: 'code-switching', meaning: 'alternating between languages or varieties' },
      ],
      note: 'Variation is not error. Judgements about correctness usually reflect social hierarchy.',
    },
    process: {
      title: 'Analyse language in a context',
      steps: [
        { label: '1. Identify the speakers', text: 'Who is speaking to whom, and in what role?' },
        { label: '2. Note the variety', text: 'Which accent, dialect or register is used?' },
        { label: '3. Describe the effect', text: 'What does the choice signal about identity or relationship?' },
        { label: '4. Consider power', text: 'Who has prestige here, and who is judged?' },
        { label: '5. Conclude', text: 'What does the example show about language and society?' },
      ],
      note: 'Describe before you evaluate. Judgements about language are usually social, not linguistic.',
    },
    example: {
      title: 'Worked example: accent in a job interview',
      steps: [
        { label: '1. Speakers', text: 'An applicant and an interviewer in a formal setting.' },
        { label: '2. Variety', text: 'The applicant shifts towards a more standard pronunciation.' },
        { label: '3. Effect', text: 'The shift signals awareness of the expectations of the situation.' },
        { label: '4. Power', text: 'Standard pronunciation carries prestige in hiring contexts.' },
        { label: '5. Conclusion', text: 'Accent evaluation reflects social hierarchy rather than communicative ability.' },
      ],
    },
    misconceptions: [
      { myth: 'Some varieties of a language are simply incorrect.', correction: 'Varieties follow their own systematic rules. Judgements of correctness are social.' },
      { myth: 'Language change means decline.', correction: 'Change is constant and has been criticised in every period without leading to decay.' },
      { myth: 'Multilingualism confuses learners.', correction: 'Multilingualism is normal and brings cognitive and social advantages when supported.' },
      { myth: 'Standard language is naturally superior.', correction: 'Standardisation is a historical and political process, not a linguistic necessity.' },
    ],
    exam: [
      'Be able to explain the difference between accent, dialect and register.',
      'Be able to give examples of language change.',
      'Be able to explain what code-switching involves.',
      'Be able to describe how standardisation happens.',
      'Be able to discuss the relationship between language and power.',
      'Be able to analyse a language example in its social context.',
    ],
    inquiry: 'Collect three examples of language variation from your surroundings and analyse what they signal.',
    assessment:
      'You show you have the topic when you can analyse language variation in context and discuss its social meaning.',
  },
};

export const engelska6Chapters = Object.entries(engelska6).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
