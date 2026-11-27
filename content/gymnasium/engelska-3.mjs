// Engelska – nivå 3 (Gy25).
//
// Four chapters: everyday communication, reading and vocabulary, grammar in use
// and culture and society.

export const engelska3 = {
  'everyday-communication': {
    title: 'Everyday communication',
    summary:
      'This chapter covers how to hold a conversation about everyday topics, express opinions politely and adapt your language to different situations.',
    concepts: ['small talk', 'turn-taking', 'register', 'politeness', 'repair strategy'],
    intro: [
      'At level 3 you are expected to keep a conversation going, not just answer single questions.',
      'This chapter focuses on the phrases and strategies that make everyday conversation flow.',
    ],
    parts: [
      {
        heading: '1. Starting and keeping a conversation',
        paragraphs: [
          'Small talk usually begins with a safe topic such as weather, travel or weekend plans.',
          'Open questions beginning with how or why invite longer answers than yes or no questions.',
          'Showing interest with short responses signals that you are listening and want the speaker to continue.',
          'Ending a conversation politely is a skill in itself and usually needs a short closing phrase.',
        ],
      },
      {
        heading: '2. Expressing opinions',
        paragraphs: [
          'Opinions can be softened with phrases such as I think or it seems to me, which leave room for other views.',
          'Strong opinions are expressed with adverbs such as really or absolutely, but overusing them sounds aggressive.',
          'Agreeing partly is often more accurate than agreeing completely, and it keeps the discussion open.',
          'Disagreeing politely usually starts with a short acknowledgement before the counterpoint.',
        ],
      },
      {
        heading: '3. Register and politeness',
        paragraphs: [
          'Register means the level of formality you choose, and it depends on who you are talking to.',
          'Indirect requests are common in English and often use could or would rather than direct commands.',
          'Contractions are normal in speech and informal writing but usually avoided in formal texts.',
          'Titles and first names follow conventions that vary between countries and situations.',
        ],
      },
      {
        heading: '4. Repair strategies',
        paragraphs: [
          'Asking someone to repeat or slow down is a normal part of communication, not a failure.',
          'Paraphrasing what you mean when you lack a word keeps the conversation moving.',
          'Checking that you have understood prevents small misunderstandings from growing.',
          'Self-correction is expected in speech and rarely disturbs the listener.',
        ],
      },
    ],
    model: {
      title: 'Model: a conversation move',
      formula: 'listen + respond + add + invite',
      symbols: [
        { symbol: 'register', meaning: 'the level of formality chosen for a situation' },
        { symbol: 'hedging', meaning: 'softening a statement to leave room for other views' },
        { symbol: 'repair', meaning: 'fixing a misunderstanding during a conversation' },
      ],
      note: 'A conversation is built from turns. Responding and then adding something of your own keeps it alive.',
    },
    process: {
      title: 'Practise a conversation topic',
      steps: [
        { label: '1. Choose a topic', text: 'Pick something you can talk about for two minutes.' },
        { label: '2. Collect phrases', text: 'Write down openers, opinion phrases and closing lines.' },
        { label: '3. Prepare questions', text: 'Write three open questions you could ask.' },
        { label: '4. Role-play', text: 'Hold the conversation aloud with a partner.' },
        { label: '5. Review', text: 'Note which phrases felt unnatural and practise them again.' },
      ],
      note: 'Record yourself once. Hearing your own rhythm reveals more than reading the phrases again.',
    },
    example: {
      title: 'Worked example: talking about a weekend',
      steps: [
        { label: '1. Opener', text: 'How was your weekend? Did you do anything special?' },
        { label: '2. Answer', text: 'It was good, thanks. I went hiking with a friend.' },
        { label: '3. Add detail', text: 'The weather was perfect, although the last part was steep.' },
        { label: '4. Invite', text: 'Have you been up there yourself?' },
        { label: '5. Close', text: 'Anyway, I should get going. Good talking to you.' },
      ],
    },
    misconceptions: [
      { myth: 'Fluency means speaking without any mistakes.', correction: 'Fluency means keeping communication going. Small errors rarely block understanding.' },
      { myth: 'Direct requests are always polite enough.', correction: 'English often uses indirect forms such as could you, especially with strangers.' },
      { myth: 'You should avoid saying you do not understand.', correction: 'Asking for repetition is a normal strategy that keeps the conversation working.' },
      { myth: 'Formal and informal English are interchangeable.', correction: 'Register affects how you are perceived, so it must match the situation.' },
    ],
    exam: [
      'Be able to open, maintain and close a short conversation.',
      'Be able to express an opinion with hedging phrases.',
      'Be able to disagree politely and give a reason.',
      'Be able to choose an appropriate register for a situation.',
      'Be able to ask for repetition and paraphrase.',
      'Be able to use open questions to develop a topic.',
    ],
    inquiry: 'Record a two-minute conversation about a topic of your choice and note three phrases you want to improve.',
    assessment:
      'You show you have the topic when you can hold a conversation with clear turns, suitable register and repair strategies.',
  },

  'reading-and-vocabulary': {
    title: 'Reading and vocabulary',
    summary:
      'This chapter covers reading strategies for different text types, how to build vocabulary in context and how to work out meaning from clues.',
    concepts: ['skimming', 'scanning', 'context clue', 'collocation', 'inference'],
    intro: [
      'Reading in English does not require understanding every word. Strategy matters more than vocabulary size.',
      'This chapter shows how to read efficiently and how to learn words so they stay.',
    ],
    parts: [
      {
        heading: '1. Reading strategies',
        paragraphs: [
          'Skimming gives an overview of the text before detailed reading.',
          'Scanning means looking for specific information such as a date or a name.',
          'Reading a text twice, once for the main idea and once for detail, improves comprehension.',
          'Stopping at every unknown word breaks the flow and hides the overall meaning.',
        ],
      },
      {
        heading: '2. Working out meaning',
        paragraphs: [
          'Context clues include definitions, examples and contrasts built into the sentence.',
          'Word formation helps: prefixes and suffixes often reveal meaning and word class.',
          'Cognates can help, but false friends look similar while meaning something different.',
          'Guessing from context is a skill that improves with practice and is faster than a dictionary.',
        ],
      },
      {
        heading: '3. Building vocabulary',
        paragraphs: [
          'Words are remembered better when learned in phrases rather than as single items.',
          'Collocations are words that habitually appear together, and they make language sound natural.',
          'Spaced repetition over several days works better than one long session.',
          'Using a new word in your own sentence is the fastest way to make it active.',
        ],
      },
      {
        heading: '4. Text types',
        paragraphs: [
          'Narrative texts tell a story and often mix past tenses with dialogue.',
          'Informative texts are organised around facts and often use headings and lists.',
          'Argumentative texts present a position, reasons and often a counterargument.',
          'Digital texts such as posts and comments are shorter and more informal in tone.',
        ],
      },
    ],
    model: {
      title: 'Model: reading in three passes',
      formula: 'overview → detail → summary in your own words',
      symbols: [
        { symbol: 'skimming', meaning: 'reading quickly for the main idea' },
        { symbol: 'scanning', meaning: 'searching for specific information' },
        { symbol: 'collocation', meaning: 'words that habitually occur together' },
      ],
      note: 'If you can summarise the text in your own words, you have understood it better than if you only recognised the words.',
    },
    process: {
      title: 'Read an unknown text',
      steps: [
        { label: '1. Read the title', text: 'Predict what the text is about.' },
        { label: '2. Skim', text: 'Read the first and last sentence of each paragraph.' },
        { label: '3. Read for detail', text: 'Read fully and mark key words.' },
        { label: '4. Summarise', text: 'Write the main idea in two sentences of your own.' },
        { label: '5. Check vocabulary', text: 'Look up only the words that block understanding.' },
      ],
      note: 'Look words up after reading, not during. The meaning often becomes clear from the paragraph.',
    },
    example: {
      title: 'Worked example: a film review',
      steps: [
        { label: '1. Title', text: 'The title suggests a review of a new film.' },
        { label: '2. Skim', text: 'The first paragraph summarises the plot, the last gives the verdict.' },
        { label: '3. Detail', text: 'Key words include predictable and outstanding performance.' },
        { label: '4. Summary', text: 'The acting is strong but the plot is weak.' },
        { label: '5. Vocabulary', text: 'The word predictable is understood from the contrast with original.' },
      ],
    },
    misconceptions: [
      { myth: 'You must understand every word to understand a text.', correction: 'Key words and context usually carry the main meaning.' },
      { myth: 'A dictionary should be used for every unknown word.', correction: 'Constant lookups break the reading flow and slow progress.' },
      { myth: 'Words learned from lists stay in memory.', correction: 'Words used in phrases and sentences are remembered far better.' },
      { myth: 'Words that look similar always mean the same thing.', correction: 'False friends look alike but differ in meaning between languages.' },
    ],
    exam: [
      'Be able to skim and scan a text for different purposes.',
      'Be able to identify the main idea of a paragraph.',
      'Be able to use context clues to work out meaning.',
      'Be able to explain what a collocation is.',
      'Be able to tell narrative and argumentative texts apart.',
      'Be able to summarise a text in your own words.',
    ],
    inquiry: 'Read a short article and write a three-sentence summary plus five new words in context.',
    assessment:
      'You show you have the topic when you can summarise a text and explain how you worked out unfamiliar words.',
  },

  'grammar-in-use': {
    title: 'Grammar in use',
    summary:
      'This chapter covers tenses, word order, articles, prepositions and the structures that most often cause problems for learners.',
    concepts: ['tense', 'word order', 'article', 'preposition', 'aspect'],
    intro: [
      'Grammar is what makes a sentence mean exactly what you intend. Small form errors can change the meaning.',
      'This chapter focuses on the structures learners most often get wrong at this level.',
    ],
    parts: [
      {
        heading: '1. Tenses and aspect',
        paragraphs: [
          'English distinguishes simple and continuous forms, which describe habits and ongoing actions differently.',
          'The present perfect connects a past action to the present, which many languages express differently.',
          'Past simple is used for finished actions at a known time, while past continuous sets the scene.',
          'Tense choice depends on meaning, not only on time expressions in the sentence.',
        ],
      },
      {
        heading: '2. Word order',
        paragraphs: [
          'English statements normally follow subject, verb and object order.',
          'Questions usually invert the subject and the auxiliary verb.',
          'Adverbs of frequency sit before the main verb but after the verb to be.',
          'Long adverbial phrases can move to the front, but the basic order stays the same.',
        ],
      },
      {
        heading: '3. Articles and quantifiers',
        paragraphs: [
          'The definite article is used for something already known to the reader or listener.',
          'The indefinite article introduces something for the first time or one of a group.',
          'Countable and uncountable nouns take different quantifiers, such as many and much.',
          'Languages without articles often cause learners to omit or overuse them in English.',
        ],
      },
      {
        heading: '4. Prepositions and verb patterns',
        paragraphs: [
          'Prepositions rarely follow logic and must be learned with the word they accompany.',
          'Some verbs take a gerund, others an infinitive, and some allow both with different meanings.',
          'Phrasal verbs change meaning with the particle and are best learned as whole units.',
          'Dependent prepositions, such as interested in or good at, are frequent exam points.',
        ],
      },
    ],
    model: {
      title: 'Model: sentence building',
      formula: 'subject + auxiliary + verb + object + adverbial',
      symbols: [
        { symbol: 'aspect', meaning: 'whether an action is simple or continuous' },
        { symbol: 'quantifier', meaning: 'a word showing amount, such as many or much' },
        { symbol: 'phrasal verb', meaning: 'a verb plus a particle with a new meaning' },
      ],
      note: 'Check tense, then auxiliary, then word order. Most sentence errors are found in that order.',
    },
    process: {
      title: 'Check a sentence',
      steps: [
        { label: '1. Find the verb', text: 'Which tense and aspect does the meaning require?' },
        { label: '2. Check the auxiliary', text: 'Is the helping verb present and correctly formed?' },
        { label: '3. Check order', text: 'Is it a statement, question or subordinate clause?' },
        { label: '4. Check nouns', text: 'Are articles and quantifiers correct?' },
        { label: '5. Read aloud', text: 'Does the sentence sound natural and mean what you intended?' },
      ],
      note: 'Read your text once for tenses only. A single focus catches more errors than checking everything at once.',
    },
    example: {
      title: 'Worked example: correcting a sentence',
      steps: [
        { label: '1. Original', text: 'I am living here since three years and I have went to school here.' },
        { label: '2. Tense', text: 'Since three years signals a state continuing to now, so present perfect is needed.' },
        { label: '3. Form', text: 'The past participle of go is gone, not went.' },
        { label: '4. Preposition', text: 'For is used with a length of time, since with a starting point.' },
        { label: '5. Corrected', text: 'I have lived here for three years and I have gone to school here.' },
      ],
    },
    misconceptions: [
      { myth: 'The present perfect and past simple can always replace each other.', correction: 'They signal different relationships to the present and are not interchangeable.' },
      { myth: 'Articles can be omitted without changing meaning.', correction: 'Missing articles often change meaning or make a text unclear.' },
      { myth: 'Prepositions follow fixed logic.', correction: 'They belong to specific words and patterns and must be learned in context.' },
      { myth: 'Grammar matters only in writing.', correction: 'Grammar shapes meaning in speech as well and affects how clear you are.' },
    ],
    exam: [
      'Be able to choose between simple and continuous forms.',
      'Be able to use the present perfect correctly.',
      'Be able to form questions with the right word order.',
      'Be able to use articles with countable and uncountable nouns.',
      'Be able to use common dependent prepositions.',
      'Be able to correct tense and word order errors in a text.',
    ],
    inquiry: 'Write ten sentences about your week and check each one for tense, articles and word order.',
    assessment:
      'You show you have the topic when you can build sentences with correct tense, form and word order.',
  },

  'culture-and-society': {
    title: 'Culture and society',
    summary:
      'This chapter covers cultural norms in English-speaking countries, how language reflects society and how to discuss cultural differences without stereotyping.',
    concepts: ['cultural norm', 'stereotype', 'diversity', 'identity', 'intercultural competence'],
    intro: [
      'Language and culture are connected. Phrases and politeness patterns reflect how people expect to be treated.',
      'This chapter covers how to discuss cultural differences accurately and respectfully.',
    ],
    parts: [
      {
        heading: '1. Culture and norms',
        paragraphs: [
          'Culture includes values, norms, traditions and ways of interacting, not only food and festivals.',
          'Norms are unwritten rules that people follow without noticing, such as how close to stand or how directly to disagree.',
          'Culture is not uniform within a country. Region, generation and background create variation.',
          'Cultures change over time through migration, media and technology.',
        ],
      },
      {
        heading: '2. English-speaking societies',
        paragraphs: [
          'English is spoken as a first language in many countries and as a lingua franca in many more.',
          'British, American, Australian and other varieties differ in vocabulary, spelling and pronunciation.',
          'Social conventions such as small talk and tipping vary widely between English-speaking countries.',
          'Assuming one single English-speaking culture leads to inaccurate generalisations.',
        ],
      },
      {
        heading: '3. Language and identity',
        paragraphs: [
          'Accent and dialect can signal region, class or generation and are tied to identity.',
          'Code-switching between varieties is a normal part of multilingual life.',
          'Language can be used to include or exclude, which makes it a question of power as well as communication.',
          'Judging a variety as incorrect usually reflects social attitudes rather than linguistic facts.',
        ],
      },
      {
        heading: '4. Intercultural communication',
        paragraphs: [
          'Intercultural competence means communicating respectfully with people who have different experiences.',
          'Open questions work better than assumptions about what someone must think.',
          'Stereotypes simplify and can create false expectations about individuals.',
          'Showing interest often matters more than perfect grammar in a first meeting.',
        ],
      },
    ],
    model: {
      title: 'Model: intercultural encounter',
      formula: 'knowledge + curiosity + respect + reflection',
      symbols: [
        { symbol: 'norm', meaning: 'an unwritten rule for behaviour' },
        { symbol: 'stereotype', meaning: 'a simplified belief about a group' },
        { symbol: 'lingua franca', meaning: 'a language used between speakers of different first languages' },
      ],
      note: 'Cultural knowledge is a starting point, never a prediction about an individual person.',
    },
    process: {
      title: 'Compare two cultural practices',
      steps: [
        { label: '1. Choose a practice', text: 'For example greetings, meal times or school traditions.' },
        { label: '2. Describe both', text: 'Describe each without ranking them.' },
        { label: '3. Look for reasons', text: 'What historical or social factors might explain the difference?' },
        { label: '4. Note variation', text: 'Record differences within each group as well.' },
        { label: '5. Reflect', text: 'What did you learn about your own expectations?' },
      ],
      note: 'Comparisons should describe differences rather than rank cultures as better or worse.',
    },
    example: {
      title: 'Worked example: greetings at school',
      steps: [
        { label: '1. Practice', text: 'How students and teachers greet each other.' },
        { label: '2. Description', text: 'Some schools use titles, others first names.' },
        { label: '3. Reasons', text: 'Tradition and attitudes to authority shape the choice.' },
        { label: '4. Variation', text: 'Practices differ between schools and between individual teachers.' },
        { label: '5. Reflection', text: 'The student notices assumptions about how adults should be addressed.' },
      ],
    },
    misconceptions: [
      { myth: 'Everyone in a country shares the same culture.', correction: 'Culture varies with region, generation, background and personal experience.' },
      { myth: 'There is one correct variety of English.', correction: 'Several standard varieties exist, and all are valid within their contexts.' },
      { myth: 'Cultural knowledge tells you how a person will behave.', correction: 'It gives context, not predictions about individuals.' },
      { myth: 'Stereotypes are always completely false.', correction: 'They are simplifications that become misleading when applied to individuals.' },
    ],
    exam: [
      'Be able to explain what culture includes.',
      'Be able to give examples of cultural norms.',
      'Be able to describe differences between English-speaking countries.',
      'Be able to explain how accent relates to identity.',
      'Be able to explain why stereotypes can mislead.',
      'Be able to discuss cultural differences without ranking them.',
    ],
    inquiry: 'Compare one everyday practice in two English-speaking countries and explain the difference without judging it.',
    assessment:
      'You show you have the topic when you can describe and discuss cultural differences accurately and respectfully.',
  },
};

export const engelska3Chapters = Object.entries(engelska3).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
