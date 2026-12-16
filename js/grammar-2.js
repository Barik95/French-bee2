window.GRAMMAR = (window.GRAMMAR || []).concat([
{
  id: 'g08', level: 'B1', title: 'Conditional present',
  summary: 'Polite requests, hypotheticals, and si + imparfait + conditionnel.',
  sections: [
    { h: 'How it is built', html: '<p>Use the <b>future stem</b> and add the imparfait endings <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p><p>parler → je <b>parlerais</b>, nous <b>parlerions</b>, ils <b>parleraient</b></p><p>The irregular stems are the same as the future: être → serais, avoir → aurais, aller → irais, faire → ferais, pouvoir → pourrais, vouloir → voudrais, savoir → saurais. Falloir gives il faudrait.</p>' },
    { h: 'Polite requests', html: '<p>Use the conditional to soften a request: <i>Je voudrais un café.</i> · <i>Pourriez-vous m\'aider ?</i></p>' },
    { h: 'Hypothesis', html: '<p>Si + imparfait, then conditionnel: <i>Si j\'avais le temps, je voyagerais.</i></p><p class="tip">Never use the conditional after si. Si je <b>serais</b> is wrong; si j\'<b>étais</b> is correct.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je ___ un café, s\'il vous plaît.', options: ['voudrais', 'veux'], answer: 0, explain: 'Voudrais is the polite form for an order.' },
    { type: 'fill', q: 'Si j\'___ de l\'argent, j\'achèterais une maison. (avoir)', answers: ['avais'], explain: 'Si + imparfait: avais, followed by the conditional.' },
    { type: 'fill', q: 'Nous ___ venir avec vous. (aimer)', answers: ['aimerions'], explain: 'Conditional: aimer + imparfait endings: aimerions.' },
    { type: 'type', prompt: 'I would like to speak French better.', answers: ['Je voudrais mieux parler français.', 'Je voudrais mieux parler le français.'], explain: 'Voudrais expresses the wish politely.' },
    { type: 'mcq', q: 'Si tu venais, on ___ manger ensemble.', options: ['pourrait', 'pourrais'], answer: 0, explain: 'The main clause is on pourrait: third person singular.' },
    { type: 'reorder', q: 'Could you help me, please?', words: ['Pourriez-vous', 'm\'aider,', 's\'il', 'vous', 'plaît', '?'], answers: ['Pourriez-vous m\'aider, s\'il vous plaît ?'], explain: 'Pourriez-vous is the polite conditional of pouvoir.' },
    { type: 'fix', q: 'Correct the sentence: Si j\'aurais le temps, je viendrais.', answers: ['Si j\'avais le temps, je viendrais.'], explain: 'After si, use the imparfait, never the conditional: si j\'avais.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['je serais', 'I would be'], ['ils auraient', 'they would have'], ['tu pourrais', 'you could'], ['il faudrait', 'it would be necessary']], explain: 'Conditional forms use the future stems you already know.' }
  ]
},
{
  id: 'g09', level: 'B1', title: 'Subjunctive: the present',
  summary: 'After il faut que, vouloir que, pour que, bien que and similar expressions, use the subjunctive.',
  sections: [
    { h: 'How it is built', html: '<p>Take the <b>ils</b> form of the present, remove <b>-ent</b>, and add <b>-e, -es, -e, -ions, -iez, -ent</b>.</p><p>que je parl<b>e</b> · que nous parl<b>ions</b> · qu\'ils parl<b>ent</b></p><p>Irregular stems: <b>être</b> → que je sois, que nous soyons, qu\'il soit · <b>avoir</b> → que j\'aie, qu\'il ait, que nous ayons · <b>aller</b> → que j\'aille, que nous allions · <b>faire</b> → que je fasse · <b>pouvoir</b> → que je puisse · <b>savoir</b> → que je sache · <b>vouloir</b> → que je veuille.</p>' },
    { h: 'Common triggers', html: '<ul><li>il faut que, il est important que</li><li>vouloir que, aimer mieux que</li><li>bien que, pour que, avant que, jusqu\'à ce que</li><li>je ne pense pas que, je doute que</li></ul><p class="tip">Même si takes the indicative: même s\'il pleut.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Il faut que tu ___ tes devoirs. (faire)', options: ['fasses', 'fais'], answer: 0, explain: 'After il faut que: the subjunctive of faire is fasses.' },
    { type: 'fill', q: 'Je veux que vous ___ à l\'heure. (être)', answers: ['soyez'], explain: 'Être in the subjunctive: que vous soyez.' },
    { type: 'fill', q: 'Bien qu\'il ___ fatigué, il travaille. (être)', answers: ['soit'], explain: 'Bien que always takes the subjunctive: qu\'il soit.' },
    { type: 'mcq', q: 'Je ne pense pas qu\'il ___ aujourd\'hui. (venir)', options: ['vienne', 'viendra'], answer: 0, explain: 'A negative opinion (ne pas penser que) takes the subjunctive.' },
    { type: 'type', prompt: 'I want you to come with me.', answers: ['Je veux que tu viennes avec moi.'], explain: 'Vouloir que + subjunctive: viennes.' },
    { type: 'mcq', q: 'Il faut que nous ___ maintenant. (partir)', options: ['partons', 'partions'], answer: 1, explain: 'Nous partions is the subjunctive of partir. The indicative partons is the wrong mood here.' },
    { type: 'fix', q: 'Correct the sentence: Il faut que tu es là.', answers: ['Il faut que tu sois là.'], explain: 'Être in the subjunctive: que tu sois.' },
    { type: 'reorder', q: 'Even though it is raining, we go out.', words: ['Bien', 'qu\'il', 'pleuve,', 'nous', 'sortons.'], answers: ['Bien qu\'il pleuve, nous sortons.'], explain: 'Pleuvoir in the subjunctive: qu\'il pleuve.' }
  ]
},
{
  id: 'g10', level: 'B1', title: 'Relative pronouns: qui, que, dont, où, lequel',
  summary: 'Join two clauses without repeating the noun. The choice depends on the role of the noun in the second clause.',
  sections: [
    { h: 'Qui and que', html: '<p><b>Qui</b> is the subject of the second clause: la femme <b>qui</b> parle.</p><p><b>Que</b> is the object: le film <b>que</b> j\'ai vu.</p>' },
    { h: 'Dont', html: '<p><b>Dont</b> replaces <b>de + noun</b> (parler de, avoir besoin de, avoir peur de): le livre <b>dont</b> je parle = le livre dont je parle.</p>' },
    { h: 'Où and lequel', html: '<p><b>Où</b> means where or when: la ville <b>où</b> je suis né.</p><p><b>Lequel</b> (laquelle, lesquels, lesquelles) is used after a preposition, and agrees with the noun: la maison dans <b>laquelle</b> j\'habite.</p><p class="tip">Ce qui and ce que mean what: je ne sais pas ce que tu veux.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'La femme ___ parle est ma mère.', options: ['qui', 'que'], answer: 0, explain: 'The relative pronoun is the subject of parle, so qui.' },
    { type: 'mcq', q: 'Le livre ___ je parle est très bon.', options: ['dont', 'que'], answer: 0, explain: 'Parler de: dont replaces de + the noun.' },
    { type: 'fill', q: 'La ville ___ je suis né est petite.', answers: ['où'], explain: 'Où refers to a place.' },
    { type: 'fill', q: 'Le film ___ j\'ai vu hier était excellent.', answers: ['que'], explain: 'Que is the object of vu.' },
    { type: 'type', prompt: 'The man I told you about is coming.', answers: ['L\'homme dont je t\'ai parlé arrive.'], explain: 'Parler de → dont.' },
    { type: 'reorder', q: 'This is the city where I grew up.', words: ['C\'est', 'la', 'ville', 'où', 'j\'ai', 'grandi.'], answers: ['C\'est la ville où j\'ai grandi.'], explain: 'Où refers to the place.' },
    { type: 'mcq', q: 'La maison dans ___ j\'habite est grande.', options: ['laquelle', 'qui'], answer: 0, explain: 'After a preposition with a thing, use lequel forms: laquelle (feminine).' },
    { type: 'fix', q: 'Correct the sentence: C\'est l\'homme que je parle.', answers: ['C\'est l\'homme dont je parle.'], explain: 'Parler de → dont, not que.' }
  ]
},
{
  id: 'g11', level: 'B1', title: 'Pronominal verbs',
  summary: 'Verbs with se (se lever, s\'ennuyer, se souvenir): how to form them and how the past participle agrees.',
  sections: [
    { h: 'Present', html: '<p>Add the reflexive pronoun <b>me, te, se, nous, vous, se</b> before the verb: je <b>me</b> lève · elle <b>s\'</b>appelle · nous <b>nous</b> souvenons.</p>' },
    { h: 'Passé composé', html: '<p>Use <b>être</b> as the auxiliary. The participle agrees with the subject: elle s\'est <b>lavée</b>, ils se sont <b>couchés</b>.</p><p class="tip">If the reflexive pronoun is an indirect object, there is no agreement: ils se sont parlé (parler à).</p>' },
    { h: 'Common verbs', html: '<ul><li>s\'ennuyer (to be bored)</li><li>se souvenir de (to remember)</li><li>se dépêcher (to hurry)</li><li>se sentir bien (to feel good)</li><li>s\'appeler (to be called)</li></ul><p>Imperative: lève-<b>toi</b>, levez-<b>vous</b>.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je ___ lève à sept heures.', options: ['me', 'te'], answer: 0, explain: 'Je takes me.' },
    { type: 'fill', q: 'Elle ___ Claire. (s\'appeler)', answers: ['s\'appelle'], explain: 'Elle s\'appelle: the pronoun comes before the verb.' },
    { type: 'mcq', q: 'Elles ___ bien amusées.', options: ['se sont', 'ont'], answer: 0, explain: 'Pronominal verbs take être: elles se sont amusées (the participle agrees with the subject).' },
    { type: 'fill', q: 'Nous ___ de ce jour. (se souvenir)', answers: ['nous souvenons'], explain: 'Nous nous souvenons de ce jour.' },
    { type: 'type', prompt: 'I\'m bored at work.', answers: ['Je m\'ennuie au travail.', 'Je m\'ennuie dans mon travail.'], explain: 'S\'ennuyer takes the pronoun me for je.' },
    { type: 'mcq', q: 'Ils ___ parlé au téléphone.', options: ['se sont parlé', 'se sont parlés'], answer: 0, explain: 'Parler à takes an indirect object, so no agreement.' },
    { type: 'reorder', q: 'Get up now! (formal)', words: ['Levez-vous', 'maintenant', '!'], answers: ['Levez-vous maintenant !'], explain: 'The imperative puts vous after the verb with a hyphen.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['je me lave', 'I wash (myself)'], ['elle s\'est couchée', 'she went to bed'], ['nous nous sommes rencontrés', 'we met'], ['tu te dépêches', 'you hurry']], explain: 'The reflexive pronoun is part of the verb and shows the action is done to oneself or to each other.' }
  ]
},
{
  id: 'g12', level: 'B1', title: 'The passive voice',
  summary: 'Être + past participle, with par or de. Use it when the agent is not the focus.',
  sections: [
    { h: 'How it is built', html: '<p>Subject + <b>être</b> (in any tense) + past participle, which agrees with the subject: la lettre <b>est écrite</b> par ma mère.</p><p>Présent: le gâteau <b>est mangé</b> · Passé composé: le gâteau <b>a été mangé</b> · Imparfait: le gâteau <b>était mangé</b>.</p>' },
    { h: 'Par or de', html: '<p>Use <b>par</b> for the agent of an action: le livre est écrit <b>par</b> un auteur. Use <b>de</b> for feelings or states: elle est aimée <b>de</b> tous.</p><p class="tip">Common in French: il est connu de tous (known by everyone).</p>' },
    { h: 'Alternative: on', html: '<p>French often avoids the passive with <b>on</b>: On parle français ici. = Le français est parlé ici.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Le gâteau ___ mangé par les enfants.', options: ['a été', 'est été'], answer: 0, explain: 'Passive in the passé composé: a été mangé.' },
    { type: 'fill', q: 'Cette lettre ___ par ma mère. (écrire)', answers: ['est écrite'], explain: 'Agreement with the feminine subject lettre: écrite.' },
    { type: 'fill', q: 'Les portes ___ fermées à minuit.', answers: ['sont'], explain: 'Passive: les portes sont fermées (plural).' },
    { type: 'type', prompt: 'The house was built in 1900.', answers: ['La maison a été construite en 1900.'], explain: 'Passé composé passive: a été construite (agrees with maison).' },
    { type: 'mcq', q: 'Il est très connu ___ ses lecteurs.', options: ['de', 'par'], answer: 0, explain: 'Connu de: a state, so de.' },
    { type: 'reorder', q: 'The report has been finished.', words: ['Le', 'rapport', 'a', 'été', 'terminé.'], answers: ['Le rapport a été terminé.'], explain: 'Passé composé of être + participle: a été terminé.' },
    { type: 'fix', q: 'Correct the sentence: Les enfants sont emmené à l\'école.', answers: ['Les enfants sont emmenés à l\'école.'], explain: 'The participle agrees with the plural subject: emmenés.' },
    { type: 'mcq', q: 'Active: "On parle français ici." Which is the passive?', options: ['Le français est parlé ici.', 'Le français parle ici.'], answer: 0, explain: 'Être + parlé agrees with français.' }
  ]
},
{
  id: 'g13', level: 'B1', title: 'Gerund and participe présent',
  summary: 'En + -ant to show two actions at the same time, or a way of doing something.',
  sections: [
    { h: 'How it is built', html: '<p>Take the <b>nous</b> form of the present, remove <b>-ons</b>, and add <b>-ant</b>: parlons → parlant, finissons → finissant.</p><p>Irregular: être → étant, avoir → ayant, savoir → sachant.</p>' },
    { h: 'En + -ant', html: '<p>Use <b>en + -ant</b> for two things happening at once, or the means by which something is done. The subject must be the same in both clauses.</p><p>J\'apprends en <b>écoutant</b> la radio. · En <b>marchant</b>, j\'écoute de la musique.</p><p class="tip">Tout en + -ant emphasises that both happen at the same time: tout en travaillant.</p>' },
    { h: 'As an adjective', html: '<p>Some -ant forms are adjectives: un enfant <b>charmant</b>, un film <b>passionnant</b>. These agree with the noun.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'J\'ai appris le français ___ des films.', options: ['en regardant', 'regardant'], answer: 0, explain: 'En + -ant shows the means: en regardant.' },
    { type: 'fill', q: 'En ___ (rentrer), j\'ai acheté du pain.', answers: ['rentrant'], explain: 'Rentrer → rentrant (nous rentrons → rentrant).' },
    { type: 'fill', q: 'Il a ri en ___ (lire) le journal.', answers: ['lisant'], explain: 'Lire → lisant (nous lisons → lisant).' },
    { type: 'type', prompt: 'While walking, I listen to music.', answers: ['En marchant, j\'écoute de la musique.'], explain: 'En marchant: same subject, two actions at once.' },
    { type: 'mcq', q: 'Ce film est ___.', options: ['passionnant', 'passionnent'], answer: 0, explain: 'Passionnant is the adjective form; passionnent is a verb form.' },
    { type: 'reorder', q: 'By listening carefully, you will understand.', words: ['En', 'écoutant', 'attentivement,', 'tu', 'comprendras.'], answers: ['En écoutant attentivement, tu comprendras.'], explain: 'En + participle present, then the future.' },
    { type: 'fix', q: 'Correct the sentence: Il a mangé en regardent la télé.', answers: ['Il a mangé en regardant la télé.'], explain: 'Use the participle present (regardant), not the verb form regardent.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['en travaillant', 'by working'], ['en étant', 'by being'], ['en sachant', 'by knowing'], ['en parlant', 'by speaking']], explain: 'Note the irregular stems: étant, sachant.' }
  ]
}
]);
