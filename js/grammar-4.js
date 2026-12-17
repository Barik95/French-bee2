window.GRAMMAR = (window.GRAMMAR || []).concat([
{
  id: 'a01', level: 'B1', title: 'The plus-que-parfait (pluperfect)',
  summary: 'An action completed before another past action. Imperfect of avoir or être, then the past participle.',
  sections: [
    { h: 'How it is built', html: '<p>Imparfait of <b>avoir</b> or <b>être</b> + past participle: j\'<b>avais</b> mangé · nous <b>étions</b> partis.</p><p>Agreement is the same as the passé composé: elle était <b>partie</b>.</p>' },
    { h: 'When to use it', html: '<p>Use it for the earlier of two past events: <i>Quand je suis arrivé, il était déjà parti.</i> The arrival (passé composé) is the later event; the leaving (plus-que-parfait) is earlier.</p>' },
    { h: 'Good practice', html: '<p class="tip">Ask yourself: which past action happened first? That one takes the plus-que-parfait.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Quand je suis arrivé, il ___ déjà parti.', options: ['était', 'avait'], answer: 0, explain: 'Partir takes être, so the imperfect is était.' },
    { type: 'fill', q: 'Elle ___ son travail avant midi. (finir)', answers: ['avait fini'], explain: 'Finir takes avoir: avait fini.' },
    { type: 'mcq', q: 'Nous ___ là-bas deux fois. (aller)', options: ['étions allés', 'avions allé'], answer: 0, explain: 'Aller takes être, with agreement for the group: étions allés.' },
    { type: 'type', prompt: 'I had already eaten when you called.', answers: ['J\'avais déjà mangé quand tu as appelé.'], explain: 'Earlier event: plus-que-parfait. Later event: passé composé.' },
    { type: 'fix', q: 'Correct the sentence: Ils avaient allé au cinéma.', answers: ['Ils étaient allés au cinéma.'], explain: 'Aller takes être in the plus-que-parfait.' },
    { type: 'reorder', q: 'We had seen this film before.', words: ['Nous', 'avions', 'déjà', 'vu', 'ce', 'film.'], answers: ['Nous avions déjà vu ce film.'], explain: 'Déjà goes between the auxiliary and the participle.' }
  ]
},
{
  id: 'a02', level: 'B1', title: 'The futur antérieur (future perfect)',
  summary: 'An action that will be completed before another future action. Used after quand, dès que, lorsque.',
  sections: [
    { h: 'How it is built', html: '<p>Future of <b>avoir</b> or <b>être</b> + past participle: j\'<b>aurai</b> fini · elle <b>sera</b> partie.</p>' },
    { h: 'When to use it', html: '<p>After <b>quand, lorsque, dès que, aussitôt que</b>, when the first action will be finished: <i>Quand j\'aurai fini, je sortirai.</i></p><p class="tip">French uses the futur antérieur here even though English uses the present perfect: when I have finished.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Quand tu ___ fini, appelle-moi.', options: ['auras', 'as'], answer: 0, explain: 'Future of avoir: tu auras fini.' },
    { type: 'fill', q: 'Dès qu\'elle ___ arrivée, nous partirons. (arriver)', answers: ['sera'], explain: 'Arriver takes être: elle sera arrivée.' },
    { type: 'mcq', q: 'Quand il ___ parti, je lui écrirai.', options: ['sera', 'aura'], answer: 0, explain: 'Partir takes être: il sera parti.' },
    { type: 'type', prompt: 'When I have finished, I will call you.', answers: ['Quand j\'aurai fini, je t\'appellerai.'], explain: 'Quand + futur antérieur, then the futur simple.' },
    { type: 'fix', q: 'Correct the sentence: Quand je finirai, je serai sorti.', answers: ['Quand j\'aurai fini, je sortirai.'], explain: 'The first action uses futur antérieur; the second uses futur simple.' },
    { type: 'reorder', q: 'Once we have arrived, we will eat.', words: ['Dès', 'que', 'nous', 'serons', 'arrivés,', 'nous', 'mangerons.'], answers: ['Dès que nous serons arrivés, nous mangerons.'], explain: 'Dès que + futur antérieur, then the futur simple.' }
  ]
},
{
  id: 'a03', level: 'B1', title: 'The conditionnel passé and modals in the past',
  summary: 'What would have happened, regrets, and the modal verbs in the conditional past: j\'aurais dû, j\'aurais pu, j\'aurais voulu.',
  sections: [
    { h: 'Conditionnel passé', html: '<p>Conditional of <b>avoir</b> or <b>être</b> + past participle: j\'<b>aurais</b> mangé · elles <b>seraient</b> venues.</p><p>Si + plus-que-parfait, then conditionnel passé: <i>S\'il avait plu, nous serions restés à la maison.</i></p>' },
    { h: 'Modals in the past', html: '<ul><li><b>J\'aurais dû</b>: I should have (obligation not met)</li><li><b>J\'aurais pu</b>: I could have (ability, possibility)</li><li><b>J\'aurais voulu</b>: I would have liked to (polite wish)</li></ul><p class="tip">Devoir in the conditional is a softer "should": tu devrais partir = you should leave.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'J\'___ aimé venir.', options: ['aurais', 'avais'], answer: 0, explain: 'Conditionnel passé: aurais aimé.' },
    { type: 'fill', q: 'Nous ___ partir plus tôt. (devoir)', answers: ['aurions dû'], explain: 'Obligation not met: aurions dû.' },
    { type: 'mcq', q: 'Il ___ venir, mais il était malade.', options: ['aurait pu', 'pouvait'], answer: 0, explain: 'Ability that did not happen: aurait pu.' },
    { type: 'type', prompt: 'They would have come if they had known.', answers: ['Ils seraient venus s\'ils avaient su.'], explain: 'The si-clause is plus-que-parfait (avaient su), and the main clause is conditional past (seraient venus).' },
    { type: 'mcq', q: 'Tu ___ me le dire !', options: ['aurais dû', 'devais'], answer: 0, explain: 'You should have told me: aurais dû.' },
    { type: 'reorder', q: 'I would have liked to see you.', words: ['J\'aurais', 'voulu', 'te', 'voir.'], answers: ['J\'aurais voulu te voir.'], explain: 'Voulu + te + infinitive.' }
  ]
},
{
  id: 'a04', level: 'B2', title: 'Order of object pronouns',
  summary: 'When two object pronouns appear together, they follow a fixed order.',
  sections: [
    { h: 'The order', html: '<p>me / te / se / nous / vous &nbsp;→&nbsp; le / la / les &nbsp;→&nbsp; lui / leur &nbsp;→&nbsp; y &nbsp;→&nbsp; en</p><p>Je <b>te le</b> donne. · Je <b>le lui</b> donne. · Il <b>m\'en</b> donne.</p>' },
    { h: 'Positive commands', html: '<p>In the imperative, the order changes to put the pronoun after the verb: donne-<b>le-lui</b> (give it to him), donne-<b>m\'en</b> (give me some). In a positive command, the me/te form becomes moi/toi: donne-le-moi.</p>' },
    { h: 'Good practice', html: '<p class="tip">Say the pronoun pairs out loud until the order is automatic: me le, le lui, lui en.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Tu me passes le sel ? Oui, je te ___ passe.', options: ['le', 'lui'], answer: 0, explain: 'Le sel is a direct object, so le.' },
    { type: 'fill', q: 'Je le ___ ai donné hier. (to her)', answers: ['lui'], explain: 'Le before lui: je le lui ai donné.' },
    { type: 'mcq', q: 'Tu as de l\'argent ? Oui, j\'___ ai.', options: ['en', 'y'], answer: 0, explain: 'De + noun is replaced by en.' },
    { type: 'type', prompt: 'I\'m giving it to them.', answers: ['Je le leur donne.'], explain: 'Le before leur.' },
    { type: 'fix', q: 'Correct the sentence: Je lui le donne.', answers: ['Je le lui donne.'], explain: 'Direct object (le) comes before indirect object (lui).' },
    { type: 'reorder', q: 'I\'m telling it to him.', words: ['Je', 'lui', 'le', 'dis.'], answers: ['Je le lui dis.'], explain: 'Le comes before lui.' }
  ]
},
{
  id: 'a05', level: 'B2', title: 'Ce qui, ce que, ce dont and ce à quoi',
  summary: 'Use these to mean "what" or "that which", depending on the role of the word in the second clause.',
  sections: [
    { h: 'The four forms', html: '<ul><li><b>ce qui</b>: subject of the second verb (what happens)</li><li><b>ce que</b>: direct object (what you want)</li><li><b>ce dont</b>: after de (what you need, what you talk about)</li><li><b>ce à quoi</b>: after à (what you think about)</li></ul>' },
    { h: 'Examples', html: '<p>Je sais <b>ce qui</b> se passe. · Dis-moi <b>ce que</b> tu veux. · C\'est exactement <b>ce dont</b> j\'ai besoin.</p><p class="tip">Ask: is the word the subject, the object, or after de or à? That decides the form.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je ne sais pas ___ se passe.', options: ['ce qui', 'ce que'], answer: 0, explain: 'Se passe needs a subject, so ce qui.' },
    { type: 'mcq', q: 'Dis-moi ___ tu veux.', options: ['ce que', 'ce qui'], answer: 0, explain: 'Veux takes a direct object: ce que.' },
    { type: 'fill', q: 'C\'est exactement ___ j\'avais besoin.', answers: ['ce dont'], explain: 'Avoir besoin de: ce dont.' },
    { type: 'type', prompt: 'I don\'t know what you want.', answers: ['Je ne sais pas ce que tu veux.'], explain: 'Ce que = direct object of veux.' },
    { type: 'reorder', q: 'This is what I like.', words: ['C\'est', 'ce', 'que', 'j\'aime.'], answers: ['C\'est ce que j\'aime.'], explain: 'Ce que: object of aime.' },
    { type: 'fix', q: 'Correct the sentence: C\'est ce que je parle.', answers: ['C\'est ce dont je parle.'], explain: 'Parler de → ce dont.' }
  ]
},
{
  id: 'a06', level: 'B1', title: 'Adverbs and time expressions',
  summary: 'Forming adverbs with -ment, where they go, and the key time expressions.',
  sections: [
    { h: 'Forming -ment adverbs', html: '<p>Feminine adjective + <b>-ment</b>: lent → lentement, heureux → heureusement, vrai → vraiment. For adjectives ending in a vowel, add -ment to the masculine: poli → poliment.</p>' },
    { h: 'Position', html: '<p>In the passé composé, short adverbs like <b>déjà, bien, souvent, toujours, jamais</b> go between the auxiliary and the participle: j\'ai <b>déjà</b> fini.</p>' },
    { h: 'Time', html: '<p>hier (yesterday), avant-hier (the day before yesterday), aujourd\'hui (today), demain (tomorrow), après-demain (the day after tomorrow), maintenant (now), bientôt (soon), tout de suite (right away), encore (still, again), toujours (always, still), souvent, parfois.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'lent → ___', options: ['lentement', 'lentemment'], answer: 0, explain: 'Lent + -ment: lentement.' },
    { type: 'mcq', q: 'heureux → ___', options: ['heureusement', 'heureuxment'], answer: 0, explain: 'Heureux → heureuse → heureusement.' },
    { type: 'fill', q: 'J\'ai ___ fini. (already)', answers: ['déjà'], explain: 'Déjà goes between the auxiliary and the participle.' },
    { type: 'type', prompt: 'I still don\'t understand.', answers: ['Je ne comprends toujours pas.'], explain: 'In the negative, toujours sits between ne and pas: ne … toujours pas.' },
    { type: 'mcq', q: 'Il part ___ (soon).', options: ['bientôt', 'souvent'], answer: 0, explain: 'Bientôt = soon.' },
    { type: 'reorder', q: 'We often go to the cinema.', words: ['Nous', 'allons', 'souvent', 'au', 'cinéma.'], answers: ['Nous allons souvent au cinéma.'], explain: 'Souvent after the verb in the present.' }
  ]
},
{
  id: 'a07', level: 'B2', title: 'The passé simple (for reading)',
  summary: 'A literary past tense you will meet in books and news. You need to recognise it, not write it.',
  sections: [
    { h: 'Recognising it', html: '<p>The passé simple is used in literature and formal history, not in speech. The most common forms you will see are third person: il parla, elle vint, ils virent, nous prîmes.</p>' },
    { h: 'Common irregular forms', html: '<table><tr><th>Infinitive</th><th>il form</th><th>Meaning</th></tr><tr><td>être</td><td>fut</td><td>was</td></tr><tr><td>avoir</td><td>eut</td><td>had</td></tr><tr><td>faire</td><td>fit</td><td>made / did</td></tr><tr><td>venir</td><td>vint</td><td>came</td></tr><tr><td>voir</td><td>vit</td><td>saw</td></tr><tr><td>prendre</td><td>prit</td><td>took</td></tr></table><p class="tip">When you read a passé simple, translate it as a passé composé or simple past in English.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Il ___ à Paris en 1900. (être)', options: ['fut', 'était'], answer: 0, explain: 'Être in the passé simple: fut.' },
    { type: 'mcq', q: '« Il arriva à midi. » means:', options: ['He arrived at noon.', 'He was arriving at noon.'], answer: 0, explain: 'Arriva is a simple past: he arrived.' },
    { type: 'fill', q: 'Le roi ___ construire un château. (faire)', answers: ['fit'], explain: 'Faire in the passé simple: fit.' },
    { type: 'mcq', q: '« Elle vint à la fête. » means:', options: ['She came to the party.', 'She had come to the party.'], answer: 0, explain: 'Vint = came, a simple past.' },
    { type: 'fill', q: 'Nous ___ le train. (prendre)', answers: ['prîmes'], explain: 'Prendre in the passé simple (nous): prîmes.' },
    { type: 'mcq', q: '« Ils virent la mer. » means:', options: ['They saw the sea.', 'They will see the sea.'], answer: 0, explain: 'Virent = saw (voir).' }
  ]
},
{
  id: 'a08', level: 'B1', title: 'The infinitive: prepositions and verbs',
  summary: 'When to use the infinitive directly, and when it needs à or de.',
  sections: [
    { h: 'Direct infinitive', html: '<p>After <b>vouloir, pouvoir, devoir, aimer, falloir, aller</b>, no preposition: je veux <b>voyager</b>.</p>' },
    { h: 'Verbs with à or de', html: '<ul><li>+ <b>à</b>: aider à, commencer à, réussir à, inviter à</li><li>+ <b>de</b>: essayer de, oublier de, décider de, refuser de, finir de</li></ul>' },
    { h: 'Infinitive after prepositions', html: '<p>avant de, après avoir (+ past participle), pour, sans, au lieu de: <i>Avant de partir, je vérifie…</i> · <i>Après avoir fini, nous sommes partis.</i></p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Avant ___ partir, je vérifie mes clés.', options: ['de', 'à'], answer: 0, explain: 'Avant de + infinitive.' },
    { type: 'mcq', q: 'J\'ai réussi ___ finir le projet.', options: ['à', 'de'], answer: 0, explain: 'Réussir à + infinitive.' },
    { type: 'fill', q: 'Il a oublié ___ fermer la porte.', answers: ['de'], explain: 'Oublier de + infinitive.' },
    { type: 'type', prompt: 'After having finished, we left.', answers: ['Après avoir fini, nous sommes partis.'], explain: 'Après avoir + past participle; partis agrees with the masculine plural subject.' },
    { type: 'mcq', q: 'Je veux ___ voyager.', options: ['voyager', 'de voyager'], answer: 0, explain: 'Vouloir takes the infinitive directly.' },
    { type: 'reorder', q: 'Instead of waiting, he left.', words: ['Au', 'lieu', 'd\'attendre,', 'il', 'est', 'parti.'], answers: ['Au lieu d\'attendre, il est parti.'], explain: 'Au lieu de + infinitive.' }
  ]
},
{
  id: 'a09', level: 'B2', title: 'Quoi que, avoir beau and other expressions',
  summary: 'Expressions that show "whatever", "even if" and "in vain", with the subjunctive where needed.',
  sections: [
    { h: 'Quoi que, qui que, où que', html: '<p>These take the subjunctive: <i>Quoi qu\'il arrive</i> (whatever happens), <i>où que tu ailles</i> (wherever you go), <i>qui que ce soit</i> (whoever it is).</p>' },
    { h: 'Avoir beau', html: '<p><b>Avoir beau</b> + infinitive = to do something in vain, even though: <i>Il a beau travailler, il ne réussit pas.</i> (He works hard, but he doesn\'t succeed.)</p>' }
  ],
  exercises: [
    { type: 'mcq', q: '___ qu\'il arrive, je serai là.', options: ['Quoi', 'Quel'], answer: 0, explain: 'Quoi que + subjunctive: whatever.' },
    { type: 'fill', q: 'Il a ___ travailler, il n\'a pas réussi.', answers: ['beau'], explain: 'Avoir beau + infinitive.' },
    { type: 'mcq', q: 'Où que tu ___ (aller), je te suivrai.', options: ['ailles', 'vas'], answer: 0, explain: 'Où que takes the subjunctive: ailles.' },
    { type: 'type', prompt: 'No matter what I do, it doesn\'t work.', answers: ['Quoi que je fasse, ça ne marche pas.'], explain: 'Quoi que + subjunctive of faire: fasse.' },
    { type: 'mcq', q: 'Il a beau travailler, il ne réussit pas.', options: ['He works hard, but he does not succeed.', 'He works and succeeds.'], answer: 0, explain: 'Avoir beau = despite trying.' },
    { type: 'reorder', q: 'Whatever happens, I will stay.', words: ['Quoi', 'qu\'il', 'arrive,', 'je', 'resterai.'], answers: ['Quoi qu\'il arrive, je resterai.'], explain: 'Quoi que + subjunctive, then the futur simple.' }
  ]
}
]);
