window.GRAMMAR = (window.GRAMMAR || []).concat([
{
  id: 'h01', level: 'A1', title: 'The present tense: -er verbs',
  summary: 'Most French verbs end in -er. Learn one pattern and the spelling changes that go with it.',
  sections: [
    { h: 'Endings', html: '<p>Take the stem (infinitive minus <b>-er</b>) and add <b>-e, -es, -e, -ons, -ez, -ent</b>.</p><p>parler → je parl<b>e</b> · tu parl<b>es</b> · il parl<b>e</b> · nous parl<b>ons</b> · vous parl<b>ez</b> · ils parl<b>ent</b></p><p class="tip">The -e, -es and -ent endings are silent in speech, so the verb sounds the same in je, tu, il and ils.</p>' },
    { h: 'Spelling changes', html: '<ul><li><b>-cer</b>: nous <b>commen</b>ç<b>ons</b> (ç keeps the soft c sound before o)</li><li><b>-ger</b>: nous <b>mange</b>ons (e keeps the soft g sound before o)</li><li><b>-yer</b>: je <b>paie</b>, nous payons</li><li><b>-e + consonant + er</b>: j\'<b>achète</b>, nous achetons (accent grave on the e)</li><li><b>-eler / -eter</b>: j\'<b>appelle</b>, je <b>jette</b></li></ul>' },
    { h: 'Good practice', html: '<p class="tip">Conjugate each new verb out loud, all six forms, once a day for a week. Then use it in a sentence about your own life.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Nous ___ au restaurant ce soir. (manger)', options: ['mangeons', 'mangons'], answer: 0, explain: 'Verbs ending in -ger keep the e before an o: mangeons.' },
    { type: 'fill', q: 'Vous ___ français. (parler)', answers: ['parlez'], explain: 'Vous takes -ez.' },
    { type: 'fill', q: 'Elle ___ du pain. (acheter)', answers: ['achète'], explain: 'Acheter: the accent grave changes the e before a silent ending.' },
    { type: 'type', prompt: 'They start at eight.', answers: ['Ils commencent à huit heures.'], explain: 'Commencer changes c to ç only before -ons (nous).' },
    { type: 'reorder', q: 'We speak a little French.', words: ['Nous', 'parlons', 'un', 'peu', 'français.'], answers: ['Nous parlons un peu français.'], explain: 'Nous takes -ons.' },
    { type: 'fix', q: 'Correct the sentence: Nous commencons à neuf heures.', answers: ['Nous commençons à neuf heures.'], explain: 'Commencer needs a ç before -ons to keep the soft c sound.' }
  ]
},
{
  id: 'h02', level: 'A1', title: 'The present tense: -ir and -re verbs',
  summary: 'Two more regular groups. Learn the endings for each, then the verbs that follow them.',
  sections: [
    { h: '-ir verbs (finir)', html: '<p>Stem + <b>-is, -is, -it, -issons, -issez, -issent</b>.</p><p>je fin<b>is</b> · tu fin<b>is</b> · il fin<b>it</b> · nous fin<b>issons</b> · vous fin<b>issez</b> · ils fin<b>issent</b></p><p>Common: choisir, grandir, réussir, remplir.</p>' },
    { h: '-re verbs (attendre)', html: '<p>Stem + <b>-s, -s, (nothing), -ons, -ez, -ent</b>.</p><p>j\'attends · tu attends · il attend · nous attendons · vous attendez · ils attendent</p><p>Common: vendre, perdre, entendre, répondre (il répond).</p>' },
    { h: 'Good practice', html: '<p class="tip">Group verbs by ending, not alphabetically. When you learn a new verb, check which of the three groups it belongs to.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Ils ___ leur travail à cinq heures. (finir)', options: ['finissent', 'finent'], answer: 0, explain: '-ir verbs insert -iss- in the plural forms.' },
    { type: 'fill', q: 'Je ___ le bus. (attendre)', answers: ['attends'], explain: 'For -re verbs, je takes -s.' },
    { type: 'fill', q: 'Tu ___ ta voiture ? (vendre)', answers: ['vends'], explain: 'Tu takes -s.' },
    { type: 'mcq', q: 'Nous ___ notre examen. (réussir)', options: ['réussissons', 'réussons'], answer: 0, explain: 'Réussir is a -ir verb, so the nous form includes -iss-.' },
    { type: 'type', prompt: 'She answers the question.', answers: ['Elle répond à la question.'], explain: 'Répondre: il/elle répond, with no -s or -t ending.' },
    { type: 'reorder', q: 'We choose a restaurant.', words: ['Nous', 'choisissons', 'un', 'restaurant.'], answers: ['Nous choisissons un restaurant.'], explain: 'Choisir takes -issons in the nous form.' }
  ]
},
{
  id: 'h03', level: 'A1', title: 'Être and avoir in the present',
  summary: 'The two most important verbs. Learn them by heart, and learn the expressions that use avoir.',
  sections: [
    { h: 'Être (to be)', html: '<p>je <b>suis</b> · tu <b>es</b> · il/elle <b>est</b> · nous <b>sommes</b> · vous <b>êtes</b> · ils/elles <b>sont</b></p>' },
    { h: 'Avoir (to have)', html: '<p>j\'<b>ai</b> · tu <b>as</b> · il/elle <b>a</b> · nous <b>avons</b> · vous <b>avez</b> · ils/elles <b>ont</b></p>' },
    { h: 'Avoir in expressions', html: '<p>French uses <b>avoir</b> where English uses <i>be</i>: avoir faim (hungry), avoir soif (thirsty), avoir froid (cold), avoir chaud (hot), avoir peur (afraid), avoir raison (right), avoir tort (wrong), avoir … ans (be … years old).</p><p class="tip">Learn the expression as one unit: j\'ai faim, not je suis faim.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Nous ___ français.', options: ['sommes', 'avons'], answer: 0, explain: 'Être: nous sommes.' },
    { type: 'fill', q: 'Tu ___ vingt ans ?', answers: ['as'], explain: 'Avoir ... ans: tu as.' },
    { type: 'fill', q: 'J\'___ faim.', answers: ['ai'], explain: 'Avoir faim: j\'ai faim.' },
    { type: 'type', prompt: 'We are hungry and thirsty.', answers: ['Nous avons faim et soif.'], explain: 'Use avoir, not être, for hunger and thirst.' },
    { type: 'mcq', q: 'Elles ___ à Paris.', options: ['sont', 'ont'], answer: 0, explain: 'Location uses être: elles sont.' },
    { type: 'reorder', q: 'I am twenty-five years old.', words: ['J\'ai', 'vingt-cinq', 'ans.'], answers: ['J\'ai vingt-cinq ans.'], explain: 'Age uses avoir: j\'ai ... ans.' }
  ]
},
{
  id: 'h04', level: 'A1', title: 'Aller, venir and faire in the present',
  summary: 'Three very common irregular verbs, plus two useful structures: venir de (just did) and faire with weather and activities.',
  sections: [
    { h: 'The three verbs', html: '<table><tr><th></th><th>aller</th><th>venir</th><th>faire</th></tr><tr><td>je</td><td>vais</td><td>viens</td><td>fais</td></tr><tr><td>tu</td><td>vas</td><td>viens</td><td>fais</td></tr><tr><td>il/elle</td><td>va</td><td>vient</td><td>fait</td></tr><tr><td>nous</td><td>allons</td><td>venons</td><td>faisons</td></tr><tr><td>vous</td><td>allez</td><td>venez</td><td>faites</td></tr><tr><td>ils/elles</td><td>vont</td><td>viennent</td><td>font</td></tr></table>' },
    { h: 'Venir de', html: '<p><b>venir de</b> + infinitive = have just done something: je viens de manger.</p>' },
    { h: 'Faire', html: '<p>Used for activities and chores (faire du sport, faire les courses) and for weather (il fait beau, il fait froid).</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Nous ___ au cinéma ce soir.', options: ['allons', 'allions'], answer: 0, explain: 'Present tense of aller: nous allons.' },
    { type: 'fill', q: 'Ils ___ de Lyon. (venir)', answers: ['viennent'], explain: 'Venir: ils viennent.' },
    { type: 'fill', q: 'Vous ___ du sport ? (faire)', answers: ['faites'], explain: 'Faire: vous faites.' },
    { type: 'type', prompt: 'I have just eaten.', answers: ['Je viens de manger.'], explain: 'Venir de + infinitive.' },
    { type: 'mcq', q: 'Il ___ beau aujourd\'hui.', options: ['fait', 'est'], answer: 0, explain: 'Weather uses faire: il fait beau.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['je fais les courses', 'I do the shopping'], ['je viens de partir', 'I have just left'], ['elles vont', 'they go'], ['tu fais du sport', 'you do sport']], explain: 'These three verbs are irregular, so learn each form.' }
  ]
},
{
  id: 'h05', level: 'A1', title: 'Modal and -oir verbs: pouvoir, vouloir, devoir, savoir',
  summary: 'The verbs you will use most often for ability, wanting, obligation and knowledge, plus il faut and il y a.',
  sections: [
    { h: 'Pouvoir, vouloir, devoir', html: '<p><b>pouvoir</b> (can): je <b>peux</b>, nous <b>pouvons</b>, ils <b>peuvent</b></p><p><b>vouloir</b> (want): je <b>veux</b>, nous <b>voulons</b>, ils <b>veulent</b></p><p><b>devoir</b> (must, have to): je <b>dois</b>, nous <b>devons</b>, ils <b>doivent</b></p>' },
    { h: 'Savoir and connaître', html: '<p><b>savoir</b> (to know a fact, or how to do something): je <b>sais</b>, nous <b>savons</b>.</p><p><b>connaître</b> (to know a person or a place): je <b>connais</b> Paris.</p><p class="tip">Savoir + infinitive: je sais nager.</p>' },
    { h: 'Impersonal expressions', html: '<p><b>il faut</b> = it is necessary (+ infinitive, or que + subjunctive). <b>il y a</b> = there is, there are. <b>il s\'agit de</b> = it is a matter of, it is about.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Tu ___ nager ?', options: ['sais', 'connais'], answer: 0, explain: 'Savoir + infinitive for a skill.' },
    { type: 'fill', q: 'Nous ___ partir maintenant. (devoir)', answers: ['devons'], explain: 'Devoir: nous devons.' },
    { type: 'fill', q: 'Il y ___ trois cafés.', answers: ['a'], explain: 'Il y a takes the singular form of avoir, whatever the number.' },
    { type: 'mcq', q: 'Il ___ partir tout de suite.', options: ['faut', 'fait'], answer: 0, explain: 'Il faut + infinitive: it is necessary to leave.' },
    { type: 'type', prompt: 'I want to learn French.', answers: ['Je veux apprendre le français.'], explain: 'Vouloir + infinitive without a preposition.' },
    { type: 'mcq', q: 'Elles ___ venir demain.', options: ['peuvent', 'pouvons'], answer: 0, explain: 'Pouvoir: elles peuvent.' }
  ]
},
{
  id: 'h06', level: 'A2', title: 'Irregular past participles',
  summary: 'The past participle is used for the passé composé. Many common verbs have an irregular one, so learn them in groups.',
  sections: [
    { h: 'Common irregular participles', html: '<table><tr><th>Infinitive</th><th>Participle</th><th>Infinitive</th><th>Participle</th></tr><tr><td>avoir</td><td>eu</td><td>prendre</td><td>pris</td></tr><tr><td>être</td><td>été</td><td>mettre</td><td>mis</td></tr><tr><td>faire</td><td>fait</td><td>voir</td><td>vu</td></tr><tr><td>savoir</td><td>su</td><td>boire</td><td>bu</td></tr><tr><td>pouvoir</td><td>pu</td><td>lire</td><td>lu</td></tr><tr><td>vouloir</td><td>voulu</td><td>écrire</td><td>écrit</td></tr><tr><td>devoir</td><td>dû</td><td>dire</td><td>dit</td></tr><tr><td>comprendre</td><td>compris</td><td>ouvrir</td><td>ouvert</td></tr></table>' },
    { h: 'Groups to learn together', html: '<p><b>-is</b>: pris, mis, compris, appris · <b>-u</b>: vu, lu, bu, cru, su, pu, voulu, dû · <b>-it</b>: dit, écrit, décrit</p><p class="tip">Learn verbs with their compounds together. Once you know prendre → pris, comprendre → compris follows.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'J\'ai ___ de la chance.', options: ['eu', 'été'], answer: 0, explain: 'Avoir has the participle eu.' },
    { type: 'fill', q: 'Elle a ___ le train. (prendre)', answers: ['pris'], explain: 'Prendre → pris.' },
    { type: 'fill', q: 'Nous avons ___ ce film. (voir)', answers: ['vu'], explain: 'Voir → vu.' },
    { type: 'mcq', q: 'Il a ___ une lettre. (écrire)', options: ['écrit', 'écris'], answer: 0, explain: 'Écrire → écrit.' },
    { type: 'type', prompt: 'I understood everything.', answers: ['J\'ai tout compris.'], explain: 'Comprendre → compris.' },
    { type: 'fill', q: 'Ils ont ___ du café. (boire)', answers: ['bu'], explain: 'Boire → bu.' }
  ]
},
{
  id: 'h07', level: 'A1', title: 'Questions: intonation, est-ce que and inversion',
  summary: 'Three ways to ask a question, and the question words that go with them.',
  sections: [
    { h: 'Three ways', html: '<ul><li><b>Intonation</b>: Tu parles français ? (informal, the voice rises)</li><li><b>Est-ce que</b>: Est-ce que tu parles français ?</li><li><b>Inversion</b>: Parles-tu français ? (more formal, written)</li></ul>' },
    { h: 'Inversion with il and elle', html: '<p>Add <b>-t-</b> between the verb and il/elle when the verb ends in a vowel: <b>A-t-il</b> faim ? · Parle-t-elle anglais ?</p>' },
    { h: 'Question words', html: '<p>où (where), quand (when), comment (how), pourquoi (why), combien (how much), qui (who), que / quoi (what). <b>D\'où</b> = where from.</p><p class="tip">Question word + est-ce que: Où est-ce que tu habites ? (Where do you live?)</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Which question is correct?', options: ['Parle-tu français ?', 'Parles-tu français ?'], answer: 1, explain: 'With tu, the inversion is Parles-tu, not Parle-tu.' },
    { type: 'type', prompt: 'Where do you live? (vous)', answers: ['Où habitez-vous ?'], explain: 'Inversion with vous: habitez-vous.' },
    { type: 'fill', q: '___ est-ce que tu viens ? (Where from?)', answers: ['D\'où', 'd\'où'], explain: 'D\'où = where from.' },
    { type: 'reorder', q: 'Why are you late?', words: ['Pourquoi', 'es-tu', 'en', 'retard', '?'], answers: ['Pourquoi es-tu en retard ?'], explain: 'Pourquoi + inversion.' },
    { type: 'type', prompt: 'What time is it?', answers: ['Quelle heure est-il ?'], explain: 'Quelle heure est-il ? uses inversion with il.' },
    { type: 'mcq', q: 'Il est tard, ___ ?  (Shall we go home?)', options: ['rentrons-nous', 'nous rentrons'], answer: 0, explain: 'Inversion with nous: rentrons-nous.' }
  ]
},
{
  id: 'h08', level: 'A1', title: 'Articles, gender and plurals',
  summary: 'Every French noun is masculine or feminine. Articles and adjectives follow the noun, so get the gender right from the start.',
  sections: [
    { h: 'Three kinds of article', html: '<table><tr><th>Type</th><th>Masc.</th><th>Fem.</th><th>Plural</th></tr><tr><td>Definite (the)</td><td>le / l\'</td><td>la / l\'</td><td>les</td></tr><tr><td>Indefinite (a, some)</td><td>un</td><td>une</td><td>des</td></tr><tr><td>Partitive (some, any)</td><td>du / de l\'</td><td>de la / de l\'</td><td>des</td></tr></table><p>After a negation, <b>un, une, du, de la, des</b> become <b>de</b>: je n\'ai pas <b>de</b> voiture.</p>' },
    { h: 'Gender clues', html: '<p>Usually feminine: -tion, -té, -ure, -ion (la nation, la beauté, la voiture). Usually masculine: -age, -isme, -ment, -eau (le voyage, le tourisme, le moment, le bateau).</p><p class="tip">Learn the article with the noun: la table, le téléphone.</p>' },
    { h: 'Plurals', html: '<p>Usually add <b>-s</b>. Nouns ending in <b>-eau</b> take <b>-x</b> (un gâteau → des gâteaux). Nouns ending in <b>-al</b> change to <b>-aux</b> (un journal → des journaux).</p>' }
  ],
  exercises: [
    { type: 'mcq', q: '___ café, s\'il vous plaît.', options: ['Un', 'Du'], answer: 0, explain: 'A cup of coffee: un café.' },
    { type: 'fill', q: 'Je mange ___ pain. (some bread)', answers: ['du'], explain: 'Partitive before a masculine noun: du pain.' },
    { type: 'fill', q: 'J\'aime ___ fromage.', answers: ['le'], explain: 'Liking something in general uses the definite article.' },
    { type: 'mcq', q: 'Le gâteau → les ___', options: ['gâteaux', 'gâteau'], answer: 0, explain: 'Nouns ending in -eau take -x in the plural.' },
    { type: 'type', prompt: 'I drink some water.', answers: ['Je bois de l\'eau.'], explain: 'Partitive before a vowel: de l\'eau.' },
    { type: 'reorder', q: 'There are some apples.', words: ['Il', 'y', 'a', 'des', 'pommes.'], answers: ['Il y a des pommes.'], explain: 'Des is the indefinite plural article.' }
  ]
},
{
  id: 'h09', level: 'A2', title: 'Adjectives: agreement, position and possessives',
  summary: 'Adjectives agree with the noun. Some go before the noun. Possessives and demonstratives agree too.',
  sections: [
    { h: 'Agreement', html: '<p>Add <b>-e</b> for feminine: grand → grande. Other patterns: heureux → heureuse, cher → chère, actif → active. Add <b>-s</b> for plural.</p>' },
    { h: 'Position (BAGS)', html: '<p>Some common adjectives go <b>before</b> the noun: <b>B</b>eauty (beau, joli), <b>A</b>ge (jeune, vieux), <b>G</b>oodness (bon, mauvais, meilleur), <b>S</b>ize (grand, petit).</p><p>un <b>grand</b> homme · une <b>petite</b> maison. Most others go after: une voiture <b>rouge</b>.</p>' },
    { h: 'Possessives', html: '<table><tr><th></th><th>masc.</th><th>fem.</th><th>plural</th></tr><tr><td>my</td><td>mon</td><td>ma</td><td>mes</td></tr><tr><td>your (tu)</td><td>ton</td><td>ta</td><td>tes</td></tr><tr><td>his/her</td><td>son</td><td>sa</td><td>ses</td></tr><tr><td>our</td><td colspan="2">notre</td><td>nos</td></tr><tr><td>your (vous)</td><td colspan="2">votre</td><td>vos</td></tr><tr><td>their</td><td colspan="2">leur</td><td>leurs</td></tr></table><p class="tip">Before a vowel sound, use mon, ton, son even for a feminine noun: mon amie.</p>' },
    { h: 'Demonstratives', html: '<p>ce (masc.), cet (masc. before a vowel), cette (fem.), ces (plural): ce livre, cet homme, cette maison, ces enfants.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'une maison ___ (big)', options: ['grande', 'grand'], answer: 0, explain: 'Feminine adds -e: grande.' },
    { type: 'fill', q: 'C\'est ___ amie Claire. (my)', answers: ['mon'], explain: 'Before a vowel sound: mon amie, even for a woman.' },
    { type: 'mcq', q: 'un ___ homme (handsome, before the noun)', options: ['beau', 'belle'], answer: 0, explain: 'Beau is masculine and goes before the noun (BAGS).' },
    { type: 'fill', q: '___ livres sont intéressants. (these)', answers: ['Ces'], explain: 'Ces is the plural demonstrative.' },
    { type: 'type', prompt: 'Her cousin is funny. (drôle)', answers: ['Son cousin est drôle.'], explain: 'Son agrees with the masculine noun cousin.' },
    { type: 'fix', q: 'Correct the sentence: Ma voiture est grand.', answers: ['Ma voiture est grande.'], explain: 'Voiture is feminine, so the adjective needs -e.' }
  ]
},
{
  id: 'h10', level: 'A1', title: 'Numbers, dates and telling the time',
  summary: 'Numbers from 0 to 1000, ordinal numbers, and time expressions.',
  sections: [
    { h: 'Numbers', html: '<p>17 dix-sept · 21 vingt et un · 22 vingt-deux · 70 soixante-dix · 80 quatre-vingts · 90 quatre-vingt-dix · 100 cent · 1000 mille.</p><p class="tip">Use et only for 21, 31, 41, 51, 61, 71. Quatre-vingts takes an s only when it ends the number: quatre-vingt-un.</p>' },
    { h: 'Ordinal numbers', html: '<p>premier / première (1st), deuxième (2nd), troisième (3rd), then add -ième: quatrième, cinquième. La première fois = the first time.</p>' },
    { h: 'Telling the time', html: '<p>Il est deux heures · Il est midi · Il est trois heures et quart · Il est trois heures et demie · Il est cinq heures moins le quart.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'How do you say 70 in French?', options: ['soixante-dix', 'soixante-et-dix'], answer: 0, explain: 'Seventy is soixante-dix, with no et.' },
    { type: 'fill', q: 'Il y a ___ élèves. (80)', answers: ['quatre-vingts'], explain: 'Eighty: quatre-vingts.' },
    { type: 'type', prompt: 'It is half past three.', answers: ['Il est trois heures et demie.'], explain: 'Demie agrees with heures.' },
    { type: 'mcq', q: 'It is quarter to five.', options: ['Il est cinq heures moins le quart.', 'Il est quatre heures et quart.'], answer: 0, explain: 'Moins le quart = quarter to.' },
    { type: 'mcq', q: 'The first time', options: ['la première fois', 'le premier fois'], answer: 0, explain: 'Fois is feminine: la première fois.' },
    { type: 'fill', q: 'Ils ont ___ ans. (21)', answers: ['vingt et un', 'vingt-et-un'], explain: 'Twenty-one uses et.' }
  ]
},
{
  id: 'h11', level: 'A2', title: 'The imperative',
  summary: 'Commands and suggestions, with pronouns in the right order.',
  sections: [
    { h: 'Forms', html: '<p>Use the tu, nous and vous forms without the subject pronoun. For -er verbs, drop the final -s in the tu form: parle, parlons, parlez. Irregular: être → sois, soyons, soyez · avoir → aie, ayons, ayez · aller → va, allons, allez.</p>' },
    { h: 'Pronouns', html: '<p>Positive: the pronoun comes after the verb with hyphens: donne-<b>le</b>-moi, lève-<b>toi</b>. Negative: the pronoun goes before the verb as usual: ne le donne pas.</p><p class="tip">After a positive command, use moi and toi instead of me and te.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: '(tu) ___ plus lentement. (parler)', options: ['Parle', 'Parles'], answer: 0, explain: 'In the tu imperative, -er verbs drop the -s.' },
    { type: 'fill', q: '(nous) ___ au parc ! (aller)', answers: ['Allons'], explain: 'Nous form of aller: allons.' },
    { type: 'fill', q: '(vous) ___ à l\'heure ! (être)', answers: ['Soyez'], explain: 'Être in the imperative: soyez.' },
    { type: 'mcq', q: 'Give it to me! (tu)', options: ['Donne-le-moi !', 'Donne-moi-le !'], answer: 0, explain: 'Le before moi in a positive command.' },
    { type: 'type', prompt: 'Don\'t speak to him! (tu)', answers: ['Ne lui parle pas !'], explain: 'Negative commands keep the pronoun before the verb.' },
    { type: 'reorder', q: 'Get up! (tu)', words: ['Lève-toi', '!'], answers: ['Lève-toi !'], explain: 'Positive reflexive: toi after the verb.' }
  ]
}
]);
