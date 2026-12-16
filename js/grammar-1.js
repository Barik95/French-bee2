window.GRAMMAR = (window.GRAMMAR || []).concat([
{
  id: 'g01', level: 'A2', title: 'Passé composé: avoir and être',
  summary: 'The main past tense for completed actions and events. Most verbs take avoir; about sixteen take être.',
  sections: [
    { h: 'How it is built', html: '<p>Passé composé = present tense of <b>avoir</b> or <b>être</b> + the past participle.</p><p>j\'<b>ai</b> mangé · tu <b>as</b> fini · il <b>a</b> pris · nous <b>avons</b> vu</p>' },
    { h: 'Verbs that take être', html: '<p>Most movement and change-of-state verbs take <b>être</b>. Mnemonic: <b>DR and MRS VANDERTRAMP</b>.</p><p>devenir, revenir, monter, rester, sortir · venir, aller, naître, descendre, entrer, retourner, tomber, rentrer, arriver, mourir, partir</p><p class="tip">Passer takes avoir when it has a direct object (j\'ai passé la nuit), and être when it does not (je suis passé chez toi).</p>' },
    { h: 'Agreement with être', html: '<p>The past participle agrees with the subject when the auxiliary is être.</p><p>elle est <b>partie</b> · ils sont <b>arrivés</b> · elles sont <b>allées</b></p><p class="tip">With avoir, the participle agrees only when a direct object comes before it: les lettres que j\'ai <b>écrites</b>.</p>' },
    { h: 'Negation', html: '<p>The negation wraps the auxiliary: je <b>n\'</b>ai <b>pas</b> mangé · elle <b>n\'</b>est <b>pas</b> venue.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Hier, nous ___ allés au cinéma.', options: ['avons', 'sommes'], answer: 1, explain: 'Aller takes être, so the auxiliary is sommes.' },
    { type: 'fill', q: 'Hier, j\'___ une pomme. (manger)', answers: ['ai mangé'], explain: 'Manger takes avoir: j\'ai mangé.' },
    { type: 'fill', q: 'Elle ___ à huit heures. (partir)', answers: ['est partie'], explain: 'Partir takes être, and the participle agrees with the feminine subject: partie.' },
    { type: 'type', prompt: 'I finished my homework yesterday.', answers: ['J\'ai fini mes devoirs hier.'], explain: 'Finir takes avoir, so no agreement.' },
    { type: 'reorder', q: 'She did not come to the party.', words: ['Elle', 'n\'est', 'pas', 'venue', 'à', 'la', 'fête.'], answers: ['Elle n\'est pas venue à la fête.'], explain: 'Venir takes être, so the negation wraps être and the participle agrees: venue.' },
    { type: 'fill', q: 'Correct the sentence: Marie est allé au marché.', answers: ['Marie est allée au marché.'], explain: 'Aller takes être, and Marie is feminine, so the participle is allée.' },
    { type: 'mcq', q: 'Ils ___ à la maison. (rester)', options: ['sont restés', 'ont restés', 'sont resté'], answer: 0, explain: 'Rester takes être and agrees with the masculine plural subject: restés.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['je suis allé(e)', 'I went'], ['j\'ai regardé', 'I watched'], ['elles sont arrivées', 'they arrived'], ['nous avons mangé', 'we ate']], explain: 'Arriver takes être, so the participle agrees with elles: arrivées.' }
  ]
},
{
  id: 'g02', level: 'A2', title: 'Imparfait',
  summary: 'The past for background, habits and descriptions. It sets the scene; the passé composé moves the story forward.',
  sections: [
    { h: 'How it is built', html: '<p>Take the <b>nous</b> form of the present, remove <b>-ons</b>, and add the endings <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p><p>nous parlons → je <b>parlais</b>, nous <b>parlions</b>, ils <b>parlaient</b></p><p class="tip">Être is the only irregular stem: j\'étais, tu étais, nous étions.</p>' },
    { h: 'When to use it', html: '<ul><li>Habits and repeated actions: <i>Le samedi, nous jouions au football.</i></li><li>Description and background: <i>Il faisait beau.</i></li><li>Age and time: <i>Quand j\'avais dix ans…</i></li><li>An action in progress when something else happened: <i>Je dormais quand le téléphone a sonné.</i></li></ul>' },
    { h: 'Imparfait or passé composé?', html: '<p>Think background versus event. Background is the imparfait; a completed event that changes the situation is the passé composé.</p><p class="tip">Quand je suis arrivé, il pleuvait. (<b>arrived</b> = event; <b>it was raining</b> = background)</p>' }
  ],
  exercises: [
    { type: 'fill', q: 'Nous ___ au football chaque samedi. (jouer)', answers: ['jouions'], explain: 'Habitual past: nous jouions. The nous form jouons loses -ons, then takes -ions.' },
    { type: 'fill', q: 'Quand j\'étais petit, je ___ à Lyon. (habiter)', answers: ['habitais'], explain: 'Childhood is background, so the imparfait is used: j\'habitais.' },
    { type: 'mcq', q: 'Il ___ quand je suis sorti.', options: ['pleuvait', 'a plu'], answer: 0, explain: 'Describing the weather at the time is background: il pleuvait.' },
    { type: 'mcq', q: 'Hier, je ___ mon frère au cinéma.', options: ['voyais', 'ai vu'], answer: 1, explain: 'One completed event on a specific day: j\'ai vu.' },
    { type: 'fill', q: 'Tu ___ très fatigué hier soir. (être)', answers: ['étais'], explain: 'Être in the imparfait: tu étais.' },
    { type: 'type', prompt: 'I was living in Paris when I met her.', answers: ['J\'habitais à Paris quand je l\'ai rencontrée.'], explain: 'Habiter is background (imparfait). Rencontrer is the event (passé composé); the participle agrees with l\' (her, feminine).' },
    { type: 'fill', q: 'Ils ___ du sport tous les jours quand ils étaient jeunes. (faire)', answers: ['faisaient'], explain: 'A repeated past habit: faisaient.' },
    { type: 'reorder', q: 'It was raining, so we stayed at home.', words: ['Il', 'pleuvait,', 'alors', 'nous', 'sommes', 'restés', 'à', 'la', 'maison.'], answers: ['Il pleuvait, alors nous sommes restés à la maison.'], explain: 'Pleuvait is background; sommes restés is the event that happened.' }
  ]
},
{
  id: 'g03', level: 'A2', title: 'Direct and indirect object pronouns',
  summary: 'Replace a noun with le, la, les, lui or leur, and place it correctly before the verb.',
  sections: [
    { h: 'Direct object (no preposition)', html: '<p>Replaces the thing or person directly affected: <b>me, te, le, la, nous, vous, les</b>.</p><p>Je <b>le</b> vois. · Tu connais Paul ? Oui, je <b>le</b> connais.</p>' },
    { h: 'Indirect object (à + person)', html: '<p>Replaces a person introduced by <b>à</b>: <b>me, te, lui, nous, vous, leur</b>.</p><p>Je <b>lui</b> parle (= je parle à Marie). · Je <b>leur</b> donne un cadeau.</p><p class="tip">Lui and leur are used for people only. For things, use y.</p>' },
    { h: 'Position', html: '<p>The pronoun goes <b>before the conjugated verb</b>. With an infinitive, it goes before the infinitive: je peux <b>les</b> voir.</p><p>In the passé composé, it goes before the auxiliary: je les ai vus. The participle agrees with a direct object placed before it (les = feminine plural → vues).</p><p>Imperative (positive): the pronoun follows with hyphens: donne-<b>le</b>-moi.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Tu connais Paul ? Oui, je ___ connais bien.', options: ['le', 'lui'], answer: 0, explain: 'Connaître takes a direct object, so le (for a man).' },
    { type: 'mcq', q: 'Tu parles à ta sœur ? Oui, je ___ parle.', options: ['la', 'lui'], answer: 1, explain: 'Parler à takes an indirect object, so lui.' },
    { type: 'fill', q: 'Les fleurs ? Je ___ ai achetées ce matin.', answers: ['les'], explain: 'Les replaces les fleurs before the auxiliary; the participle agrees: achetées.' },
    { type: 'type', prompt: 'I gave the book to him.', answers: ['Je lui ai donné le livre.'], explain: 'Lui = to him (indirect), le livre is the direct object; the participle donné does not agree here.' },
    { type: 'reorder', q: 'I can see them.', words: ['Je', 'peux', 'les', 'voir.'], answers: ['Je peux les voir.'], explain: 'With a modal verb and an infinitive, the pronoun goes before the infinitive.' },
    { type: 'fill', q: 'Correct the pronoun: Ma sœur ? Je lui vois demain.', answers: ['Ma sœur ? Je la vois demain.', 'Ma soeur ? Je la vois demain.'], explain: 'Voir takes a direct object, so la (for ma sœur), not lui.' },
    { type: 'mcq', q: 'Je ___ écris une lettre. (à mon père)', options: ['lui', 'le'], answer: 0, explain: 'Écrire à takes an indirect object: lui.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['je la vois', 'I see her'], ['je leur parle', 'I speak to them'], ['donne-le-moi', 'give it to me'], ['je ne le connais pas', 'I don\'t know him']], explain: 'The pronoun sits before the verb; in the imperative it follows with hyphens.' }
  ]
},
{
  id: 'g04', level: 'A2', title: 'Pronouns y and en',
  summary: 'Y replaces à plus a place or thing. En replaces de plus a noun, or a quantity.',
  sections: [
    { h: 'Y', html: '<p><b>Y</b> replaces <b>à, dans, sur, chez</b> + a place or a thing.</p><p>Tu vas à Paris ? Oui, j\'<b>y</b> vais. · Tu penses à ton avenir ? J\'y pense souvent.</p>' },
    { h: 'En', html: '<p><b>En</b> replaces <b>de</b> + a noun, or a quantity. Keep the quantity in the sentence.</p><p>Tu manges du fromage ? J\'<b>en</b> mange. · Il y a deux enfants → il y <b>en</b> a deux.</p>' },
    { h: 'Position', html: '<p>Both go before the conjugated verb: j\'y vais, j\'en ai cinq.</p><p class="tip">Il y a means there is or there are, so the answer to "Il y a du café ?" is "Oui, il y en a."</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Tu vas à la banque ? Oui, j\'___ vais.', options: ['y', 'en'], answer: 0, explain: 'Aller à a place, so y.' },
    { type: 'mcq', q: 'Tu as des frères ? Oui, j\'___ ai deux.', options: ['en', 'y'], answer: 0, explain: 'Avoir des + noun: replace with en, and keep the quantity deux.' },
    { type: 'fill', q: 'Vous habitez à Marseille ? Oui, nous ___ habitons.', answers: ['y'], explain: 'Habiter à + a place: y.' },
    { type: 'fill', q: 'Combien de livres as-tu ? J\'___ ai cinq.', answers: ['en'], explain: 'Quantity of a noun: en.' },
    { type: 'type', prompt: 'I think about it often. (it = your future)', answers: ['J\'y pense souvent.', 'J\'y pense beaucoup.'], explain: 'Penser à + thing: y.' },
    { type: 'reorder', q: 'I have some, but not many.', words: ['J\'en', 'ai,', 'mais', 'pas', 'beaucoup.'], answers: ['J\'en ai, mais pas beaucoup.'], explain: 'En replaces the noun; the quantity stays in the sentence.' },
    { type: 'mcq', q: 'Il y a du café ? Oui, il ___ a.', options: ['y', 'en'], answer: 1, explain: 'Il y a du café: the du café becomes en.' },
    { type: 'fill', q: 'Correct the sentence: Oui, je y vais.', answers: ['Oui, j\'y vais.', 'oui j\'y vais'], explain: 'Before a vowel, je becomes j\' and y joins the verb.' }
  ]
},
{
  id: 'g05', level: 'A2', title: 'Negation',
  summary: 'Ne… pas, jamais, plus, rien, personne, and what happens to un, une and de after a negation.',
  sections: [
    { h: 'The pairs', html: '<ul><li><b>ne… pas</b>: not</li><li><b>ne… jamais</b>: never</li><li><b>ne… plus</b>: no longer</li><li><b>ne… rien</b>: nothing</li><li><b>ne… personne</b>: nobody</li></ul>' },
    { h: 'Position', html: '<p>In the present, ne goes before the verb (and any object pronoun), and the second word after it: je ne fume <b>pas</b>.</p><p>In the passé composé, the second word goes around the auxiliary, except <b>personne</b>, which comes after the participle: je n\'ai <b>rien</b> mangé · je n\'ai vu <b>personne</b>.</p>' },
    { h: 'Un, une, des, du after a negation', html: '<p>After a negation, un, une, du, de la and des become <b>de</b>: je n\'ai pas <b>de</b> voiture.</p><p class="tip">Exception: after être, the article stays: ce n\'est pas un problème.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Je n\'ai ___ voiture.', options: ['pas de', 'pas une'], answer: 0, explain: 'Après une négation, un/une becomes de.' },
    { type: 'fill', q: 'Il n\'a ___ mangé depuis ce matin.', answers: ['rien'], explain: 'Rien goes after the auxiliary in the passé composé: il n\'a rien mangé.' },
    { type: 'fill', q: 'Nous ne sommes ___ allés en Espagne.', answers: ['jamais'], explain: 'Jamais goes after the auxiliary: nous ne sommes jamais allés.' },
    { type: 'type', prompt: 'I don\'t have any friends here.', answers: ['Je n\'ai pas d\'amis ici.'], explain: 'Pas de + noun (any becomes de before a vowel: d\'amis).' },
    { type: 'mcq', q: 'Tu as vu quelqu\'un ? Non, je n\'ai vu ___.', options: ['personne', 'rien'], answer: 0, explain: 'Personne refers to people, and it comes after the participle.' },
    { type: 'reorder', q: 'I no longer smoke.', words: ['Je', 'ne', 'fume', 'plus.'], answers: ['Je ne fume plus.'], explain: 'Ne… plus: no longer.' },
    { type: 'mcq', q: '___ problème.  (It is not a problem.)', options: ['Ce n\'est pas un', 'Ce n\'est pas de'], answer: 0, explain: 'After être, the article stays: un problème.' },
    { type: 'fill', q: 'Correct the sentence: Je ne suis jamais pas fatigué.', answers: ['Je ne suis jamais fatigué.', 'je ne suis jamais fatigue'], explain: 'Use only one negative pair: ne… jamais.' }
  ]
},
{
  id: 'g06', level: 'A2', title: 'Comparatives and superlatives',
  summary: 'Plus, moins, aussi… que; the irregular meilleur and mieux; and the superlative with le plus.',
  sections: [
    { h: 'Comparing adjectives and adverbs', html: '<p><b>plus</b> + adjective/adverb + <b>que</b> (more … than) · <b>moins</b> … <b>que</b> (less … than) · <b>aussi</b> … <b>que</b> (as … as).</p><p>Paris est <b>plus grande que</b> Lyon. · Il est <b>aussi</b> intelligent <b>que</b> sa sœur.</p>' },
    { h: 'With nouns', html: '<p><b>plus de</b> / <b>moins de</b> / <b>autant de</b> + noun + <b>que</b>.</p><p>Elle a <b>plus d\'argent que</b> moi. · Ils ont <b>autant d\'amis que</b> nous.</p>' },
    { h: 'Irregular forms', html: '<table><tr><th>Adjective</th><th>Comparative</th><th>Adverb</th><th>Comparative</th></tr><tr><td>bon</td><td>meilleur que</td><td>bien</td><td>mieux que</td></tr></table>' },
    { h: 'Superlative', html: '<p><b>le / la / les plus</b> + adjective, or <b>le / la / les moins</b> + adjective: <i>la ville la plus belle de France</i>. The <i>de</i> after the superlative means <i>in</i> or <i>of</i>.</p>' }
  ],
  exercises: [
    { type: 'mcq', q: 'Paris est ___ grande que Lyon.', options: ['plus', 'plus de'], answer: 0, explain: 'Plus + adjective + que. Plus de is used only with nouns.' },
    { type: 'fill', q: 'Ce film est ___ bon que le livre.', answers: ['meilleur'], explain: 'Bon becomes meilleur in the comparative.' },
    { type: 'fill', q: 'C\'est la ville la ___ belle de France.', answers: ['plus'], explain: 'Superlative: la plus belle.' },
    { type: 'mcq', q: 'Elle chante ___ que sa sœur.', options: ['mieux', 'meilleur'], answer: 0, explain: 'Chanter (a verb) takes the adverb mieux.' },
    { type: 'type', prompt: 'She has more money than me.', answers: ['Elle a plus d\'argent que moi.'], explain: 'Plus d\'argent que moi: money is a noun, so plus de.' },
    { type: 'reorder', q: 'This is the most interesting book.', words: ['C\'est', 'le', 'livre', 'le', 'plus', 'intéressant.'], answers: ['C\'est le livre le plus intéressant.'], explain: 'Le plus + adjective, placed after the noun here.' },
    { type: 'mcq', q: 'Ils ont ___ d\'amis que nous.', options: ['autant', 'aussi'], answer: 0, explain: 'Autant de + noun + que.' },
    { type: 'match', q: 'Match the French with the English.', pairs: [['aussi grand que', 'as tall as'], ['moins cher que', 'cheaper than'], ['le plus rapide', 'the fastest'], ['meilleur que', 'better than']], explain: 'Remember: bon → meilleur, and bien → mieux.' }
  ]
},
{
  id: 'g07', level: 'A2', title: 'The future: futur proche and futur simple',
  summary: 'Use aller + infinitive for the near future, and learn the stems for the simple future.',
  sections: [
    { h: 'Futur proche', html: '<p>Present of <b>aller</b> + infinitive: je vais partir · nous allons manger.</p>' },
    { h: 'Futur simple', html: '<p>Take the infinitive (for -re verbs, drop the final e) and add <b>-ai, -as, -a, -ons, -ez, -ont</b>.</p><p>parler → je parlerai · prendre → je prendrai</p>' },
    { h: 'Irregular stems', html: '<table><tr><th>Infinitive</th><th>Stem</th><th>Infinitive</th><th>Stem</th></tr><tr><td>être</td><td>ser-</td><td>venir</td><td>viendr-</td></tr><tr><td>avoir</td><td>aur-</td><td>voir</td><td>verr-</td></tr><tr><td>aller</td><td>ir-</td><td>devoir</td><td>devr-</td></tr><tr><td>faire</td><td>fer-</td><td>falloir</td><td>faudr-</td></tr><tr><td>pouvoir</td><td>pourr-</td><td>envoyer</td><td>enverr-</td></tr><tr><td>vouloir</td><td>voudr-</td><td>savoir</td><td>saur-</td></tr></table>' },
    { h: 'After quand', html: '<p>French uses the future after <b>quand</b> or <b>lorsque</b> when the event is in the future, where English uses the present: <i>Quand je serai à Paris, je te verrai.</i></p>' }
  ],
  exercises: [
    { type: 'fill', q: 'Demain, j\'___ à Paris. (aller)', answers: ['irai'], explain: 'Aller has the stem ir-: j\'irai.' },
    { type: 'mcq', q: 'Nous ___ partir à huit heures.', options: ['allons', 'serons'], answer: 0, explain: 'Futur proche: aller + infinitive.' },
    { type: 'fill', q: 'Quand il ___ vingt ans, il voyagera. (avoir)', answers: ['aura'], explain: 'Avoir has the stem aur-: il aura.' },
    { type: 'fill', q: 'Vous ___ venir demain ? (pouvoir)', answers: ['pourrez'], explain: 'Pouvoir has the stem pourr-; vous pourrez.' },
    { type: 'type', prompt: 'I will see you tomorrow.', answers: ['Je te verrai demain.', 'Je vous verrai demain.'], explain: 'Voir has the stem verr-.' },
    { type: 'reorder', q: 'We will be happy there.', words: ['Nous', 'serons', 'heureux', 'là-bas.'], answers: ['Nous serons heureux là-bas.'], explain: 'Être: stem ser-, so serons.' },
    { type: 'mcq', q: 'Elles ___ leurs devoirs ce soir. (faire)', options: ['feront', 'feraient'], answer: 0, explain: 'Futur simple: feront. (Feraient is the conditional.)' },
    { type: 'fix', q: 'Correct the sentence: Je vais partirai demain.', answers: ['Je partirai demain.'], explain: 'Use either the futur proche or the futur simple, not both.' }
  ]
}
]);
