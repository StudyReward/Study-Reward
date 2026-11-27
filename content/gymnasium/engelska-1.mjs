// Engelska – nivå 1 (Gy25).
//
// Kapitel 1 behandlar kommunikation och läsförståelse. Därefter följer vardagliga
// funktioner, grammatik, ordförråd, skrivande, lyssnande och tal samt kultur.

export const engelska1 = {
  'communication-and-reading': {
    title: 'Communication and reading',
    summary:
      'The chapter covers purpose, audience and register, reading strategies, main ideas and details, inferring meaning from context, and summarising a text.',
    concepts: ['register', 'skimming', 'scanning', 'main idea', 'inference'],
    intro: [
      'Communication always has a purpose and an audience. The same message can be phrased formally in an email or casually in a message to a friend.',
      'Reading in a second language is a skill you can train. This chapter shows how to approach a text before, during and after reading it.',
    ],
    parts: [
      {
        heading: '1. Purpose, audience and register',
        paragraphs: [
          'Every text does something: it informs, persuades, instructs or entertains. Knowing the purpose helps you decide what to look for.',
          'The audience decides how much you can assume and how formal the language should be. A text for experts can use technical terms without explanation.',
          'Register is the level of formality. "Could you please send the report?" is formal, while "Send me the report, ok?" is informal but perfectly fine between colleagues who know each other.',
        ],
      },
      {
        heading: '2. Reading strategies',
        paragraphs: [
          'Skimming means reading quickly for the general idea: the headline, the first sentence of each paragraph and any bold text.',
          'Scanning means looking for specific information, such as a date, a name or a number, without reading every word.',
          'Close reading means slowing down to study details, argument structure and the exact wording. Use it when the text is difficult or important.',
        ],
      },
      {
        heading: '3. Main ideas and supporting details',
        paragraphs: [
          'The main idea is what the text is mostly about. It is often stated in a topic sentence near the beginning of a paragraph.',
          'Supporting details are examples, statistics and explanations that develop the main idea. They answer the question "how do you know?".',
          'A good summary contains the main ideas and leaves out details that only illustrate them.',
        ],
      },
      {
        heading: '4. Inferring meaning from context',
        paragraphs: [
          'You do not need to understand every word. Use the surrounding sentence to guess the meaning of an unknown word before reaching for a dictionary.',
          'Look for clues such as definitions, examples, contrasts and word parts. "The climate was harsh, with freezing winters and almost no rain" explains "harsh" without defining it.',
          'Guessing is a normal reading strategy, but check important words afterwards if the meaning matters for the task.',
        ],
      },
      {
        heading: '5. Summarising and responding',
        paragraphs: [
          'A summary is written in your own words, in the present tense, and covers the main points only. It should not include your personal opinion.',
          'When you respond to a text, separate what the text says from what you think about it. Support your opinion with a reason and an example from the text.',
          'Useful phrases for responding: "The author argues that…", "One weakness of the argument is…", "This is supported by…".',
        ],
      },
    ],
    model: {
      title: 'Model: reading a text in three steps',
      formula: 'before reading (predict) → while reading (skim, scan, close read) → after reading (summarise, respond)',
      symbols: [
        { symbol: 'register', meaning: 'level of formality in language' },
        { symbol: 'main idea', meaning: 'what the text is mostly about' },
        { symbol: 'inference', meaning: 'a conclusion drawn from clues in the text' },
      ],
      note: 'Do not translate word by word. Read for meaning first and deal with unknown words afterwards.',
    },
    process: {
      title: 'Work with a text',
      steps: [
        { label: '1. Predict', text: 'Look at the title, pictures and layout and guess what the text is about.' },
        { label: '2. Skim', text: 'Read the first sentence of each paragraph to get the general idea.' },
        { label: '3. Scan', text: 'Find the specific information the task asks for.' },
        { label: '4. Read closely', text: 'Study the passages that contain the answer and note the exact wording.' },
        { label: '5. Summarise', text: 'Write the main points in your own words and check them against the text.' },
      ],
      note: 'Always go back to the text to check an answer. Memory is less reliable than the page.',
    },
    example: {
      title: 'Worked example: finding the main idea',
      steps: [
        { label: '1. The paragraph', text: '"Many students believe that studying longer means learning more. Research suggests the opposite: short, focused sessions with breaks lead to better recall than long, unfocused hours."' },
        { label: '2. Topic', text: 'The paragraph is about how study time affects learning.' },
        { label: '3. Main idea', text: 'Focused short sessions are more effective than long unfocused ones.' },
        { label: '4. Supporting detail', text: 'The contrast between what students believe and what research suggests.' },
        { label: '5. Summary', text: '"Short, focused study sessions improve recall more than long sessions."' },
      ],
    },
    misconceptions: [
      { myth: 'You must understand every word to understand a text.', correction: 'Understanding the main idea and using context is enough for most reading tasks.' },
      { myth: 'Skimming and scanning are the same thing.', correction: 'Skimming is for the general idea; scanning is for a specific detail.' },
      { myth: 'A summary may include your own opinions.', correction: 'A summary reports the content. Opinions belong in a response or analysis.' },
      { myth: 'Formal English is always better.', correction: 'Register depends on the situation. Informal language can be more appropriate between friends.' },
    ],
    exam: [
      'Identify the purpose and audience of a text.',
      'Choose between skimming, scanning and close reading.',
      'State the main idea of a paragraph.',
      'Distinguish main ideas from supporting details.',
      'Infer the meaning of unknown words from context.',
      'Write a short summary in your own words.',
    ],
    inquiry: 'Take two texts about the same topic, one news article and one social media post, and compare purpose, audience and register.',
    assessment:
      'You show that you can use the right reading strategy for the task and support your answers with evidence from the text.',
  },

  'everyday-english': {
    title: 'Everyday English: functions and politeness',
    summary:
      'The chapter covers greetings and small talk, requests and offers, giving opinions, and choosing between formal and informal language.',
    concepts: ['small talk', 'request', 'offer', 'hedging', 'politeness'],
    intro: [
      'Everyday communication follows patterns. Knowing a few functional phrases makes you sound natural and helps you avoid sounding rude without meaning to.',
      'This chapter practises the language you need in conversations, in class and in contact with people you do not know well.',
    ],
    parts: [
      {
        heading: '1. Greetings and small talk',
        paragraphs: [
          'Greetings depend on the situation. "Hi, how are you?" works with friends, while "Good morning, how are you today?" is safer in a formal setting.',
          'Small talk fills the space before the real topic. Safe subjects in English-speaking countries are weather, travel and hobbies; money, religion and personal appearance are usually avoided.',
          'Answer small talk with a short reply and a question back: "Not bad, thanks. How about you?" This keeps the conversation going.',
        ],
      },
      {
        heading: '2. Requests and offers',
        paragraphs: [
          'Politeness in English is often built with modals and questions rather than with a special word. "Could you open the window?" is more polite than "Open the window".',
          'Adding "please" and using indirect forms softens a request: "Would you mind closing the door?" is very polite, and the expected answer is "Not at all".',
          'Offers work the same way: "Can I help you?", "Would you like some coffee?" and "Shall I carry that for you?" all sound natural.',
        ],
      },
      {
        heading: '3. Giving opinions',
        paragraphs: [
          'State your opinion clearly, then give a reason: "I think online lessons work well because you can rewatch them."',
          'Use hedging when you want to sound less absolute: "It seems to me that…", "I might be wrong, but…", "To some extent…".',
          'Agree and disagree politely: "I see your point, but…" or "That is true, although…" sounds more constructive than "No, you are wrong".',
        ],
      },
      {
        heading: '4. Formal and informal language',
        paragraphs: [
          'Informal English uses contractions, phrasal verbs and short sentences: "I’ll get back to you." Formal English avoids contractions and uses single verbs: "I will respond to you shortly."',
          'Titles and full names belong in formal writing, while first names are normal in informal messages. Choose according to your relationship with the reader.',
          'Mixing registers in the same text often sounds careless. Decide on a level and keep it consistent throughout.',
        ],
      },
    ],
    model: {
      title: 'Model: softening a request',
      formula: 'modal (could/would) + subject + verb + please → polite request',
      symbols: [
        { symbol: 'modal', meaning: 'could, would, can, may' },
        { symbol: 'hedging', meaning: 'language that makes a statement less absolute' },
        { symbol: 'register', meaning: 'level of formality' },
      ],
      note: 'Politeness in English is mostly about form, not about adding more words. One modal often does the job.',
    },
    process: {
      title: 'Build a polite request',
      steps: [
        { label: '1. Decide the relationship', text: 'Friend, teacher or stranger? This sets the register.' },
        { label: '2. Choose the opener', text: 'Could you, Would you mind, or Can I.' },
        { label: '3. State the action clearly', text: 'Say exactly what you need, without extra words.' },
        { label: '4. Add please if needed', text: 'One please is enough. More sounds ironic.' },
        { label: '5. Offer a reason', text: 'A short reason makes the request easier to accept.' },
      ],
      note: 'Avoid direct commands in formal writing. They can sound like orders even when you do not mean them that way.',
    },
    example: {
      title: 'Worked example: from direct to polite',
      steps: [
        { label: '1. Direct', text: '"Give me the notes."' },
        { label: '2. Add a modal', text: '"Can you give me the notes?"' },
        { label: '3. More polite', text: '"Could you send me the notes, please?"' },
        { label: '4. Very polite', text: '"Would you mind sending me the notes when you have a moment?"' },
        { label: '5. Why it works', text: 'The modal, the please and the reason all reduce the pressure on the listener.' },
      ],
    },
    misconceptions: [
      { myth: '"Please" makes any sentence polite.', correction: 'A direct command with please can still sound sharp. Use a modal question as well.' },
      { myth: 'Formal English is more correct than informal English.', correction: 'Both are correct in their own situations. Register is about fit, not about correctness.' },
      { myth: 'You should answer small talk with a long personal story.', correction: 'Small talk is usually short and reciprocal: a brief answer plus a question back.' },
      { myth: 'Disagreeing means being rude.', correction: 'Disagreement can be polite when it is aimed at the idea and softened with phrases like "I see your point, but…".' },
    ],
    exam: [
      'Use appropriate greetings for different situations.',
      'Form polite requests and offers.',
      'Give opinions with reasons and hedging.',
      'Agree and disagree politely.',
      'Choose a consistent register.',
      'Rewrite a direct sentence as a polite request.',
    ],
    inquiry: 'Record a short role play: ask a teacher for an extension and then ask a friend for the same thing. Compare the language.',
    assessment:
      'You show that you can choose language that fits the situation and the relationship with the person you are talking to.',
  },

  'grammar-tenses-and-sentences': {
    title: 'Grammar: tenses and sentence structure',
    summary:
      'The chapter covers present simple and continuous, past simple, past continuous and present perfect, future forms, and word order in statements, questions and negatives.',
      concepts: ['present simple', 'present continuous', 'present perfect', 'future forms', 'word order'],
    intro: [
      'Tenses are not only about time. They also show whether an action is finished, repeated, temporary or relevant now.',
      'Swedish speakers often transfer patterns from Swedish. This chapter focuses on the places where the two languages differ most.',
    ],
    parts: [
      {
        heading: '1. Present simple and present continuous',
        paragraphs: [
          'Use the present simple for habits, facts and routines: "She works at a hospital", "Water boils at 100 °C". Add -s in the third person singular.',
          'Use the present continuous for actions happening now or around now: "She is working from home this week". The form is am/is/are + -ing.',
          'Some verbs are rarely used in the continuous form, especially verbs of thinking and feeling: know, believe, want, need, like.',
        ],
      },
      {
        heading: '2. Past simple, past continuous and present perfect',
        paragraphs: [
          'The past simple describes a finished action at a finished time: "I watched the film last night". Time expressions like yesterday, last week and in 2019 signal the past simple.',
          'The past continuous describes a background action or an action in progress: "I was watching TV when she called".',
          'The present perfect connects the past to now: "I have watched the film" means it is relevant to the present. Use it with ever, never, just, already, yet and since.',
        ],
      },
      {
        heading: '3. Future forms',
        paragraphs: [
          '"Will" is used for predictions, promises and spontaneous decisions: "I will help you with that".',
          '"Going to" is used for plans and intentions, and for predictions based on evidence: "Look at those clouds, it is going to rain".',
          'The present continuous can also express a fixed arrangement: "I am meeting the dentist at three". The choice depends on how planned the action is.',
        ],
      },
      {
        heading: '4. Word order, questions and negatives',
        paragraphs: [
          'English statements follow subject + verb + object. Adverbs of frequency go before the main verb but after "be": "She often runs", "She is often tired".',
          'Questions with auxiliaries invert subject and verb: "Do you like coffee?", "Have you finished?", "Where did you go?" The main verb stays in the base form after do.',
          'Negatives are formed with an auxiliary and not: "She does not work here", "They have not arrived". Double negatives are avoided in standard English.',
        ],
      },
    ],
    model: {
      title: 'Model: choosing a tense',
      formula: 'finished time → past simple        connection to now → present perfect        happening now → present continuous',
      symbols: [
        { symbol: 'auxiliary', meaning: 'do, have, be, will – used in questions and negatives' },
        { symbol: 'time marker', meaning: 'word that signals which tense to use' },
        { symbol: 'base form', meaning: 'the verb without endings' },
      ],
      note: 'Ask two questions: when did it happen, and is it finished? The answers usually decide the tense.',
    },
    process: {
      title: 'Choose and check a tense',
      steps: [
        { label: '1. Find the time marker', text: 'Last week, since 2020, now, already – each points to a tense.' },
        { label: '2. Decide if it is finished', text: 'A finished action at a finished time takes the past simple.' },
        { label: '3. Decide if it is relevant now', text: 'If yes, the present perfect is often correct.' },
        { label: '4. Check the form', text: 'Third person -s, irregular past forms, correct auxiliary.' },
        { label: '5. Check the sentence', text: 'Subject, verb, object and adverb position.' },
      ],
      note: 'Do not use the present perfect with a finished time expression: "I have seen him yesterday" is wrong.',
    },
    example: {
      title: 'Worked example: past simple or present perfect',
      steps: [
        { label: '1. Sentence A', text: '"I lost my keys yesterday." Finished time, so past simple.' },
        { label: '2. Sentence B', text: '"I have lost my keys." No finished time, and the result matters now, so present perfect.' },
        { label: '3. Sentence C', text: '"I have lived here since 2019." The situation continues, so present perfect.' },
        { label: '4. Sentence D', text: '"I lived there in 2019." Finished period, so past simple.' },
        { label: '5. Pattern', text: 'Finished time expression → past simple. Connection to the present → present perfect.' },
      ],
    },
    misconceptions: [
      { myth: 'The present perfect is the same as the Swedish perfect.', correction: 'English uses the present perfect for finished actions with present relevance, which Swedish often expresses with the past simple.' },
      { myth: '"Will" is the only future form.', correction: 'Going to, the present continuous and the present simple can all express future meaning.' },
      { myth: 'Adverbs can go anywhere in an English sentence.', correction: 'Word order is fairly fixed, especially for frequency adverbs.' },
      { myth: 'Questions are formed by putting the verb first.', correction: 'Most questions need an auxiliary: do, have, be or a modal.' },
    ],
    exam: [
      'Choose between the present simple and the present continuous.',
      'Use the past simple and the past continuous correctly.',
      'Use the present perfect with the right time markers.',
      'Choose an appropriate future form.',
      'Form questions with auxiliaries.',
      'Place frequency adverbs correctly.',
    ],
    inquiry: 'Write ten sentences about your last year, using at least four different tenses, and explain each choice.',
    assessment:
      'You show that you can choose tenses based on meaning and time markers, and form correct questions and negatives.',
  },

  'vocabulary-and-word-formation': {
    title: 'Vocabulary and word formation',
    summary:
      'The chapter covers collocations, prefixes and suffixes, phrasal verbs, and false friends that cause problems for Swedish speakers.',
    concepts: ['collocation', 'prefix', 'suffix', 'phrasal verb', 'false friend'],
    intro: [
      'Knowing a word means knowing how it behaves: which words it appears with, which form it takes and how it changes the meaning of a sentence.',
      'This chapter gives strategies for learning vocabulary in chunks rather than as isolated words.',
    ],
    parts: [
      {
        heading: '1. Collocations',
        paragraphs: [
          'A collocation is a combination of words that native speakers use together: make a decision, take a break, heavy rain.',
          'Collocations cannot always be translated directly. Swedish "ta ett beslut" becomes "make a decision" in English, not "take a decision".',
          'Learn new words in phrases. Recording "a strong argument" is more useful than recording "argument" alone.',
        ],
      },
      {
        heading: '2. Prefixes and suffixes',
        paragraphs: [
          'Prefixes change meaning: un-, dis- and in- make negatives, re- means again, and pre- means before.',
          'Suffixes change word class: -ness and -tion form nouns, -ful and -less form adjectives, -ly forms adverbs and -ise/-ize forms verbs.',
          'Word families help you expand quickly: decide, decision, decisive, decisively. Learn the family, not only the single word.',
        ],
      },
      {
        heading: '3. Phrasal verbs',
        paragraphs: [
          'A phrasal verb is a verb plus a particle: give up, look after, turn down. The meaning is often not obvious from the parts.',
          'Some phrasal verbs are separable: "turn the music down" or "turn down the music". With pronouns the particle must come after: "turn it down".',
          'Phrasal verbs are common in informal English. In formal writing a single verb is often preferred: "postpone" instead of "put off".',
        ],
      },
      {
        heading: '4. False friends',
        paragraphs: [
          'False friends are words that look similar in two languages but mean different things. English "eventually" means "in the end", not "possibly".',
          'Other examples: "actual" means real, not current; "library" is a place with books, not a bookshop; "chef" is a cook, not a boss.',
          'Check a word in a monolingual dictionary when you are unsure. The definition shows how the word is actually used.',
        ],
      },
    ],
    model: {
      title: 'Model: learning a word',
      formula: 'word + collocations + word family + register ⇒ usable vocabulary',
      symbols: [
        { symbol: 'collocation', meaning: 'words that naturally appear together' },
        { symbol: 'word family', meaning: 'related forms such as decide, decision, decisive' },
        { symbol: 'false friend', meaning: 'a word that looks similar but means something else' },
      ],
      note: 'A word you can use in a sentence is worth more than ten words you only recognise.',
    },
    process: {
      title: 'Learn a new word properly',
      steps: [
        { label: '1. Find the meaning', text: 'Read a definition in English rather than a single translation.' },
        { label: '2. Note the pattern', text: 'Which preposition or verb does it combine with?' },
        { label: '3. Note the word family', text: 'Write the noun, verb, adjective and adverb forms.' },
        { label: '4. Note the register', text: 'Is it formal, neutral or informal?' },
        { label: '5. Use it', text: 'Write your own sentence and say it aloud.' },
      ],
      note: 'Review new words after a day, a week and a month. Spaced repetition is more effective than rereading a list.',
    },
    example: {
      title: 'Worked example: build a word family',
      steps: [
        { label: '1. Base word', text: 'succeed (verb).' },
        { label: '2. Noun forms', text: 'success, a success.' },
        { label: '3. Adjective', text: 'successful.' },
        { label: '4. Adverb', text: 'successfully.' },
        { label: '5. Collocations', text: 'a major success, success in, succeed in doing something.' },
      ],
    },
    misconceptions: [
      { myth: 'Words can be translated one to one.', correction: 'Meaning depends on context, collocation and register. Direct translation often produces unnatural English.' },
      { myth: 'Phrasal verbs are slang.', correction: 'Many phrasal verbs are neutral and very common, such as find out, look after and take off.' },
      { myth: 'A dictionary is only for checking spelling.', correction: 'A monolingual dictionary shows meaning, collocations, register and example sentences.' },
      { myth: 'Learning long word lists is the best method.', correction: 'Words learned in context and used actively are remembered better.' },
    ],
    exam: [
      'Use common collocations correctly.',
      'Form new words with prefixes and suffixes.',
      'Understand and use common phrasal verbs.',
      'Recognise false friends.',
      'Build word families.',
      'Choose vocabulary that fits the register.',
    ],
    inquiry: 'Collect ten new words from an article and record collocations, word family and one example sentence for each.',
    assessment:
      'You show that you can use new vocabulary actively and choose words that fit the context and register.',
  },

  'writing-emails-and-texts': {
    title: 'Writing emails and short texts',
    summary:
      'The chapter covers email conventions, paragraphing and linking words, common text types, and a practical editing checklist.',
    concepts: ['email convention', 'topic sentence', 'linking word', 'paragraph', 'editing'],
    intro: [
      'Writing in English is a process: plan, draft, revise and check. Most mistakes in student texts are not grammar errors but unclear structure.',
      'This chapter focuses on the formats you use most often and on the small words that hold a text together.',
    ],
    parts: [
      {
        heading: '1. Email conventions',
        paragraphs: [
          'A formal email has a subject line that states the purpose, a greeting, a short introduction, the main message, a closing line and a signature.',
          'Use "Dear Mr Smith" or "Dear Sir or Madam" in formal writing, and "Hi Anna" in informal writing. End with "Yours sincerely" when you know the name and "Best regards" as a safe general choice.',
          'Keep emails short. State the purpose in the first two lines and put any request in a separate sentence so it cannot be missed.',
        ],
      },
      {
        heading: '2. Paragraphs and linking words',
        paragraphs: [
          'One paragraph, one idea. Start with a topic sentence and develop it with examples, reasons or details.',
          'Linking words show the relation between ideas: however, therefore, in addition, for example, although, as a result.',
          'Do not overuse connectors. One clear connector per sentence is usually enough, and too many make the text mechanical.',
        ],
      },
      {
        heading: '3. Common text types',
        paragraphs: [
          'A description answers what something is like and uses adjectives and sensory details. Keep the tense consistent.',
          'A narrative tells what happened, usually in the past simple with past continuous for background. Use time expressions to guide the reader.',
          'An explanation answers how or why something happens, using cause and effect language: because, leads to, results in, this means that.',
        ],
      },
      {
        heading: '4. Editing checklist',
        paragraphs: [
          'Check structure first: does each paragraph have one clear idea, and does the text answer the task?',
          'Then check sentences: verb forms, subject-verb agreement, word order and punctuation. Read aloud to catch missing words.',
          'Finally check vocabulary and register: are the words natural together, and is the level of formality consistent?',
        ],
      },
    ],
    model: {
      title: 'Model: paragraph and connectors',
      formula: 'topic sentence + supporting detail + example + link to next idea',
      symbols: [
        { symbol: 'topic sentence', meaning: 'the sentence that states the paragraph idea' },
        { symbol: 'connector', meaning: 'word that shows the relation between ideas' },
        { symbol: 'register', meaning: 'level of formality' },
      ],
      note: 'Edit in layers: structure, then sentences, then words. Correcting spelling first wastes effort if a paragraph is later removed.',
    },
    process: {
      title: 'Write a short text',
      steps: [
        { label: '1. Read the task', text: 'What is the purpose, the audience and the required format?' },
        { label: '2. Plan', text: 'Write a short outline with one line per paragraph.' },
        { label: '3. Draft', text: 'Write the whole text without stopping to correct details.' },
        { label: '4. Revise', text: 'Check paragraph structure, connectors and whether the task is answered.' },
        { label: '5. Proofread', text: 'Check grammar, spelling and punctuation, and read the text aloud.' },
      ],
      note: 'Answer the task fully. A well-written text that ignores half the prompt loses more marks than a simple text that covers it all.',
    },
    example: {
      title: 'Worked example: improving a paragraph',
      steps: [
        { label: '1. Original', text: '"I like online school. It is good. I can study when I want. Sometimes it is hard."' },
        { label: '2. Problem', text: 'Short sentences with no connectors and no clear topic sentence.' },
        { label: '3. Revised', text: '"Online school suits me for two reasons. First, I can plan my studies around work. However, it requires discipline, because no one reminds me to start."' },
        { label: '4. What changed', text: 'A topic sentence, two connectors and a clear structure of advantages and drawbacks.' },
        { label: '5. Check', text: 'The paragraph now has one idea and a logical progression.' },
      ],
    },
    misconceptions: [
      { myth: 'Longer sentences make writing more advanced.', correction: 'Clear, varied sentences are better. Long sentences often hide errors and lose the reader.' },
      { myth: 'More connectors make a text flow better.', correction: 'Too many connectors make the text mechanical. Use the ones that carry meaning.' },
      { myth: 'Editing is only about spelling.', correction: 'Structure, task response and register matter more than isolated spelling errors.' },
      { myth: 'Informal English is not allowed in school writing.', correction: 'It depends on the task. An informal email can be perfectly correct English.' },
    ],
    exam: [
      'Write a formal and an informal email.',
      'Structure a text in clear paragraphs.',
      'Use linking words appropriately.',
      'Choose a text type that fits the task.',
      'Edit a text for structure and grammar.',
      'Keep the register consistent.',
    ],
    inquiry: 'Write two versions of the same email, one to a teacher and one to a friend, and compare the language.',
    assessment:
      'You show that you can plan, write and revise a short text that answers the task in an appropriate register.',
  },

  'listening-and-speaking': {
    title: 'Listening and speaking',
    summary:
      'The chapter covers listening strategies, pronunciation and stress, short presentations, and taking part in discussions.',
    concepts: ['listening strategy', 'word stress', 'intonation', 'presentation', 'turn-taking'],
    intro: [
      'Listening and speaking are active skills. Understanding comes from predicting, checking and asking, not only from hearing every word.',
      'This chapter gives strategies for understanding spoken English and for making yourself understood.',
    ],
    parts: [
      {
        heading: '1. Listening strategies',
        paragraphs: [
          'Before listening, predict the content from the title or the task. Prediction makes the words easier to recognise.',
          'Listen for the main idea first and do not stop at unknown words. Details can be found in a second listening.',
          'Pay attention to signpost words such as however, so, for example and finally. They show how the argument develops.',
        ],
      },
      {
        heading: '2. Pronunciation, stress and intonation',
        paragraphs: [
          'English word stress can change meaning or make a word hard to recognise. "PREsent" is a noun or adjective, while "preSENT" is a verb.',
          'Sentence stress falls on the words that carry the message. Content words are usually stressed and function words are weak.',
          'Intonation shows attitude and sentence type. A rising tone often signals a question or uncertainty, a falling tone signals a statement.',
        ],
      },
      {
        heading: '3. Giving a short presentation',
        paragraphs: [
          'Structure the talk with an introduction, two or three main points and a conclusion. Tell the audience what you will cover and then do it.',
          'Use signpost phrases: "First", "Another important point", "To sum up". They help the listener follow without effort.',
          'Practise aloud and time yourself. Reading from a script usually sounds flat, so use short notes instead.',
        ],
      },
      {
        heading: '4. Discussions and turn-taking',
        paragraphs: [
          'Join a discussion with phrases such as "Can I add something?" or "I would like to comment on that."',
          'Show that you have understood before disagreeing: "I see what you mean, but I think…". This keeps the discussion constructive.',
          'Ask for clarification when needed: "Sorry, could you repeat that?", "What do you mean by…?". Asking is a strategy, not a failure.',
        ],
      },
    ],
    model: {
      title: 'Model: a short presentation',
      formula: 'introduction + signpost + point 1–3 + conclusion',
      symbols: [
        { symbol: 'word stress', meaning: 'the syllable that is emphasised in a word' },
        { symbol: 'intonation', meaning: 'the melody of a sentence' },
        { symbol: 'signpost', meaning: 'phrase that shows the structure of a talk' },
      ],
      note: 'Speak more slowly than you think you need to. Clarity matters more than speed.',
    },
    process: {
      title: 'Prepare a short talk',
      steps: [
        { label: '1. Decide the message', text: 'What should the audience remember afterwards?' },
        { label: '2. Choose three points', text: 'Select the points that support the message and drop the rest.' },
        { label: '3. Write key phrases', text: 'Note signposts and key words, not full sentences.' },
        { label: '4. Practise aloud', text: 'Time yourself and mark where you need pauses.' },
        { label: '5. Get feedback', text: 'Ask a listener about clarity, pace and pronunciation.' },
      ],
      note: 'Pauses are useful. They give the listener time to process and make you sound more confident.',
    },
    example: {
      title: 'Worked example: signposting a talk',
      steps: [
        { label: '1. Opening', text: '"Today I am going to talk about why sleep matters for learning."' },
        { label: '2. First point', text: '"First, I will explain what happens in the brain during sleep."' },
        { label: '3. Second point', text: '"Another important point is how sleep affects memory."' },
        { label: '4. Third point', text: '"Finally, I will give three practical tips."' },
        { label: '5. Closing', text: '"To sum up, sleep is not lost time but part of studying."' },
      ],
    },
    misconceptions: [
      { myth: 'You must understand every word to follow spoken English.', correction: 'Understanding the main idea and using context is usually enough.' },
      { myth: 'Good pronunciation means sounding like a native speaker.', correction: 'Clear pronunciation and correct stress matter more than accent.' },
      { myth: 'Reading a manuscript makes a presentation safer.', correction: 'It usually reduces contact with the audience and sounds less natural.' },
      { myth: 'Asking for repetition shows weakness.', correction: 'Asking for clarification is a normal and effective communication strategy.' },
    ],
    exam: [
      'Use strategies before, during and after listening.',
      'Place word stress correctly in common words.',
      'Use intonation to signal meaning.',
      'Give a structured short presentation.',
      'Take part in a discussion and take turns.',
      'Ask for clarification appropriately.',
    ],
    inquiry: 'Listen to a short podcast twice, first for the main idea and then for details, and compare what you understood.',
    assessment:
      'You show that you can follow spoken English with strategies and make yourself understood in a structured presentation.',
  },

  'culture-and-media': {
    title: 'Culture and media in the English-speaking world',
    summary:
      'The chapter covers varieties of English, cultural perspectives, media literacy and source evaluation, and how to compare cultures without stereotyping.',
    concepts: ['variety of English', 'cultural perspective', 'media literacy', 'source evaluation', 'stereotype'],
    intro: [
      'English is spoken by far more people as a second or additional language than as a first language. That shapes how the language is used and valued.',
      'This chapter looks at cultural perspectives and gives tools for evaluating media in English.',
    ],
    parts: [
      {
        heading: '1. Varieties of English',
        paragraphs: [
          'English has many standard varieties, including British, American and Australian English. They differ in spelling, vocabulary and sometimes grammar.',
          'British English writes "colour" and "organise", while American English writes "color" and "organize". Neither is more correct, but a text should be consistent.',
          'English also functions as a lingua franca, a shared language between speakers who do not share a first language. In that use, clarity matters more than native-like accent.',
        ],
      },
      {
        heading: '2. Cultural perspectives',
        paragraphs: [
          'Culture shapes what is considered polite, direct or appropriate. In some contexts directness is valued, in others indirectness shows respect.',
          'Texts from English-speaking countries carry their own assumptions about history, institutions and values. Recognising them helps you read critically.',
          'Comparing cultures is most useful when you look at specific practices rather than general claims about "a people".',
        ],
      },
      {
        heading: '3. Media literacy and sources',
        paragraphs: [
          'Ask who produced a text, for which audience and with what purpose. Advertising, opinion pieces and news reports follow different conventions.',
          'Check whether a claim is supported by a named source and whether other outlets report the same thing. A single viral post is weak evidence.',
          'Pay attention to framing: which facts are included, which are left out, and which words carry evaluation.',
        ],
      },
      {
        heading: '4. Comparing without stereotyping',
        paragraphs: [
          'A stereotype reduces a group to a few fixed traits. It often contains a grain of truth but ignores variation within the group.',
          'Compare specific phenomena with clear examples: school schedules, greeting routines, food traditions. Specify who, where and when.',
          'Use hedging when generalising: "in many British schools", "tends to", "in my experience". It makes claims more accurate and more honest.',
        ],
      },
    ],
    model: {
      title: 'Model: evaluating a media text',
      formula: 'producer + purpose + audience + evidence ⇒ credibility',
      symbols: [
        { symbol: 'framing', meaning: 'which facts and words are included or left out' },
        { symbol: 'lingua franca', meaning: 'shared language between speakers of different first languages' },
        { symbol: 'stereotype', meaning: 'fixed and simplified image of a group' },
      ],
      note: 'Consistency matters more than choosing a particular variety. Mixing British and American spelling looks careless.',
    },
    process: {
      title: 'Analyse a media text',
      steps: [
        { label: '1. Identify the producer', text: 'Who made the text and who pays for it?' },
        { label: '2. Identify the purpose', text: 'To inform, persuade, sell or entertain?' },
        { label: '3. Study the framing', text: 'Which facts are emphasised and which are absent?' },
        { label: '4. Check the evidence', text: 'Are sources named and can the claims be verified?' },
        { label: '5. Compare sources', text: 'Do independent outlets report the same facts?' },
      ],
      note: 'Being critical is not the same as being negative. A credible text can still be analysed for its choices.',
    },
    example: {
      title: 'Worked example: two reports of one event',
      steps: [
        { label: '1. Text A', text: 'A headline says "Students demand change" and quotes three activists.' },
        { label: '2. Text B', text: 'A headline says "School disrupted by protest" and quotes the head teacher only.' },
        { label: '3. Framing', text: 'Text A frames the event as a demand for change, Text B as a disruption.' },
        { label: '4. Evidence', text: 'Both use real quotes, but each selects voices that support its framing.' },
        { label: '5. Conclusion', text: 'Reading both gives a fuller picture than either text alone.' },
      ],
    },
    misconceptions: [
      { myth: 'British English is more correct than American English.', correction: 'Both are standard varieties. The important thing is consistency within a text.' },
      { myth: 'A native speaker always writes better English.', correction: 'Writing quality depends on clarity, structure and audience awareness, not on being a native speaker.' },
      { myth: 'Cultural comparisons are objective if they are general.', correction: 'General claims hide variation. Specific, hedged comparisons are more accurate.' },
      { myth: 'A viral post is reliable if many people share it.', correction: 'Popularity is not evidence. Sources and claims must be checked.' },
    ],
    exam: [
      'Describe differences between varieties of English.',
      'Keep spelling and vocabulary consistent.',
      'Explain what a lingua franca is.',
      'Analyse the framing of a media text.',
      'Evaluate the credibility of a source.',
      'Compare cultures with specific and hedged claims.',
    ],
    inquiry: 'Compare two English-language news reports of the same event and describe how each frames it.',
    assessment:
      'You show that you can discuss cultural perspectives with nuance and evaluate media texts using evidence.',
  },
};

export const engelska1Chapters = Object.entries(engelska1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
