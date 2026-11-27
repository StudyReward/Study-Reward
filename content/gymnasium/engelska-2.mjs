// Engelska – nivå 2 (Gy25).
//
// Kapitlen behandlar muntlig interaktion, receptiva strategier, skrivande,
// grammatik och ordförråd samt kultur och samhälle i engelsktalande länder.

export const engelska2 = {
  'speaking-and-interaction': {
    title: 'Speaking and Interaction',
    summary:
      'This chapter covers spoken interaction: turn-taking, functional phrases, pronunciation and how to adapt register to situation and listener.',
    concepts: ['turn-taking', 'register', 'discourse marker', 'pronunciation', 'fluency'],
    intro: [
      'Speaking in a second language is not mainly about knowing words. It is about managing a conversation in real time, with pauses, repairs and reactions.',
      'This chapter gives strategies for keeping a conversation going, sounding natural and adjusting your language to the person you are talking to.',
    ],
    parts: [
      {
        heading: '1. Turn-taking and interaction',
        paragraphs: [
          'Conversation follows patterns that are rarely taught but always expected. Speakers signal when they are finished, invite others in and acknowledge what they hear.',
          'Useful signals include "that reminds me", "what do you think?" and "sorry, could I just add something?". They keep the floor organised without sounding formal.',
          'Back-channelling means showing you are listening: "right", "I see", "really?". In English, silence can be read as disagreement rather than attention.',
          'Repair is a normal part of speech. Native speakers restart sentences constantly. Saying "let me put that differently" is more fluent than stopping dead.',
        ],
      },
      {
        heading: '2. Register and audience',
        paragraphs: [
          'Register is the level of formality you choose. "Hi, can I grab a minute?" works with a colleague; "Good morning, could I speak with you briefly?" works in a formal meeting.',
          'Contractions, phrasal verbs and slang signal informality. Passive structures, full forms and modal verbs like "would" and "could" signal distance and politeness.',
          'Register mistakes are rarely grammatical but still noticed. Using slang in a job interview sounds careless; using textbook formality with friends sounds stiff.',
          'Adapting to the listener means judging shared knowledge: how much background you explain, how fast you speak and how many technical terms you use.',
        ],
      },
      {
        heading: '3. Pronunciation and intelligibility',
        paragraphs: [
          'The goal of pronunciation is intelligibility, not imitation of a native accent. Clear stress and rhythm matter more than individual sounds.',
          'English is stress-timed, so content words carry the beat while function words are reduced. "I would have told you" becomes "I’d’ve told you" in fast speech.',
          'Word stress can change meaning: "record" as a noun versus "record" as a verb. Marking stress when you learn a new word prevents misunderstandings.',
          'Common intelligibility problems include final consonants, consonant clusters and the difference between long and short vowels, as in "ship" and "sheep".',
        ],
      },
      {
        heading: '4. Fluency strategies',
        paragraphs: [
          'Fluency is the ability to keep going despite gaps. Paraphrasing is the most useful tool: if you do not know "kettle", say "the thing you boil water in".',
          'Fillers buy time: "well", "you know", "that’s a good question". Overuse sounds hesitant, but occasional use sounds natural.',
          'Prepared chunks help in predictable situations. Learning full phrases for opinions, agreeing and disagreeing reduces the load during a discussion.',
          'Recording yourself and listening back reveals habits you cannot hear while speaking, such as repeated words or rising intonation on statements.',
        ],
      },
    ],
    model: {
      title: 'Model: a balanced turn',
      formula: 'signal + point + support + invitation',
      symbols: [
        { symbol: 'back-channelling', meaning: 'short responses that show you are listening' },
        { symbol: 'register', meaning: 'level of formality suited to the situation' },
        { symbol: 'paraphrase', meaning: 'saying the same thing in other words' },
      ],
      note: 'A turn that only states an opinion sounds abrupt. Adding support and an invitation turns it into a conversation.',
    },
    process: {
      title: 'Prepare and deliver a discussion turn',
      steps: [
        { label: '1. Decide your point', text: 'One clear claim, not three half-made ones.' },
        { label: '2. Choose a signal', text: 'Open with a phrase that fits the register and the group.' },
        { label: '3. Support it', text: 'Give a reason, an example or a short personal experience.' },
        { label: '4. Invite a response', text: 'Ask a question or hand the floor to someone else.' },
        { label: '5. Repair if needed', text: 'Paraphrase rather than fall silent when a word is missing.' },
      ],
      note: 'In an exam discussion, one developed point scores better than five undeveloped ones.',
    },
    example: {
      title: 'Worked example: giving an opinion in a group',
      steps: [
        { label: '1. The point', text: 'School start times should be later for teenagers.' },
        { label: '2. The signal', text: '"Can I just add something to that?"' },
        { label: '3. The support', text: '"Research on sleep shows that teenage body clocks shift later, so early starts cut sleep."' },
        { label: '4. The invitation', text: '"Does that match what you’ve noticed?"' },
        { label: '5. The repair', text: 'When "circadian rhythm" is forgotten, say "their natural sleep pattern" instead.' },
      ],
    },
    misconceptions: [
      { myth: 'Fluency means speaking without pauses.', correction: 'Fluent speakers pause, repair and paraphrase. Silence is the problem, not hesitation.' },
      { myth: 'A native accent is the goal.', correction: 'Intelligibility and clear stress patterns matter more than accent. Accents are not errors.' },
      { myth: 'Formal English is always better.', correction: 'Register must match the situation. Formality with friends sounds distant, not impressive.' },
      { myth: 'Grammar errors ruin a conversation.', correction: 'Small errors rarely block understanding. Register and interaction habits are noticed more.' },
    ],
    exam: [
      'Take and hold the floor with appropriate phrases.',
      'Use back-channelling to show active listening.',
      'Adapt register to a formal and an informal situation.',
      'Paraphrase when a word is missing.',
      'Use word stress correctly in common noun-verb pairs.',
      'Develop one point with support and an invitation to respond.',
    ],
    inquiry: 'Record a five-minute discussion with a classmate and analyse turn-taking, register and repair strategies.',
    assessment:
      'You show the outcome when you can sustain a discussion, adjust your language to the listener and keep going when vocabulary fails.',
  },

  'reading-and-listening': {
    title: 'Reading and Listening Strategies',
    summary:
      'This chapter covers receptive skills: reading for gist and detail, inferring meaning, note-taking from listening and evaluating sources in English.',
    concepts: ['skimming', 'scanning', 'inference', 'cohesion', 'source evaluation'],
    intro: [
      'Understanding a text is not the same as understanding every word. Skilled readers and listeners select what matters and tolerate gaps.',
      'This chapter presents strategies for different purposes: getting the main idea, finding specific information and reading critically.',
    ],
    parts: [
      {
        heading: '1. Reading for different purposes',
        paragraphs: [
          'Skimming means reading quickly for the main idea: title, introduction, headings and the first sentence of each paragraph.',
          'Scanning means searching for a specific detail, such as a date or a name, without reading everything. Your eyes move in patterns rather than lines.',
          'Intensive reading is slow and careful, used for arguments, instructions or exam questions where every detail matters.',
          'Matching the strategy to the task saves time. Reading an article word by word to find one number is inefficient and increases the risk of missing it.',
        ],
      },
      {
        heading: '2. Inference and cohesion',
        paragraphs: [
          'Inference means understanding what is implied rather than stated. "She glanced at her watch twice" suggests impatience without naming it.',
          'Cohesion is what holds a text together: pronouns, linking words and repetition. "This", "however" and "as a result" signal how sentences relate.',
          'Reference words can point backwards or forwards. Missing the referent is a common cause of misunderstanding in long sentences.',
          'Guessing meaning from context is a skill, not a shortcut. Morphology helps: "unpredictable" contains "predict", and the prefix and suffix narrow the meaning.',
        ],
      },
      {
        heading: '3. Listening and note-taking',
        paragraphs: [
          'Listening has the same purposes as reading: gist, detail and critical evaluation. Predictable structure in lectures and podcasts makes note-taking easier.',
          'Signal phrases announce what is coming: "there are three reasons", "on the other hand", "to sum up". They are more useful to note than the examples.',
          'Effective notes are abbreviated and structured. Writing full sentences means falling behind and missing the next point.',
          'Authentic listening includes accents, false starts and background noise. Exposure to different varieties prepares you for real situations better than scripted audio.',
        ],
      },
      {
        heading: '4. Evaluating sources',
        paragraphs: [
          'Source evaluation asks who wrote the text, for whom, when and why. A company blog and a peer-reviewed article carry different weight on the same question.',
          'Bias is not the same as lying. A text can be accurate and still selective, and noticing what is left out is part of critical reading.',
          'English-language sources vary widely in quality. Recognising genre markers, such as citation style and publication venue, helps separate research from opinion.',
          'Cross-checking is the simplest defence against misinformation: if a claim appears in only one place, treat it as unconfirmed.',
        ],
      },
    ],
    model: {
      title: 'Model: matching strategy to purpose',
      formula: 'purpose + strategy + time budget ⇒ comprehension',
      symbols: [
        { symbol: 'gist', meaning: 'the main idea of a text or recording' },
        { symbol: 'inference', meaning: 'meaning that is implied rather than stated' },
        { symbol: 'cohesion', meaning: 'the links that hold a text together' },
      ],
      note: 'Choosing the wrong strategy wastes time: scanning is useless when the question asks for the writer’s attitude.',
    },
    process: {
      title: 'Work through an unknown text',
      steps: [
        { label: '1. Preview', text: 'Read the title, headings and first lines to predict content.' },
        { label: '2. Skim', text: 'Get the main idea in one or two sentences.' },
        { label: '3. Locate', text: 'Scan for the details the task requires.' },
        { label: '4. Read closely', text: 'Work through the paragraphs that contain the answer.' },
        { label: '5. Check', text: 'Verify that your answer matches the question, not just the topic.' },
      ],
      note: 'Answer in your own words only after locating the evidence. Paraphrasing without evidence produces guesswork.',
    },
    example: {
      title: 'Worked example: an article about urban farming',
      steps: [
        { label: '1. Preview', text: 'Title and photo suggest a text about food grown in cities.' },
        { label: '2. Skim', text: 'The main claim is that urban farms supply community more than calories.' },
        { label: '3. Locate', text: 'The task asks for two benefits: scan for numbered or listed points.' },
        { label: '4. Close reading', text: 'The benefits are social contact and shorter transport distances.' },
        { label: '5. Check', text: 'Both benefits are stated, so the answer is supported rather than inferred.' },
      ],
    },
    misconceptions: [
      { myth: 'You must understand every word to understand a text.', correction: 'Purpose and structure carry most of the meaning. Tolerating gaps is a strategy, not a failure.' },
      { myth: 'Skimming is lazy reading.', correction: 'Skimming is the appropriate strategy for gist. The mistake is using it when details are required.' },
      { myth: 'A text in English is reliable because it is in English.', correction: 'Language says nothing about reliability. Author, venue and evidence determine quality.' },
      { myth: 'Notes should be written in full sentences.', correction: 'Full sentences slow you down. Abbreviations and structure capture more of the argument.' },
    ],
    exam: [
      'Skim a text and state its main idea in one sentence.',
      'Scan for specific details under time pressure.',
      'Infer a writer’s attitude from word choice.',
      'Identify cohesive links between paragraphs.',
      'Take structured notes from a short lecture.',
      'Evaluate the reliability of an English-language source.',
    ],
    inquiry: 'Compare two English-language texts on the same topic and analyse differences in purpose, audience and evidence.',
    assessment:
      'You show the outcome when you can select the right strategy for a task, support answers with evidence and judge a source critically.',
  },

  'writing-structure-and-register': {
    title: 'Writing: Structure and Register',
    summary:
      'This chapter covers paragraph structure, linking devices, formal and informal registers, and the process of planning, drafting and editing a text in English.',
    concepts: ['topic sentence', 'cohesion', 'register', 'thesis', 'editing'],
    intro: [
      'Writing in English is judged on clarity as much as on grammar. A well-structured text with simple sentences beats a tangled one with advanced vocabulary.',
      'This chapter moves from planning to editing, with attention to the conventions of different text types.',
    ],
    parts: [
      {
        heading: '1. Paragraph structure',
        paragraphs: [
          'A paragraph develops one idea. The topic sentence states it, the supporting sentences explain or illustrate it, and the final sentence may link onwards.',
          'Long paragraphs lose the reader. If a paragraph contains two ideas, split it. If it contains none, cut it.',
          'A thesis statement in an introduction announces the argument of the whole text. It should be specific enough to be disagreed with.',
          'Conclusions should not introduce new evidence. They restate the main point in the light of what has been shown.',
        ],
      },
      {
        heading: '2. Cohesion and linking',
        paragraphs: [
          'Linking words show relationships: addition, contrast, cause, consequence and example. Using the wrong one changes the meaning more than a grammar error.',
          '"However" contrasts; "therefore" concludes; "moreover" adds. Using them as decoration makes a text harder to follow.',
          'Cohesion also comes from repetition of key nouns and consistent pronouns. Too many synonyms for the same thing confuse the reader.',
          'Sentence length matters. A mix of short and long sentences controls pace; a series of long ones exhausts attention.',
        ],
      },
      {
        heading: '3. Register and text types',
        paragraphs: [
          'Formal writing avoids contractions, slang and vague words like "stuff". It uses full forms, precise nouns and impersonal constructions where appropriate.',
          'An article for a school magazine can be personal and direct. A report or an argumentative essay requires distance and evidence.',
          'Emails sit between registers: "I am writing to ask" for a formal request, "just checking in" for a colleague you know well.',
          'Conventions differ between English varieties and genres. Consistent spelling, either British or American, signals care.',
        ],
      },
      {
        heading: '4. Planning, drafting and editing',
        paragraphs: [
          'Planning takes minutes and saves rewriting: decide purpose, audience and three main points before writing sentences.',
          'A first draft should get the ideas down. Editing comes afterwards, in separate passes for structure, language and mechanics.',
          'Reading aloud reveals problems that silent reading hides: missing words, run-on sentences and awkward rhythm.',
          'A checklist prevents repeated mistakes: verb tense consistency, subject-verb agreement, articles and prepositions.',
        ],
      },
    ],
    model: {
      title: 'Model: paragraph and essay',
      formula: 'topic sentence + support + link ⇒ paragraph; thesis + body + conclusion ⇒ essay',
      symbols: [
        { symbol: 'topic sentence', meaning: 'the sentence that states the paragraph’s idea' },
        { symbol: 'thesis', meaning: 'the main claim of the whole text' },
        { symbol: 'register', meaning: 'the level of formality appropriate to the reader' },
      ],
      note: 'Structure is what a reader notices first. Grammar errors are forgiven more easily than a text without a clear point.',
    },
    process: {
      title: 'Write and revise a short text',
      steps: [
        { label: '1. Plan', text: 'Define purpose, audience and three main points.' },
        { label: '2. Outline', text: 'One paragraph per point, with the evidence for each.' },
        { label: '3. Draft', text: 'Write without stopping to polish.' },
        { label: '4. Revise', text: 'Check structure and links before correcting grammar.' },
        { label: '5. Proofread', text: 'Read aloud and fix mechanics with a checklist.' },
      ],
      note: 'Revising structure after polishing grammar wastes work: deleted paragraphs take their corrections with them.',
    },
    example: {
      title: 'Worked example: an argumentative paragraph',
      steps: [
        { label: '1. Topic sentence', text: 'Later school start times would improve teenage concentration.' },
        { label: '2. Support', text: 'Sleep research shows that adolescent body clocks shift later during puberty.' },
        { label: '3. Example', text: 'Schools that moved the start to 8.30 reported fewer absences.' },
        { label: '4. Link', text: '"This suggests that the timing of school, not the amount of homework, is the key factor."' },
        { label: '5. Check', text: 'One idea, two pieces of support, one link onwards. The paragraph works.' },
      ],
    },
    misconceptions: [
      { myth: 'Advanced vocabulary makes writing better.', correction: 'Precise, simple words used correctly are clearer than rare words used approximately.' },
      { myth: 'Longer texts score higher.', correction: 'Length without development weakens a text. Relevance and structure are what count.' },
      { myth: 'Linking words can be added at the end.', correction: 'They express logical relations. Added afterwards, they often state the wrong relation.' },
      { myth: 'Editing is only proofreading.', correction: 'Editing includes structure, content and register. Proofreading is the last step.' },
    ],
    exam: [
      'Write a paragraph with a clear topic sentence and support.',
      'Use linking words that match the logical relation.',
      'Adapt register to a formal and an informal text type.',
      'Write a thesis statement that can be argued against.',
      'Revise a draft for structure before correcting language.',
      'Proofread for tense, agreement, articles and prepositions.',
    ],
    inquiry: 'Write two versions of the same message, one formal and one informal, and analyse the differences in register.',
    assessment:
      'You show the outcome when you can produce a clearly structured text in an appropriate register and improve it through revision.',
  },

  'grammar-and-vocabulary': {
    title: 'Grammar and Vocabulary in Use',
    summary:
      'This chapter covers tense and aspect, articles and prepositions, word formation and the vocabulary strategies that support accurate production.',
    concepts: ['tense', 'aspect', 'article', 'collocation', 'word formation'],
    intro: [
      'Grammar in English is mostly about meaning: the same verb form tells you whether an action is finished, repeated or still going on.',
      'This chapter focuses on the structures that cause the most persistent errors and on ways to build vocabulary that can actually be used.',
    ],
    parts: [
      {
        heading: '1. Tense and aspect',
        paragraphs: [
          'English combines tense, which places an event in time, with aspect, which shows how it unfolds. "I read" and "I was reading" are both past, but they frame the event differently.',
          'The present perfect links past to present: "I have lost my keys" means they are still missing. The past simple closes the event: "I lost my keys yesterday".',
          'The progressive emphasises duration or temporary situations; the simple form presents facts or habits. "She works in Oslo" and "She is working in Oslo" suggest different durations.',
          'Swedish speakers often overuse the progressive and underuse the present perfect, because Swedish maps these forms differently.',
        ],
      },
      {
        heading: '2. Articles and prepositions',
        paragraphs: [
          'English has a definite and an indefinite article, and the choice depends on whether the listener can identify the referent. "A book" introduces; "the book" assumes shared knowledge.',
          'Uncountable nouns take no indefinite article: "information", "research", "advice". Pluralising them is a common error.',
          'Prepositions are largely idiomatic: "interested in", "afraid of", "depends on". They must be learned with the word, not translated from Swedish.',
          'Fixed expressions with prepositions are frequent in academic English: "in terms of", "on average", "in contrast to". Learning the whole phrase prevents errors.',
        ],
      },
      {
        heading: '3. Word formation',
        paragraphs: [
          'Prefixes change meaning: "un-", "dis-", "mis-", "over-" and "under-". Suffixes change word class: "-tion", "-ment", "-able", "-ly".',
          'Knowing the base word lets you predict unfamiliar forms. "Sustain" gives "sustainable", "sustainability" and "unsustainable".',
          'English often has a Germanic and a Latin word for the same idea: "ask" and "request", "help" and "assist". The Latin option is usually more formal.',
          'Nominalisation, turning verbs into nouns, is typical of formal writing: "they decided" becomes "their decision". Used too much, it makes a text heavy.',
        ],
      },
      {
        heading: '4. Building usable vocabulary',
        paragraphs: [
          'A word is known when you can use it, not when you recognise it. Productive knowledge requires collocations, register and typical sentence patterns.',
          'Collocations are words that habitually appear together: "make a decision", not "do a decision"; "heavy rain", not "strong rain".',
          'Vocabulary notebooks work best with context: a full sentence plus the Swedish meaning, not a list of isolated words.',
          'Spaced repetition suits vocabulary learning because forgetting is predictable. Reviewing at increasing intervals is more efficient than massed study.',
        ],
      },
    ],
    model: {
      title: 'Model: choosing verb form',
      formula: 'time reference + aspect + speaker’s viewpoint ⇒ verb form',
      symbols: [
        { symbol: 'aspect', meaning: 'whether an action is completed, ongoing or repeated' },
        { symbol: 'collocation', meaning: 'words that habitually appear together' },
        { symbol: 'nominalisation', meaning: 'turning a verb or adjective into a noun' },
      ],
      note: 'Ask what you want the listener to understand before choosing a form. Grammar is a meaning choice, not a rule to satisfy.',
    },
    process: {
      title: 'Check your own text for grammar',
      steps: [
        { label: '1. Mark the verbs', text: 'Underline every verb and check that the time reference is consistent.' },
        { label: '2. Check articles', text: 'Decide for each noun whether the reader can identify it.' },
        { label: '3. Check prepositions', text: 'Verify fixed expressions against a dictionary, not against Swedish.' },
        { label: '4. Check word class', text: 'Confirm that suffixes match the function in the sentence.' },
        { label: '5. Read aloud', text: 'Listen for forms that sound wrong before hunting for rules.' },
      ],
      note: 'Correct the errors you make repeatedly. A short personal list is more useful than a complete grammar.',
    },
    example: {
      title: 'Worked example: correcting a sentence',
      steps: [
        { label: '1. Original', text: '"I am living here since three years and I have made a lot of experiences."' },       
        { label: '2. Tense', text: '"I have lived here" links the past to the present; "am living" suggests a temporary stay.' },
        { label: '3. Preposition', text: '"For three years" marks a duration; "since" marks a starting point.' },
        { label: '4. Collocation', text: '"Experiences" is not countable in this sense: "I have had a lot of experiences" or "gained experience".' },
        { label: '5. Revised', text: '"I have lived here for three years and I have gained a lot of experience."' },
      ],
    },
    misconceptions: [
      { myth: 'Grammar is a set of arbitrary rules.', correction: 'Most rules describe meaning differences. The form signals how the speaker frames the event.' },
      { myth: 'Learning word lists is enough to build vocabulary.', correction: 'Words need collocations and context to be usable in production.' },
      { myth: 'The present perfect is the same as the Swedish perfect.', correction: 'The English present perfect has a narrower present relevance and contrasts with the past simple.' },
      { myth: 'Prepositions can be translated directly from Swedish.', correction: 'Prepositions are idiomatic and must be learned with the word or phrase.' },
    ],
    exam: [
      'Choose between past simple and present perfect with a reason.',
      'Explain the difference between simple and progressive forms.',
      'Use articles correctly with countable and uncountable nouns.',
      'Use common collocations accurately.',
      'Form nouns, verbs and adjectives with prefixes and suffixes.',
      'Correct your own recurring errors using a checklist.',
    ],
    inquiry: 'Collect ten of your own recurring errors from written work and explain the rule behind each one.',
    assessment:
      'You show the outcome when you can choose forms that express your intended meaning and correct your own recurring errors with reasons.',
  },

  'culture-and-society': {
    title: 'Culture and Society in the English-Speaking World',
    summary:
      'This chapter covers cultural and social issues in English-speaking countries: identity, diversity, media and the role of English as a global language.',
    concepts: ['identity', 'diversity', 'global English', 'stereotype', 'representation'],
    intro: [
      'English is spoken as a first, second and foreign language by far more people than its native speakers. That shapes both culture and communication.',
      'This chapter examines social issues in English-speaking societies and the way language carries assumptions about who belongs.',
    ],
    parts: [
      {
        heading: '1. English as a global language',
        paragraphs: [
          'English became dominant through British colonialism and later through American economic and cultural influence. Its position today is a result of history, not of inherent qualities.',
          'Most users of English are not native speakers. Communication between non-native speakers is now the most common use of the language.',
          'Different varieties have their own norms: British, American, Australian, Indian and Nigerian English all have accepted usage. Variation is not error.',
          'A global language creates inequality: those who grew up with it have an advantage in education, research and business.',
        ],
      },
      {
        heading: '2. Identity and diversity',
        paragraphs: [
          'English-speaking countries differ widely in how they handle diversity. The United States, the United Kingdom, Canada and Australia have different histories of immigration and different models of integration.',
          'Language and identity are connected: accent, dialect and code-switching signal belonging and can be a basis for discrimination.',
          'Indigenous peoples in English-speaking countries, such as Aboriginal Australians, Māori and First Nations in Canada, have fought for land rights and language revitalisation.',
          'Representation in media shapes how groups are perceived. Repeated one-sided portrayals become the background against which individuals are judged.',
        ],
      },
      {
        heading: '3. Media and public debate',
        paragraphs: [
          'English-language media reach a global audience, which gives them influence over how events are framed far beyond their own countries.',
          'News values decide what becomes a story: conflict, novelty and proximity. What is left out is as significant as what is reported.',
          'Social media has shifted debate towards short, emotional formats. This rewards certainty and outrage over nuance.',
          'Comparing coverage of the same event in two English-language outlets reveals framing: word choice, quoted sources and what is placed first.',
        ],
      },
      {
        heading: '4. Working with cultural texts',
        paragraphs: [
          'Literature and film offer access to experiences that statistics cannot show, but they are also constructed texts with a perspective.',
          'Analysing a cultural text means asking about narrator, audience, setting and values, not only about plot.',
          'Stereotypes often appear in simplified teaching materials. A critical reading asks whether a text presents one group as representative of a whole.',
          'Comparing a text with its historical context turns an impression into an argument with evidence.',
        ],
      },
    ],
    model: {
      title: 'Model: analysing a cultural text',
      formula: 'context + perspective + representation + effect',
      symbols: [
        { symbol: 'variety', meaning: 'a recognised form of English with its own norms' },
        { symbol: 'code-switching', meaning: 'changing language or dialect depending on situation' },
        { symbol: 'framing', meaning: 'the angle from which an event is presented' },
      ],
      note: 'Describing a culture is not the same as explaining it. Ask who is speaking and for whom.',
    },
    process: {
      title: 'Analyse a cultural text in English',
      steps: [
        { label: '1. Context', text: 'When and where was it produced, and for whom?' },
        { label: '2. Perspective', text: 'Whose voice tells the story, and whose is missing?' },
        { label: '3. Representation', text: 'How are groups and places portrayed, and with which words?' },
        { label: '4. Evidence', text: 'Quote details that support your reading.' },
        { label: '5. Effect', text: 'What does the text invite the reader to think or feel?' },
      ],
      note: 'A reading without quotation is an opinion. A quotation without analysis is a summary.',
    },
    example: {
      title: 'Worked example: two articles on migration',
      steps: [
        { label: '1. Context', text: 'Both articles are from the same week, one from a tabloid and one from a broadsheet.' },
        { label: '2. Perspective', text: 'The tabloid quotes officials; the broadsheet quotes migrants and researchers.' },
        { label: '3. Representation', text: 'The tabloid uses "flows" and "waves"; the broadsheet uses names and occupations.' },
        { label: '4. Evidence', text: 'Both headlines are quoted, and the opening paragraphs are compared.' },
        { label: '5. Effect', text: 'The first frames migration as a threat, the second as individual experience.' },
      ],
    },
    misconceptions: [
      { myth: 'British English is correct and American English is a variant.', correction: 'Both are standard varieties with their own norms. Consistency within a text matters more than the choice.' },
      { myth: 'A native speaker always communicates better in English.', correction: 'Clarity, register and adaptation matter more than nativeness, especially in international contexts.' },
      { myth: 'Cultural texts describe reality directly.', correction: 'They are constructed from a perspective and must be read with attention to narrator and audience.' },
      { myth: 'Talking about national cultures explains individual behaviour.', correction: 'National generalisations hide large differences within countries and can become stereotypes.' },
    ],
    exam: [
      'Explain why English became a global language.',
      'Give examples of accepted varieties of English.',
      'Discuss how language relates to identity and belonging.',
      'Compare the framing of one event in two English-language sources.',
      'Analyse representation in a cultural text with quotations.',
      'Identify and criticise a stereotype in a text.',
    ],
    inquiry: 'Compare how one international event is reported by two English-language outlets and analyse framing and representation.',
    assessment:
      'You show the outcome when you can discuss cultural and social issues in English with evidence and analyse how texts position their readers.',
  },
};

export const engelska2Chapters = Object.entries(engelska2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
