// Engelska – nivå 5 (Gy25).
//
// Four chapters: argumentation and rhetoric, analysing literary and non-fiction
// texts, academic writing and the English-speaking world.

export const engelska5 = {
  'argumentation-and-rhetoric': {
    title: 'Argumentation and rhetoric',
    summary:
      'This chapter covers how arguments are built and evaluated, how rhetorical appeals work and how to write and speak persuasively without distorting the facts.',
    concepts: ['claim', 'premise', 'rhetorical appeal', 'fallacy', 'rebuttal'],
    intro: [
      'At level 5 you are expected to analyse arguments, not only produce them.',
      'This chapter covers the structure of arguments and the techniques that make them persuasive.',
    ],
    parts: [
      {
        heading: '1. Argument structure',
        paragraphs: [
          'An argument consists of a claim supported by premises, and sometimes an implicit assumption linking them.',
          'Validity concerns the form of the argument, while soundness also requires true premises.',
          'Deductive arguments aim at certainty, inductive arguments at probability.',
          'Reconstructing an argument in premise-conclusion form exposes weak links that are easy to miss in prose.',
        ],
      },
      {
        heading: '2. Rhetorical appeals',
        paragraphs: [
          'Ethos concerns the credibility of the speaker, built through expertise and fairness.',
          'Pathos appeals to emotion and values, and is effective because decisions are rarely purely rational.',
          'Logos appeals to reason and evidence, and is the part an academic text must prioritise.',
          'The three appeals work together; a text that relies only on pathos tends to feel manipulative.',
        ],
      },
      {
        heading: '3. Common fallacies',
        paragraphs: [
          'Ad hominem attacks the person instead of the argument.',
          'A false dilemma presents two options when more exist.',
          'A straw man misrepresents the opposing view so that it is easier to defeat.',
          'Appeals to popularity or authority are fallacies when they replace evidence rather than support it.',
        ],
      },
      {
        heading: '4. Rebuttal',
        paragraphs: [
          'A strong rebuttal addresses the strongest version of the opposing argument.',
          'Conceding valid points makes the remaining disagreement clearer and more credible.',
          'Evidence should be relevant, sufficient and drawn from identifiable sources.',
          'Persuasion that depends on distortion tends to fail once the audience checks the facts.',
        ],
      },
    ],
    model: {
      title: 'Model: argument analysis',
      formula: 'claim + premises + assumption + evaluation',
      symbols: [
        { symbol: 'premise', meaning: 'a reason offered in support of a claim' },
        { symbol: 'ethos', meaning: 'persuasion through the credibility of the speaker' },
        { symbol: 'fallacy', meaning: 'an error in reasoning that weakens an argument' },
      ],
      note: 'Identifying the unstated assumption is often the fastest way to find where an argument fails.',
    },
    process: {
      title: 'Analyse an argument',
      steps: [
        { label: '1. Find the claim', text: 'What is the author trying to convince you of?' },
        { label: '2. List the premises', text: 'Which reasons are stated, and which are implied?' },
        { label: '3. Test the link', text: 'Do the premises actually support the claim?' },
        { label: '4. Check the evidence', text: 'Are the sources relevant and sufficient?' },
        { label: '5. Evaluate', text: 'Is the argument sound, and which objection is strongest?' },
      ],
      note: 'Separate the question of whether you agree from the question of whether the argument works.',
    },
    example: {
      title: 'Worked example: an argument about homework',
      steps: [
        { label: '1. Claim', text: 'Homework should be abolished in primary school.' },
        { label: '2. Premises', text: 'Homework increases inequality and shows little benefit at that age.' },
        { label: '3. Assumption', text: 'The benefits cannot be achieved in other ways, such as in-class practice.' },
        { label: '4. Evidence', text: 'Studies support the inequality claim more strongly than the benefit claim.' },
        { label: '5. Evaluation', text: 'The argument is partly sound but needs a stronger premise about alternatives.' },
      ],
    },
    misconceptions: [
      { myth: 'Emotion has no place in argument.', correction: 'Emotion can support a case, but it cannot replace evidence.' },
      { myth: 'A valid argument proves its conclusion is true.', correction: 'Validity guarantees the conclusion only if the premises are true.' },
      { myth: 'Attacking an opponent’s motives wins the argument.', correction: 'Motives are irrelevant to whether the reasoning holds.' },
      { myth: 'A widely accepted claim needs no evidence.', correction: 'Popularity is not evidence, even when the claim happens to be true.' },
    ],
    exam: [
      'Be able to reconstruct an argument in premise-conclusion form.',
      'Be able to explain ethos, pathos and logos.',
      'Be able to identify three common fallacies.',
      'Be able to distinguish validity from soundness.',
      'Be able to write a rebuttal of the strongest objection.',
      'Be able to evaluate the evidence used in an argument.',
    ],
    inquiry: 'Analyse an opinion piece and reconstruct its argument, then write a rebuttal of its strongest point.',
    assessment:
      'You show you have the topic when you can analyse an argument and evaluate it using evidence rather than opinion.',
  },

  'analysing-texts': {
    title: 'Analysing literary and non-fiction texts',
    summary:
      'This chapter covers how to analyse narrative technique, character, setting, theme and style in fiction, and how to analyse argument and style in non-fiction.',
    concepts: ['narrative perspective', 'characterisation', 'setting', 'theme', 'style'],
    intro: [
      'Analysis explains how a text creates meaning rather than merely summarising what happens.',
      'This chapter covers the tools used to analyse both fiction and non-fiction.',
    ],
    parts: [
      {
        heading: '1. Narrative technique',
        paragraphs: [
          'First-person narration gives direct access to one consciousness but limits what can be known.',
          'Third-person omniscient narration can move between characters and reveal what they cannot see.',
          'Narrative distance describes how close the reader is to a character’s thoughts and feelings.',
          'Shifts in time, such as flashbacks, shape how the reader interprets events.',
        ],
      },
      {
        heading: '2. Character and setting',
        paragraphs: [
          'Characterisation can be direct, through description, or indirect, through actions and speech.',
          'Characters are often defined by conflict, whether internal or with others.',
          'Setting contributes to mood and can symbolise social conditions.',
          'Minor characters often serve to reveal something about the protagonist.',
        ],
      },
      {
        heading: '3. Theme and symbol',
        paragraphs: [
          'Theme is the idea a text explores, expressed through recurring patterns rather than stated once.',
          'Symbols carry meaning beyond their literal sense and depend on context to work.',
          'Motifs are repeated images or details that build a pattern across a text.',
          'An interpretation of theme must be supported by several details, not one isolated line.',
        ],
      },
      {
        heading: '4. Style in non-fiction',
        paragraphs: [
          'Sentence length, register and figurative language create a writer’s style.',
          'A formal register can signal authority, while a conversational one can build closeness with the reader.',
          'Rhetorical devices such as tricolon and antithesis make ideas memorable.',
          'Analysing style means connecting language choices to effect, not just naming devices.',
        ],
      },
    ],
    model: {
      title: 'Model: analytical paragraph',
      formula: 'point + evidence + technique + effect',
      symbols: [
        { symbol: 'narrative distance', meaning: 'how close the narration is to a character’s mind' },
        { symbol: 'motif', meaning: 'a recurring image or detail that builds meaning' },
        { symbol: 'antithesis', meaning: 'placing contrasting ideas side by side for effect' },
      ],
      note: 'Naming a device is not analysis. The analysis lies in explaining the effect it creates.',
    },
    process: {
      title: 'Write a text analysis',
      steps: [
        { label: '1. Read twice', text: 'Once for the story or argument, once for technique.' },
        { label: '2. Choose a focus', text: 'Pick one aspect, such as narration, setting or style.' },
        { label: '3. Select evidence', text: 'Choose two or three quotations that support your point.' },
        { label: '4. Explain the effect', text: 'Connect each technique to the meaning it creates.' },
        { label: '5. Conclude', text: 'State what the analysis shows about the text as a whole.' },
      ],
      note: 'One well-explained quotation is worth more than five listed without comment.',
    },
    example: {
      title: 'Worked example: analysing a short story',
      steps: [
        { label: '1. Focus', text: 'The use of first-person narration in a story about leaving home.' },
        { label: '2. Evidence', text: 'The narrator repeats the phrase I remember at the start of each section.' },
        { label: '3. Technique', text: 'Repetition and a retrospective voice create distance from the events.' },
        { label: '4. Effect', text: 'The reader senses that the narrator is trying to control a painful memory.' },
        { label: '5. Conclusion', text: 'The narration makes the story about remembering rather than about leaving.' },
      ],
    },
    misconceptions: [
      { myth: 'Analysis means summarising the plot.', correction: 'Summary retells events. Analysis explains how the text creates meaning.' },
      { myth: 'A symbol means whatever the reader wants.', correction: 'Interpretations must be supported by evidence from the text and its context.' },
      { myth: 'Naming a device is enough for analysis.', correction: 'The value lies in explaining the effect of the device.' },
      { myth: 'Style is separate from meaning.', correction: 'Style is one of the main ways a text creates meaning.' },
    ],
    exam: [
      'Be able to describe different narrative perspectives.',
      'Be able to explain how characterisation works.',
      'Be able to discuss the function of setting.',
      'Be able to distinguish theme from plot.',
      'Be able to analyse a writer’s style with evidence.',
      'Be able to write an analytical paragraph using point, evidence and effect.',
    ],
    inquiry: 'Write an analysis of a short story or an article, focusing on one technique and its effect.',
    assessment:
      'You show you have the topic when you can explain how a text creates meaning using evidence from the text.',
  },

  'academic-writing': {
    title: 'Academic writing',
    summary:
      'This chapter covers essay structure, thesis statements, paragraph development, citation and the conventions of academic English.',
    concepts: ['thesis statement', 'topic sentence', 'citation', 'cohesion', 'objectivity'],
    intro: [
      'Academic writing has conventions that help a reader follow an argument and check its sources.',
      'This chapter covers how to structure an essay and how to use sources responsibly.',
    ],
    parts: [
      {
        heading: '1. The essay and its thesis',
        paragraphs: [
          'A thesis statement presents the main claim of the essay in one or two sentences.',
          'The thesis should be specific enough to be arguable rather than obviously true.',
          'The introduction provides context, states the thesis and indicates how the essay will proceed.',
          'The conclusion returns to the thesis and shows what the analysis has established.',
        ],
      },
      {
        heading: '2. Paragraph development',
        paragraphs: [
          'Each body paragraph develops one point, introduced by a topic sentence.',
          'Evidence is followed by explanation that connects it to the paragraph’s point.',
          'A concluding sentence can link the paragraph to the next stage of the argument.',
          'Paragraphs that contain several unrelated points weaken the essay’s coherence.',
        ],
      },
      {
        heading: '3. Using sources',
        paragraphs: [
          'Quotations should be integrated into your own sentence rather than dropped in unexplained.',
          'Paraphrasing means expressing an idea in your own words while crediting the source.',
          'Citation allows a reader to locate the source and separates your ideas from those of others.',
          'Plagiarism includes copying structure and wording without acknowledgement, not only direct quotation.',
        ],
      },
      {
        heading: '4. Academic style',
        paragraphs: [
          'Academic English tends to be precise, impersonal and cautious in its claims.',
          'Hedging expressions such as suggests and indicates reflect the limits of the evidence.',
          'Contractions, slang and rhetorical questions are usually avoided in formal academic prose.',
          'Consistency in terminology helps the reader follow a technical argument.',
        ],
      },
    ],
    model: {
      title: 'Model: body paragraph',
      formula: 'topic sentence + evidence + explanation + link',
      symbols: [
        { symbol: 'thesis', meaning: 'the essay’s main claim, stated early' },
        { symbol: 'hedging', meaning: 'language that limits the strength of a claim' },
        { symbol: 'paraphrase', meaning: 'restating a source’s idea in your own words' },
      ],
      note: 'Every paragraph should be traceable to the thesis. If it is not, either the paragraph or the thesis needs revising.',
    },
    process: {
      title: 'Write an academic essay',
      steps: [
        { label: '1. Formulate the question', text: 'What exactly is the essay answering?' },
        { label: '2. Draft a thesis', text: 'State a specific claim that can be argued.' },
        { label: '3. Plan paragraphs', text: 'One point per paragraph, in a logical order.' },
        { label: '4. Integrate sources', text: 'Quote and paraphrase with accurate citation.' },
        { label: '5. Revise', text: 'Check the argument, the cohesion and the referencing.' },
      ],
      note: 'Write the thesis before the outline and revise both afterwards. The argument usually changes as you write.',
    },
    example: {
      title: 'Worked example: a paragraph on social media',
      steps: [
        { label: '1. Topic sentence', text: 'Social media changes how young people form their sense of identity.' },
        { label: '2. Evidence', text: 'A study reports that adolescents compare themselves with curated images.' },
        { label: '3. Explanation', text: 'Comparison with selected highlights can distort self-perception.' },
        { label: '4. Link', text: 'This suggests that the effect depends on how platforms are used, not only on time spent.' },
        { label: '5. Citation', text: 'The source is cited so the reader can check the claim.' },
      ],
    },
    misconceptions: [
      { myth: 'A thesis should state an obvious fact.', correction: 'A thesis must be arguable. A statement no one disputes gives nothing to prove.' },
      { myth: 'Paraphrasing does not need a reference.', correction: 'Ideas taken from a source require citation even when the wording is your own.' },
      { myth: 'Academic writing should sound complicated.', correction: 'Clarity and precision matter more than complexity.' },
      { myth: 'Quotations speak for themselves.', correction: 'Every quotation needs explanation connecting it to your point.' },
    ],
    exam: [
      'Be able to write a specific and arguable thesis statement.',
      'Be able to structure an essay with introduction, body and conclusion.',
      'Be able to write a body paragraph with evidence and explanation.',
      'Be able to integrate quotations into your own sentences.',
      'Be able to paraphrase with correct citation.',
      'Be able to use hedging appropriate to the evidence.',
    ],
    inquiry: 'Write a short academic essay with a thesis, three body paragraphs and correct citation.',
    assessment:
      'You show you have the topic when you can build an argued essay with coherent paragraphs and responsible use of sources.',
  },

  'the-english-speaking-world': {
    title: 'The English-speaking world',
    summary:
      'This chapter covers the global spread of English, varieties of English, postcolonial perspectives and the role of English in culture and politics.',
    concepts: ['world Englishes', 'lingua franca', 'postcolonial', 'language policy', 'globalisation'],
    intro: [
      'English is used by far more second-language speakers than first-language speakers, which changes what the language is.',
      'This chapter covers the global role of English and the debates that follow from it.',
    ],
    parts: [
      {
        heading: '1. Varieties of English',
        paragraphs: [
          'English exists in many standard varieties, including British, American, Australian and Indian English.',
          'Varieties differ in pronunciation, vocabulary and grammar, and none is linguistically superior.',
          'Accent is often used as a marker of identity and social belonging.',
          'Judgements about correct English usually reflect social attitudes rather than linguistic facts.',
        ],
      },
      {
        heading: '2. English as a global language',
        paragraphs: [
          'English functions as a lingua franca in trade, science and international organisations.',
          'Its position reflects historical power, especially British colonialism and later American influence.',
          'A common language lowers communication costs but can disadvantage those who do not speak it.',
          'Research published only in English may exclude knowledge produced in other languages.',
        ],
      },
      {
        heading: '3. Colonial and postcolonial perspectives',
        paragraphs: [
          'Colonial education systems spread English while suppressing local languages.',
          'Postcolonial writers often use English to challenge the history that brought it there.',
          'Language choice in literature can be a political statement.',
          'Debates about which English is taught continue in many countries.',
        ],
      },
      {
        heading: '4. Culture and media',
        paragraphs: [
          'English-language media shape global narratives and circulate cultural values.',
          'Translation and local adaptation mean that global cultural products are rarely received unchanged.',
          'Digital platforms allow minority languages to find audiences but also favour dominant languages.',
          'Language policy decisions affect education, employment and access to information.',
        ],
      },
    ],
    model: {
      title: 'Model: language spread',
      formula: 'history + power + institutions + technology',
      symbols: [
        { symbol: 'world Englishes', meaning: 'the recognised varieties of English worldwide' },
        { symbol: 'lingua franca', meaning: 'a shared language between speakers of different first languages' },
        { symbol: 'language policy', meaning: 'official decisions about which languages are used and taught' },
      ],
      note: 'The spread of a language is never only a linguistic process. It follows political and economic power.',
    },
    process: {
      title: 'Discuss the role of English',
      steps: [
        { label: '1. Define the question', text: 'For example, whether universities should teach only in English.' },
        { label: '2. Identify stakeholders', text: 'Who benefits, and who is disadvantaged?' },
        { label: '3. Gather examples', text: 'Find cases that show the effects in practice.' },
        { label: '4. Weigh the arguments', text: 'Which considerations are strongest, and why?' },
        { label: '5. Reach a conclusion', text: 'State a position and acknowledge its limits.' },
      ],
      note: 'Distinguish between what is documented and what is a value judgement about what should happen.',
    },
    example: {
      title: 'Worked example: English at university',
      steps: [
        { label: '1. Question', text: 'Should all university courses be taught in English?' },
        { label: '2. Stakeholders', text: 'International students gain access; local students may struggle with depth.' },
        { label: '3. Examples', text: 'Courses with English literature but seminars in the local language.' },
        { label: '4. Arguments', text: 'Internationalisation is weighed against comprehension and language development.' },
        { label: '5. Conclusion', text: 'A mixed model may serve both goals better than a single rule.' },
      ],
    },
    misconceptions: [
      { myth: 'British English is the only correct form.', correction: 'Several standard varieties exist, each valid in its own context.' },
      { myth: 'A global language benefits everyone equally.', correction: 'It lowers some barriers while creating advantages for native speakers.' },
      { myth: 'Language spread is only about communication.', correction: 'It is tied to history, power and institutional decisions.' },
      { myth: 'Local languages disappear because they are less useful.', correction: 'Language loss often results from policy and unequal status rather than from inherent usefulness.' },
    ],
    exam: [
      'Be able to describe several varieties of English.',
      'Be able to explain what a lingua franca is.',
      'Be able to discuss the historical reasons for the spread of English.',
      'Be able to describe postcolonial perspectives on English.',
      'Be able to analyse who benefits from English as a global language.',
      'Be able to discuss language policy with evidence and nuance.',
    ],
    inquiry: 'Investigate how English is used in one area of society and discuss the advantages and disadvantages.',
    assessment:
      'You show you have the topic when you can discuss the global role of English with evidence and awareness of power.',
  },
};

export const engelska5Chapters = Object.entries(engelska5).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
