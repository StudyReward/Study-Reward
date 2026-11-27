// Engelska – nivå 4 (Gy25).
//
// Four chapters: speaking and discussion, reading longer texts, writing with
// purpose and language, media and influence.

export const engelska4 = {
  'speaking-and-discussion': {
    title: 'Speaking and discussion',
    summary:
      'This chapter covers structured discussion, presenting arguments, responding to counterarguments and adapting speech to an audience.',
    concepts: ['argument', 'counterargument', 'turn-taking', 'audience', 'coherence'],
    intro: [
      'At level 4 you are expected to discuss a topic in some depth rather than exchange short opinions.',
      'This chapter covers how to build an argument in speech and how to respond to opposition.',
    ],
    parts: [
      {
        heading: '1. Building an argument',
        paragraphs: [
          'A spoken argument needs a clear claim and at least one reason that supports it.',
          'Evidence makes the reason credible, and examples make it concrete.',
          'Signposting phrases help listeners follow the structure of what you say.',
          'A short summary at the end makes the point stay with the audience.',
        ],
      },
      {
        heading: '2. Responding to others',
        paragraphs: [
          'Acknowledging the other position before answering makes your response more persuasive.',
          'Conceding a valid point does not weaken your case if the main claim still holds.',
          'Attacking the person rather than the argument is a logical error and usually backfires.',
          'Asking a clarifying question can reveal that the disagreement is smaller than it seemed.',
        ],
      },
      {
        heading: '3. Managing a discussion',
        paragraphs: [
          'Taking turns smoothly requires knowing how to enter a conversation without interrupting rudely.',
          'Summarising what has been said helps a group keep track and move forward.',
          'Bringing in a quiet participant is part of good discussion skills.',
          'Ending with a shared conclusion, even a partial one, gives the discussion a purpose.',
        ],
      },
      {
        heading: '4. Audience and delivery',
        paragraphs: [
          'The amount of background you give depends on what the audience already knows.',
          'Pace and pauses matter more than speed for being understood.',
          'Filler sounds become a problem only when they replace content; occasional fillers are natural.',
          'Checking understanding with the audience prevents a talk from losing its listeners.',
        ],
      },
    ],
    model: {
      title: 'Model: spoken argument',
      formula: 'claim + reason + evidence + response to objection',
      symbols: [
        { symbol: 'signposting', meaning: 'phrases that show the structure of a talk' },
        { symbol: 'concession', meaning: 'admitting that a point on the other side is valid' },
        { symbol: 'coherence', meaning: 'how well the parts of a talk fit together' },
      ],
      note: 'A speaker who names the strongest objection sounds more credible than one who ignores it.',
    },
    process: {
      title: 'Prepare a discussion contribution',
      steps: [
        { label: '1. State the claim', text: 'Write your position in one sentence.' },
        { label: '2. Add reasons', text: 'Choose the two strongest reasons.' },
        { label: '3. Find evidence', text: 'Add a fact, an example or an experience.' },
        { label: '4. Anticipate objections', text: 'Write the strongest counterargument and your reply.' },
        { label: '5. Rehearse aloud', text: 'Practise with signposting phrases and a clear ending.' },
      ],
      note: 'Two strong reasons delivered clearly beat five weak ones listed quickly.',
    },
    example: {
      title: 'Worked example: school start times',
      steps: [
        { label: '1. Claim', text: 'Secondary school should start later in the morning.' },
        { label: '2. Reason', text: 'Teenage sleep patterns shift later, so early starts reduce sleep.' },
        { label: '3. Evidence', text: 'Studies report better attendance in schools with later starts.' },
        { label: '4. Objection', text: 'Some argue bus schedules cannot change; reply that districts can adjust routes.' },
        { label: '5. Summary', text: 'Later starts are a low-cost change with measurable benefits.' },
      ],
    },
    misconceptions: [
      { myth: 'A good discussion means winning the argument.', correction: 'A good discussion tests ideas. Understanding the other side is part of it.' },
      { myth: 'Conceding a point weakens your position.', correction: 'Conceding what is valid makes the rest of your argument more credible.' },
      { myth: 'Speaking faster sounds more fluent.', correction: 'Clear pace and pauses are easier to follow than speed.' },
      { myth: 'Fillers should be eliminated completely.', correction: 'Occasional fillers are natural. Only constant filler sounds unprepared.' },
    ],
    exam: [
      'Be able to present a claim with reasons and evidence.',
      'Be able to respond to a counterargument politely.',
      'Be able to use signposting phrases in a talk.',
      'Be able to summarise a discussion.',
      'Be able to adapt content to an audience.',
      'Be able to enter and leave a discussion appropriately.',
    ],
    inquiry: 'Prepare and deliver a two-minute argument on a current issue, then answer one objection.',
    assessment:
      'You show you have the topic when you can argue a position clearly and respond to objections in speech.',
  },

  'reading-longer-texts': {
    title: 'Reading longer texts',
    summary:
      'This chapter covers how to read longer fiction and non-fiction, follow complex arguments and analyse perspective and tone.',
    concepts: ['structure', 'perspective', 'tone', 'theme', 'inference'],
    intro: [
      'Longer texts require a different approach than short ones. You need to track structure and argument across paragraphs.',
      'This chapter covers how to read for meaning, perspective and tone.',
    ],
    parts: [
      {
        heading: '1. Following structure',
        paragraphs: [
          'Longer texts are built from sections with different functions, such as background, problem and solution.',
          'Topic sentences often state the main idea of a paragraph.',
          'Transitions between sections show how the writer moves from one idea to the next.',
          'A short outline written while reading makes the structure visible.',
        ],
      },
      {
        heading: '2. Perspective and voice',
        paragraphs: [
          'A text can be written from a clear perspective, such as a group, a period or a narrator.',
          'Whose voice is present and whose is missing shapes the picture the text gives.',
          'In fiction, the narrator controls what the reader can know.',
          'Identifying perspective allows critical reading without dismissing the text.',
        ],
      },
      {
        heading: '3. Tone and attitude',
        paragraphs: [
          'Tone is created by word choice, sentence length and what the writer chooses to emphasise.',
          'Irony depends on context and can be easy to miss in a second language.',
          'Emotive language signals attitude but is not evidence in itself.',
          'Separating what the text states from what the reader assumes is essential for accurate reading.',
        ],
      },
      {
        heading: '4. Theme and inference',
        paragraphs: [
          'A theme is an idea the text explores, such as loyalty, power or belonging.',
          'Inference means drawing conclusions that are not stated directly.',
          'Support for an interpretation should always come from the text itself.',
          'Different readings can be valid if each is supported by evidence.',
        ],
      },
    ],
    model: {
      title: 'Model: reading for analysis',
      formula: 'structure + perspective + tone + evidence',
      symbols: [
        { symbol: 'topic sentence', meaning: 'the sentence stating a paragraph’s main idea' },
        { symbol: 'tone', meaning: 'the writer’s attitude as shown in language' },
        { symbol: 'inference', meaning: 'a conclusion drawn but not stated directly' },
      ],
      note: 'Every interpretation should be tied to a quotation or a concrete detail.',
    },
    process: {
      title: 'Analyse a longer text',
      steps: [
        { label: '1. Read for the whole', text: 'Read once without stopping to get the overall picture.' },
        { label: '2. Outline', text: 'Write one line per section describing its function.' },
        { label: '3. Identify perspective', text: 'Whose view is presented, and whose is absent?' },
        { label: '4. Mark evidence', text: 'Highlight quotations that support your interpretation.' },
        { label: '5. Write the analysis', text: 'State the interpretation and support it with evidence.' },
      ],
      note: 'An analysis without quotations is an opinion. Quotations turn it into an argument.',
    },
    example: {
      title: 'Worked example: an opinion article',
      steps: [
        { label: '1. Whole text', text: 'The article argues that cities should ban cars from the centre.' },
        { label: '2. Outline', text: 'Problem, evidence, counterargument, proposal.' },
        { label: '3. Perspective', text: 'Written for residents; business owners are barely mentioned.' },
        { label: '4. Evidence', text: 'Quotes about air quality support the main claim.' },
        { label: '5. Analysis', text: 'The argument is well supported on health but silent on economic effects.' },
      ],
    },
    misconceptions: [
      { myth: 'A longer text always has a single correct interpretation.', correction: 'Several readings can be valid if each is supported by evidence from the text.' },
      { myth: 'Theme and plot are the same thing.', correction: 'Plot is what happens. Theme is the idea the text explores through events.' },
      { myth: 'Irony is obvious to every reader.', correction: 'Irony depends on context and cultural knowledge and is often missed.' },
      { myth: 'Emotive language proves the writer is right.', correction: 'Emotive language shows attitude. It is not evidence for the claim.' },
    ],
    exam: [
      'Be able to outline the structure of a longer text.',
      'Be able to identify the perspective of a text.',
      'Be able to describe the tone of a passage.',
      'Be able to distinguish theme from plot.',
      'Be able to support an interpretation with quotations.',
      'Be able to explain what inference means.',
    ],
    inquiry: 'Analyse a longer article or short story and support your interpretation with three quotations.',
    assessment:
      'You show you have the topic when you can analyse structure, perspective and tone and justify your reading with evidence.',
  },

  'writing-with-purpose': {
    title: 'Writing with purpose',
    summary:
      'This chapter covers planning, drafting and revising formal and informal texts, including emails, reports and argumentative essays.',
    concepts: ['purpose', 'audience', 'paragraphing', 'linking words', 'revision'],
    intro: [
      'Writing improves through planning and revision rather than through a single attempt.',
      'This chapter covers how to match form and style to the purpose of a text.',
    ],
    parts: [
      {
        heading: '1. Purpose and audience',
        paragraphs: [
          'The purpose decides whether a text informs, persuades or entertains.',
          'The audience decides how much background is needed and how formal the language should be.',
          'An email to a teacher and a message to a friend on the same topic need different wording.',
          'Stating the purpose in one sentence before writing keeps the text focused.',
        ],
      },
      {
        heading: '2. Paragraphs and linking',
        paragraphs: [
          'Each paragraph should develop one idea, usually announced by a topic sentence.',
          'Linking words such as however, therefore and in addition show relationships between ideas.',
          'Too many linking words make a text mechanical, so use them where the relationship is unclear.',
          'Pronouns and synonyms create cohesion, but unclear references confuse the reader.',
        ],
      },
      {
        heading: '3. Formal and informal writing',
        paragraphs: [
          'Formal writing avoids contractions, slang and exclamation marks.',
          'Informal writing can use contractions and direct address but should still be readable.',
          'Politeness in formal English often uses indirect forms such as I would be grateful if.',
          'Mixing registers without a reason makes a text feel inconsistent.',
        ],
      },
      {
        heading: '4. Revising',
        paragraphs: [
          'Write a full draft before editing, so that ideas can flow.',
          'Revise in stages: content, structure, language and finally spelling and punctuation.',
          'Reading aloud reveals sentences that are too long or unclear.',
          'Feedback from a reader shows problems the writer has become blind to.',
        ],
      },
    ],
    model: {
      title: 'Model: text structure',
      formula: 'purpose + audience + paragraphing + revision',
      symbols: [
        { symbol: 'topic sentence', meaning: 'a sentence announcing the paragraph’s idea' },
        { symbol: 'cohesion', meaning: 'how sentences and paragraphs hold together' },
        { symbol: 'register', meaning: 'the level of formality of a text' },
      ],
      note: 'A text that is clear to its reader is better than one that impresses its writer.',
    },
    process: {
      title: 'Write an argumentative essay',
      steps: [
        { label: '1. Plan', text: 'Write the claim and three supporting points.' },
        { label: '2. Draft', text: 'Write the whole text without stopping to correct.' },
        { label: '3. Revise content', text: 'Check that each paragraph has one clear idea.' },
        { label: '4. Revise language', text: 'Correct tense, word order and linking.' },
        { label: '5. Proofread', text: 'Check spelling and punctuation line by line.' },
      ],
      note: 'Leave the text for an hour before proofreading. Errors are easier to see in a fresh reading.',
    },
    example: {
      title: 'Worked example: a formal email',
      steps: [
        { label: '1. Purpose', text: 'Ask about availability on a course.' },
        { label: '2. Audience', text: 'An administrator, so formal register is required.' },
        { label: '3. Draft', text: 'Greeting, reason for writing, question and closing.' },
        { label: '4. Revision', text: 'Contractions removed and an indirect request added.' },
        { label: '5. Proofreading', text: 'Names, dates and spelling checked before sending.' },
      ],
    },
    misconceptions: [
      { myth: 'A good text is written correctly the first time.', correction: 'Most texts become good through revision, not in the first draft.' },
      { myth: 'Longer sentences sound more advanced.', correction: 'Clarity matters more than length, and long sentences often lose the reader.' },
      { myth: 'Difficult vocabulary improves writing.', correction: 'Precise vocabulary suited to the purpose is more effective than rare words.' },
      { myth: 'A spell checker replaces proofreading.', correction: 'It does not catch wrong word choice, tense or word order.' },
    ],
    exam: [
      'Be able to plan a text according to purpose and audience.',
      'Be able to organise a text into clear paragraphs.',
      'Be able to use linking words appropriately.',
      'Be able to choose a formal or informal register.',
      'Be able to revise a text in stages.',
      'Be able to proofread and correct your own errors.',
    ],
    inquiry: 'Write a formal email and an informal message about the same topic and compare the choices you made.',
    assessment:
      'You show you have the topic when you can write a coherent text with a suitable register and improve it through revision.',
  },

  'language-media-and-influence': {
    title: 'Language, media and influence',
    summary:
      'This chapter covers how media texts persuade, how to evaluate sources and how language is used to frame issues and shape opinion.',
    concepts: ['framing', 'bias', 'source criticism', 'rhetoric', 'misinformation'],
    intro: [
      'Media texts are written for a purpose, and their language shapes how readers understand an issue.',
      'This chapter covers how to recognise persuasive techniques and evaluate the reliability of sources.',
    ],
    parts: [
      {
        heading: '1. Framing',
        paragraphs: [
          'Framing means choosing which aspects of an issue to highlight and which to leave out.',
          'Word choice frames responsibility, for example describing a group as protesters or rioters.',
          'Headlines frame a story before the reader reaches the first paragraph.',
          'Comparing coverage of the same event in two outlets makes framing visible.',
        ],
      },
      {
        heading: '2. Persuasive techniques',
        paragraphs: [
          'Rhetorical questions involve the reader and suggest an obvious answer.',
          'Statistics can persuade strongly, but they need a clear base and a reliable source.',
          'Appeals to emotion are effective and not automatically invalid, but they are not evidence.',
          'Testimonials and personal stories illustrate a point but do not prove a general claim.',
        ],
      },
      {
        heading: '3. Evaluating sources',
        paragraphs: [
          'Source criticism asks who produced the material, for what purpose and when.',
          'Primary sources are closer to the event than secondary reports about it.',
          'Independent confirmation in several sources is stronger than repetition of one claim.',
          'Images and video can be edited or taken out of context and need the same scrutiny as text.',
        ],
      },
      {
        heading: '4. Misinformation',
        paragraphs: [
          'Misinformation spreads because it triggers emotion and is easy to share.',
          'False claims often mix accurate details with invented ones, which makes them harder to spot.',
          'Checking the original source is the fastest way to verify a viral claim.',
          'Correcting a false claim requires repeating it carefully, since repetition can strengthen it.',
        ],
      },
    ],
    model: {
      title: 'Model: source check',
      formula: 'who + why + when + independent support',
      symbols: [
        { symbol: 'framing', meaning: 'selecting which aspects of an issue to emphasise' },
        { symbol: 'bias', meaning: 'a systematic slant in how information is presented' },
        { symbol: 'primary source', meaning: 'material close to the original event' },
      ],
      note: 'A source can be biased and still useful, as long as you know what the bias is.',
    },
    process: {
      title: 'Evaluate a media claim',
      steps: [
        { label: '1. Identify the claim', text: 'What exactly is being asserted?' },
        { label: '2. Find the origin', text: 'Who published it first, and what is their purpose?' },
        { label: '3. Check the evidence', text: 'Are there data, and do they support the claim?' },
        { label: '4. Look for other sources', text: 'Do independent outlets report the same thing?' },
        { label: '5. Judge', text: 'How reliable is the claim, and what remains uncertain?' },
      ],
      note: 'Ask what the headline leaves out. Omission is one of the most effective forms of bias.',
    },
    example: {
      title: 'Worked example: a viral statistic',
      steps: [
        { label: '1. Claim', text: 'A post says most students never read a full book.' },
        { label: '2. Origin', text: 'The figure comes from a survey of one school with 40 respondents.' },
        { label: '3. Evidence', text: 'The survey question asked about books read in the last month.' },
        { label: '4. Other sources', text: 'National surveys report very different figures.' },
        { label: '5. Judgement', text: 'The claim generalises far beyond what the data support.' },
      ],
    },
    misconceptions: [
      { myth: 'A biased source is worthless.', correction: 'A biased source can still provide facts if you account for its perspective.' },
      { myth: 'Statistics are objective and need no interpretation.', correction: 'Numbers depend on how questions were asked and what base is used.' },
      { myth: 'If many people share a claim, it is probably true.', correction: 'Popularity is not evidence. Misinformation spreads quickly because it is emotional.' },
      { myth: 'Emotional appeals make an argument invalid.', correction: 'Emotion can legitimately support a point, but it cannot replace evidence.' },
    ],
    exam: [
      'Be able to explain what framing means with an example.',
      'Be able to identify three persuasive techniques in a text.',
      'Be able to evaluate a source using origin, purpose and support.',
      'Be able to distinguish primary and secondary sources.',
      'Be able to describe how misinformation spreads.',
      'Be able to assess a media claim and state its limits.',
    ],
    inquiry: 'Compare how two news outlets report the same event and explain the differences in framing.',
    assessment:
      'You show you have the topic when you can evaluate a media claim and explain how language shapes the message.',
  },
};

export const engelska4Chapters = Object.entries(engelska4).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
