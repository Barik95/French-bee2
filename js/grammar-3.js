window.GRAMMAR = (window.GRAMMAR || []).concat([
{
  id: 'g14', level: 'B2', title: 'Subjunctive: emotion, doubt and past forms',
  summary: 'The subjunctive after emotions, doubt, opinion and conjunctions, plus the past subjunctive.',
  sections: [
    { h: 'Emotion and doubt', html: '<p>Emotions take the subjunctive: <i>je suis content que tu viennes</i>, <i>je suis désolé que tu partes</i>.</p><p>Doubt and negative opinion take it too: <i>je doute qu\'elle réussisse</i>, <i>je ne crois pas qu\'il vienne</i>.</p><p class="tip">Positive belief takes the indicative: <i>je pense qu\'il a raison</i>.</p>' },
    { h: 'Conjunctions', html: '<ul><li>pourvu que: provided that</li><li>à condition que: on condition that</li><li>quoique / bien que: although</li><li>afin que / pour que: so that</li><li>sans que: without</li></ul>' },
    { h: 'Past subjunctive', html: '<p>Use the auxiliary in the subjunctive + the past participle: <i>bien qu\'il ait fini</i>, <i>je suis content que tu sois venu</i>.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je suis content que tu ___ (venir).', options: ['viennes', 'viens'], answer: 0, explain: 'Emotion + que: the subjunctive, viennes.' },
    { type: 'fill', q: 'Il doute qu\'elle ___ (réussir).', answers: ['réussisse'], explain: 'Doubt + subjunctive: qu\'elle réussisse.' },
    { type: 'mcq', q: 'Je pense qu\'il ___ raison.', options: ['a', 'ait'], answer: 0, explain: 'A positive belief takes the indicative: il a.' },
    { type: 'fill', q: 'Pourvu qu\'il ___ (faire) beau demain.', answers: ['fasse'], explain: 'Pourvu que + subjunctive: fasse.' },
    { type: 'type', prompt: 'Although she is tired, she works.', answers: ['Bien qu\'elle soit fatiguée, elle travaille.'], explain: 'Bien que + subjunctive: soit.' },
    { type: 'mcq', q: 'Je suis désolé que tu ___ (partir) déjà.', options: ['partes', 'pars'], answer: 0, explain: 'Emotion + subjunctive: partes.' },
    { type: 'fix', q: 'Correct the sentence: Je ne crois pas qu\'il vient.', answers: ['Je ne crois pas qu\'il vienne.'], explain: 'Negative belief + subjunctive: vienne.' },
    { type: 'reorder', q: 'I\'m glad that you came.', words: ['Je', 'suis', 'content', 'que', 'tu', 'sois', 'venu.'], answers: ['Je suis content que tu sois venu.'], explain: 'Past subjunctive: sois venu.' }
  ]
},
{
  id: 'g15', level: 'B2', title: 'If-clauses: real, unreal and past',
  summary: 'Si + present, si + imparfait, and si + plus-que-parfait with the conditional past.',
  sections: [
    { h: 'The three patterns', html: '<table><tr><th>Type</th><th>Si-clause</th><th>Main clause</th></tr><tr><td>Real (present)</td><td>si + présent</td><td>présent or futur</td></tr><tr><td>Unreal (present)</td><td>si + imparfait</td><td>conditionnel présent</td></tr><tr><td>Unreal (past)</td><td>si + plus-que-parfait</td><td>conditionnel passé</td></tr></table>' },
    { h: 'Plus-que-parfait and conditionnel passé', html: '<p>Plus-que-parfait: imparfait of avoir or être + past participle: j\'<b>avais</b> su · tu <b>étais</b> venu.</p><p>Conditionnel passé: conditional of avoir or être + past participle: je <b>serais</b> venu · j\'<b>aurais</b> aidé.</p>' },
    { h: 'Rules', html: '<p>Never use the futur or the conditional after <b>si</b>. Use the futur in the main clause of a real condition: <i>S\'il fait beau, nous irons à la plage.</i></p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Si j\'___ su, je t\'aurais aidé.', options: ['avais', 'savais'], answer: 0, explain: 'Past unreal: si + plus-que-parfait (avais su).' },
    { type: 'fill', q: 'Si nous étions partis plus tôt, nous ___ à l\'heure. (arriver)', answers: ['serions arrivés'], explain: 'Conditionnel passé of arriver (être): serions arrivés.' },
    { type: 'mcq', q: 'Si tu étais venu, tu ___ amusé.', options: ['te serais', 't\'es'], answer: 0, explain: 'Conditionnel passé of s\'amuser: tu te serais amusé.' },
    { type: 'fill', q: 'S\'il fait beau demain, nous ___ à la plage. (aller)', answers: ['irons'], explain: 'Real future: futur in the main clause.' },
    { type: 'type', prompt: 'If I had known, I would have come.', answers: ['Si j\'avais su, je serais venu.', 'Si j\'avais su, je serais venue.'], explain: 'Plus-que-parfait in the si-clause, conditionnel passé in the main clause.' },
    { type: 'fix', q: 'Correct the sentence: Si j\'aurais su, je serais venu.', answers: ['Si j\'avais su, je serais venu.'], explain: 'Never use the conditional after si: use avais su.' },
    { type: 'mcq', q: 'Si elle ___ là, elle aurait aimé ça.', options: ['avait été', 'était'], answer: 0, explain: 'Past unreal: si + plus-que-parfait (avait été).' },
    { type: 'reorder', q: 'If you had asked, I would have helped.', words: ['Si', 'tu', 'avais', 'demandé,', 'je', 't\'aurais', 'aidé.'], answers: ['Si tu avais demandé, je t\'aurais aidé.'], explain: 'Si + plus-que-parfait, then conditionnel passé.' }
  ]
},
{
  id: 'g16', level: 'B2', title: 'Reported speech',
  summary: 'Report what someone said, asked or ordered, shifting the tenses back.',
  sections: [
    { h: 'Tense shift', html: '<table><tr><th>Direct</th><th>Reported</th></tr><tr><td>présent</td><td>imparfait</td></tr><tr><td>futur</td><td>conditionnel présent</td></tr><tr><td>passé composé</td><td>plus-que-parfait</td></tr></table><p>Il a dit : « Je suis malade. » → Il a dit qu\'il <b>était</b> malade.</p>' },
    { h: 'Questions', html: '<p>Yes/no questions use <b>si</b>: Il m\'a demandé <b>si</b> je venais. Question words stay, and the word order is normal: Elle m\'a demandé <b>où</b> j\'habitais.</p>' },
    { h: 'Orders and requests', html: '<p>Imperative → <b>de + infinitive</b>: Il nous a dit <b>de</b> venir.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Il a dit : « Je suis malade. » → Il a dit qu\'il ___ malade.', options: ['était', 'est'], answer: 0, explain: 'Présent → imparfait in reported speech.' },
    { type: 'fill', q: 'Elle a dit : « Je viendrai demain. » → Elle a dit qu\'elle ___ le lendemain.', answers: ['viendrait'], explain: 'Futur → conditionnel présent.' },
    { type: 'mcq', q: '« Tu as fini ? » → Il m\'a demandé si j\'___ fini.', options: ['avais', 'ai'], answer: 0, explain: 'Passé composé → plus-que-parfait: avais fini.' },
    { type: 'type', prompt: 'She asked me where I lived.', answers: ['Elle m\'a demandé où j\'habitais.'], explain: 'Question word stays; the tense shifts to imparfait.' },
    { type: 'mcq', q: '« Venez ! » → Il nous a dit ___ venir.', options: ['de', 'qu\'on'], answer: 0, explain: 'Orders → de + infinitive.' },
    { type: 'fill', q: 'Il a dit qu\'il ___ fini. (avoir)', answers: ['avait'], explain: 'Original: « J\'ai fini. » → plus-que-parfait: avait fini.' },
    { type: 'fix', q: 'Correct the sentence: Il a dit qu\'il viendra.', answers: ['Il a dit qu\'il viendrait.'], explain: 'After a past reporting verb, a future becomes conditionnel présent.' },
    { type: 'reorder', q: 'He told us to wait.', words: ['Il', 'nous', 'a', 'dit', 'd\'attendre.'], answers: ['Il nous a dit d\'attendre.'], explain: 'Imperative in reported speech → dire de + infinitive.' }
  ]
},
{
  id: 'g17', level: 'B2', title: 'Connectors and register',
  summary: 'Link ideas: cause, purpose, contrast, concession and condition, in a formal register.',
  sections: [
    { h: 'Purpose', html: '<p><b>Pour que</b> / <b>afin que</b> + subjunctive when the subject changes: je parle lentement pour que tu comprennes. <b>Afin de</b> + infinitive when the subject is the same: je travaille afin de réussir.</p>' },
    { h: 'Contrast', html: '<p><b>Cependant, toutefois, pourtant, en revanche</b> start a new clause: il est fatigué ; <b>pourtant</b>, il continue.</p>' },
    { h: 'Concession and condition', html: '<p><b>Bien que / quoique</b> + subjunctive; <b>malgré</b> + noun; <b>même si</b> + indicative; <b>à condition que</b> + subjunctive.</p>' },
    { h: 'Register', html: '<p>In interviews and writing, prefer <b>en effet, par conséquent, en outre, dès lors</b> to <b>donc, alors, mais</b>.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Il est fatigué, ___ il continue.', options: ['pourtant', 'parce que'], answer: 0, explain: 'Pourtant expresses contrast: he is tired, yet he continues.' },
    { type: 'mcq', q: 'Je parle lentement ___ tu comprennes.', options: ['pour que', 'afin de'], answer: 0, explain: 'Different subjects → pour que + subjunctive. Afin de needs the same subject.' },
    { type: 'fill', q: 'Je partirai à condition que tu ___ (être) d\'accord.', answers: ['sois'], explain: 'À condition que + subjunctive: sois.' },
    { type: 'type', prompt: 'Despite the rain, we went out.', answers: ['Malgré la pluie, nous sommes sortis.', 'Malgré la pluie, nous sommes sorties.'], explain: 'Malgré + noun.' },
    { type: 'mcq', q: 'Elle a étudié beaucoup ___ ses parents soient fiers d\'elle.', options: ['afin que', 'afin de'], answer: 0, explain: 'Different subjects (elle / ses parents): afin que + subjunctive. With the same subject, afin de + infinitive would be used.' },
    { type: 'fill', q: '___ , on ira au parc. (even if it rains)', answers: ['Même s\'il pleut'], explain: 'Même si takes the indicative: même s\'il pleut.' },
    { type: 'fix', q: 'Correct the sentence: Il a plu, donc nous sommes resté à la maison.', answers: ['Il a plu, donc nous sommes restés à la maison.'], explain: 'The participle agrees with the plural subject nous (masculine plural): restés.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['pourtant', 'however / yet'], ['en revanche', 'on the other hand'], ['bien que', 'although'], ['afin que', 'so that']], explain: 'Connectors give structure to arguments in formal French.' }
  ]
},
{
  id: 'g18', level: 'B2', title: 'Prepositions: countries, cities and verbs',
  summary: 'En, au, aux with countries; à and de with verbs; and the verbs that take each.',
  sections: [
    { h: 'Countries', html: '<table><tr><th>Type</th><th>Preposition</th><th>Example</th></tr><tr><td>Feminine or vowel start</td><td>en</td><td>en France, en Espagne, en Italie</td></tr><tr><td>Masculine</td><td>au</td><td>au Japon, au Portugal</td></tr><tr><td>Plural</td><td>aux</td><td>aux États-Unis, aux Pays-Bas</td></tr><tr><td>Cities</td><td>à</td><td>à Paris, à Lyon</td></tr></table>' },
    { h: 'Verbs + à or de', html: '<ul><li>+ <b>à</b>: commencer à, réussir à, essayer de (de!), apprendre à, penser à</li><li>+ <b>de</b>: décider de, finir de, rêver de, avoir besoin de, parler de, penser de (= have an opinion of)</li></ul><p class="tip">Penser à = think about (a thing). Penser de = give an opinion of. Qu\'est-ce que tu penses de ce film ?</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je vais ___ Japon.', options: ['au', 'en'], answer: 0, explain: 'Masculine country: au Japon.' },
    { type: 'mcq', q: 'Elle habite ___ Espagne.', options: ['en', 'au'], answer: 0, explain: 'Feminine country: en Espagne.' },
    { type: 'fill', q: 'Nous allons ___ États-Unis.', answers: ['aux'], explain: 'Plural country: aux États-Unis.' },
    { type: 'mcq', q: 'Il a décidé ___ partir.', options: ['de', 'à'], answer: 0, explain: 'Décider de + infinitive.' },
    { type: 'type', prompt: 'What do you think of this film?', answers: ['Qu\'est-ce que tu penses de ce film ?', 'Qu\'est-ce que tu penses de ce film'], explain: 'Penser de = to give an opinion.' },
    { type: 'fill', q: 'Je rêve ___ voyager au Canada.', answers: ['de'], explain: 'Rêver de + infinitive.' },
    { type: 'fix', q: 'Correct the sentence: Je commence de apprendre le français.', answers: ['Je commence à apprendre le français.'], explain: 'Commencer takes à.' },
    { type: 'reorder', q: 'I\'m trying to learn to swim.', words: ['J\'essaie', 'd\'apprendre', 'à', 'nager.'], answers: ['J\'essaie d\'apprendre à nager.'], explain: 'Essayer de + infinitive; apprendre à + infinitive.' }
  ]
}
]);
