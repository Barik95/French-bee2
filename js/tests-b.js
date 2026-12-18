// Second set of five hard questions per topic. Together with tests.js this gives
// ten hard questions per topic. Written for this site; not copied from any book.
(function () {
  var MORE = {
    h01: [
      { type: 'type', prompt: 'Do you (vous) work in an office?', answers: ['Travaillez-vous dans un bureau ?'], explain: 'Inversion with vous: travaillez-vous.' },
      { type: 'fill', q: 'Ils ___ (regarder) la télé le soir.', answers: ['regardent'], explain: 'Regarder: ils regardent.' },
      { type: 'fix', q: 'Correct the sentence: Nous aimons jouons au tennis.', answers: ['Nous aimons jouer au tennis.'], explain: 'Aimer + infinitive: jouer.' },
      { type: 'reorder', q: 'They often listen to music.', words: ['Ils', 'écoutent', 'souvent', 'de', 'la', 'musique.'], answers: ['Ils écoutent souvent de la musique.'], explain: 'Écouter takes no preposition; de la = some music.' },
      { type: 'type', prompt: 'I call my mother every Sunday.', answers: ['J\'appelle ma mère tous les dimanches.'], explain: 'Appeler: j\'appelle.' }
    ],
    h02: [
      { type: 'type', prompt: 'We choose the restaurant together.', answers: ['Nous choisissons le restaurant ensemble.'], explain: 'Choisir: nous choisissons.' },
      { type: 'fill', q: 'Je ne ___ jamais mes devoirs à temps. (finir)', answers: ['finis'], explain: 'Finir: je finis.' },
      { type: 'fix', q: 'Correct the sentence: Elle rend le livre à la bibliothèque, mais elle ne répondent pas.', answers: ['Elle rend le livre à la bibliothèque, mais elle ne répond pas.'], explain: 'Répondre: elle répond.' },
      { type: 'reorder', q: 'Do they finish at five?', words: ['Finissent-ils', 'à', 'cinq', 'heures', '?'], answers: ['Finissent-ils à cinq heures ?'], explain: 'Inversion with ils.' },
      { type: 'type', prompt: 'You (tu) lose your glasses too often.', answers: ['Tu perds tes lunettes trop souvent.'], explain: 'Perdre: tu perds.' }
    ],
    h03: [
      { type: 'type', prompt: 'We are tired after work.', answers: ['Nous sommes fatigués après le travail.'], explain: 'Être with an adjective, agreeing with nous (masculine plural).' },
      { type: 'fill', q: 'Tu ___ (avoir) raison, je suis désolé.', answers: ['as'], explain: 'Avoir: tu as.' },
      { type: 'fix', q: 'Correct the sentence: Vous êtes soif ?', answers: ['Vous avez soif ?'], explain: 'Feeling thirsty uses avoir.' },
      { type: 'reorder', q: 'There are many people in the street.', words: ['Il', 'y', 'a', 'beaucoup', 'de', 'gens', 'dans', 'la', 'rue.'], answers: ['Il y a beaucoup de gens dans la rue.'], explain: 'Beaucoup de + noun.' },
      { type: 'type', prompt: 'Are you (vous) hungry?', answers: ['Avez-vous faim ?'], explain: 'Avoir faim.' }
    ],
    h04: [
      { type: 'type', prompt: 'Do you want to come with us? (tu)', answers: ['Veux-tu venir avec nous ?', 'Est-ce que tu veux venir avec nous ?'], explain: 'Vouloir + infinitive.' },
      { type: 'fill', q: 'Elles ___ (faire) du sport le samedi.', answers: ['font'], explain: 'Faire: elles font.' },
      { type: 'fix', q: 'Correct the sentence: Tu vas le faire, je vas aussi.', answers: ['Tu vas le faire, je vais aussi.'], explain: 'Aller: je vais.' },
      { type: 'reorder', q: 'Where are you going this summer?', words: ['Où', 'vas-tu', 'cet', 'été', '?'], answers: ['Où vas-tu cet été ?'], explain: 'Inversion with tu.' },
      { type: 'type', prompt: 'We have just finished dinner.', answers: ['Nous venons de finir le dîner.'], explain: 'Venir de + infinitive: just happened.' }
    ],
    h05: [
      { type: 'type', prompt: 'She can speak three languages.', answers: ['Elle peut parler trois langues.'], explain: 'Pouvoir: ability.' },
      { type: 'fill', q: 'Vous ___ (devoir) partir avant midi.', answers: ['devez'], explain: 'Devoir: vous devez.' },
      { type: 'fix', q: 'Correct the sentence: Je sais venir demain à la fête.', answers: ['Je peux venir demain à la fête.'], explain: 'Pouvoir for being able to come; savoir is for knowing facts or skills.' },
      { type: 'reorder', q: 'Do you know where the station is?', words: ['Sais-tu', 'où', 'est', 'la', 'gare', '?'], answers: ['Sais-tu où est la gare ?'], explain: 'Savoir + où: an indirect question.' },
      { type: 'type', prompt: 'We want to visit Rome.', answers: ['Nous voulons visiter Rome.'], explain: 'Vouloir: nous voulons.' }
    ],
    h06: [
      { type: 'type', prompt: 'They have written a long letter.', answers: ['Ils ont écrit une longue lettre.'], explain: 'Écrire: écrit.' },
      { type: 'fill', q: 'Nous avons ___ (faire) une erreur.', answers: ['fait'], explain: 'Faire: fait.' },
      { type: 'fix', q: 'Correct the sentence: Elle a ouvert la porte et elle est sorti.', answers: ['Elle a ouvert la porte et elle est sortie.'], explain: 'Sortir takes être: the participle agrees with elle.' },
      { type: 'reorder', q: 'I have never read this book.', words: ['Je', 'n\'ai', 'jamais', 'lu', 'ce', 'livre.'], answers: ['Je n\'ai jamais lu ce livre.'], explain: 'Lire: lu.' },
      { type: 'fill', q: 'Ils se sont ___ (mettre) en route tôt.', answers: ['mis'], explain: 'Se mettre: the se is a direct object before the verb, so no agreement: mis.' }
    ],
    h07: [
      { type: 'type', prompt: 'Why are you late?', answers: ['Pourquoi es-tu en retard ?'], explain: 'Inversion with tu.' },
      { type: 'fill', q: 'Combien ___-vous (payer) ?', answers: ['payez'], explain: 'Inversion with vous: payez-vous.' },
      { type: 'fix', q: 'Correct the sentence: Qu\'est-ce que tu fais-tu ce soir ?', answers: ['Qu\'est-ce que tu fais ce soir ?'], explain: 'Use est-ce que or inversion, not both.' },
      { type: 'reorder', q: 'How much does this cost?', words: ['Combien', 'coûte', 'ceci', '?'], answers: ['Combien coûte ceci ?'], explain: 'Combien + inversion with a noun or ceci.' },
      { type: 'type', prompt: 'Who did you see yesterday?', answers: ['Qui as-tu vu hier ?'], explain: 'Passé composé with inversion: as-tu vu.' }
    ],
    h08: [
      { type: 'type', prompt: 'The children eat the bread in the kitchen.', answers: ['Les enfants mangent le pain dans la cuisine.'], explain: 'Definite article with a general or specific noun.' },
      { type: 'fill', q: 'Il ne boit jamais ___ lait.', answers: ['de'], explain: 'After a negation, du, de la and des become de.' },
      { type: 'fix', q: 'Correct the sentence: J\'ai acheté un chats.', answers: ['J\'ai acheté un chat.'], explain: 'Un chat: singular, no s.' },
      { type: 'reorder', q: 'We need some sugar.', words: ['Nous', 'avons', 'besoin', 'de', 'sucre.'], answers: ['Nous avons besoin de sucre.'], explain: 'Avoir besoin de + noun, with no article.' },
      { type: 'fill', q: 'C\'est ___ livre de mon père.', answers: ['le'], explain: 'Definite article: le livre.' }
    ],
    h09: [
      { type: 'type', prompt: 'My brothers are tall and kind.', answers: ['Mes frères sont grands et gentils.'], explain: 'Plural adjectives agree with the plural noun.' },
      { type: 'fill', q: 'Elle a une ___ (beau) robe.', answers: ['belle'], explain: 'Beau → belle before a feminine noun.' },
      { type: 'fix', q: 'Correct the sentence: C\'est un voiture rouge.', answers: ['C\'est une voiture rouge.'], explain: 'Voiture is feminine: une.' },
      { type: 'reorder', q: 'Our new neighbours are very nice.', words: ['Nos', 'nouveaux', 'voisins', 'sont', 'très', 'gentils.'], answers: ['Nos nouveaux voisins sont très gentils.'], explain: 'Nouveau goes before the noun; nos is plural.' },
      { type: 'fill', q: 'Je te présente ___ amie Julie.', answers: ['mon'], explain: 'Amie is feminine, but it starts with a vowel: mon amie.' }
    ],
    h10: [
      { type: 'type', prompt: 'The shop closes at nine in the evening.', answers: ['Le magasin ferme à vingt et une heures.', 'Le magasin ferme à 21 heures.'], explain: 'Evening times use the 24-hour clock in French.' },
      { type: 'fill', q: 'Il y a ___ (100) élèves dans l\'école.', answers: ['cent'], explain: 'Cent: one hundred.' },
      { type: 'fix', q: 'Correct the sentence: Nous sommes le trente-et-un mars.', answers: ['Nous sommes le trente et un mars.'], explain: 'Trente et un: no hyphens.' },
      { type: 'reorder', q: 'It is a quarter past two.', words: ['Il', 'est', 'deux', 'heures', 'et', 'quart.'], answers: ['Il est deux heures et quart.'], explain: 'Et quart for a quarter past.' },
      { type: 'type', prompt: 'I was born in 1995.', answers: ['Je suis né en mille neuf cent quatre-vingt-quinze.', 'Je suis né en 1995.'], explain: 'Years are read as numbers in full, or in the short form.' }
    ],
    h11: [
      { type: 'type', prompt: 'Don\'t forget your keys! (tu)', answers: ['N\'oublie pas tes clés !'], explain: 'Negative tu imperative: oublie.' },
      { type: 'fill', q: 'Soyez ___ (calme) !', answers: ['calmes'], explain: 'Adjective agreement with vous: calmes.' },
      { type: 'fix', q: 'Correct the sentence: Ne lui le dis pas !', answers: ['Ne le lui dis pas !'], explain: 'Order: le before lui.' },
      { type: 'reorder', q: 'Give it to them! (vous)', words: ['Donnez-le-leur', '!'], answers: ['Donnez-le-leur !'], explain: 'Positive imperative: le, then leur.' },
      { type: 'type', prompt: 'Go to bed now! (tu)', answers: ['Va te coucher maintenant !', 'Va te coucher !'], explain: 'Aller imperative: va. Reflexive te before the infinitive.' }
    ],
    g01: [
      { type: 'type', prompt: 'She stayed at home all weekend.', answers: ['Elle est restée à la maison tout le week-end.'], explain: 'Rester takes être; restée agrees with elle.' },
      { type: 'fill', q: 'Nous ___ (prendre) le train de six heures.', answers: ['avons pris'], explain: 'Prendre takes avoir: avons pris.' },
      { type: 'fix', q: 'Correct the sentence: Les enfants sont jouer dehors hier.', answers: ['Les enfants ont joué dehors hier.'], explain: 'Jouer takes avoir: ont joué.' },
      { type: 'reorder', q: 'I did not understand the question.', words: ['Je', 'n\'ai', 'pas', 'compris', 'la', 'question.'], answers: ['Je n\'ai pas compris la question.'], explain: 'Negation around the auxiliary.' },
      { type: 'fill', q: 'Mes amies sont ___ (partir) à midi.', answers: ['parties'], explain: 'Partir takes être: parties agrees with the feminine plural subject.' }
    ],
    g02: [
      { type: 'type', prompt: 'I used to live near the sea.', answers: ['J\'habitais près de la mer.'], explain: 'Habitual past: imparfait.' },
      { type: 'fill', q: 'Pendant qu\'il ___ (travailler), elle lisait.', answers: ['travaillait'], explain: 'Background action: imparfait.' },
      { type: 'fix', q: 'Correct the sentence: Hier, il a fait beau, alors nous sommes allés à la plage.', answers: ['Hier, il faisait beau, alors nous sommes allés à la plage.'], explain: 'Weather descriptions in the past use imparfait.' },
      { type: 'reorder', q: 'She was reading when the phone rang.', words: ['Elle', 'lisait', 'quand', 'le', 'téléphone', 'a', 'sonné.'], answers: ['Elle lisait quand le téléphone a sonné.'], explain: 'Background (imparfait) and the event (passé composé).' },
      { type: 'fill', q: 'Quand j\'étais petit, je ___ (aller) à la plage chaque été.', answers: ['allais'], explain: 'Repeated past actions: imparfait.' }
    ],
    g03: [
      { type: 'type', prompt: 'Can you help me? (vous)', answers: ['Pouvez-vous m\'aider ?'], explain: 'Pronoun before the infinitive: m\'aider.' },
      { type: 'fill', q: 'Je ___ connais depuis longtemps. (him)', answers: ['le'], explain: 'Connaître takes a direct object: le.' },
      { type: 'fix', q: 'Correct the sentence: Je ne lui ai pas vu.', answers: ['Je ne l\'ai pas vu.'], explain: 'Voir takes a direct object: l\'.' },
      { type: 'reorder', q: 'I told them the truth.', words: ['Je', 'leur', 'ai', 'dit', 'la', 'vérité.'], answers: ['Je leur ai dit la vérité.'], explain: 'Dire à quelqu\'un: leur.' },
      { type: 'fill', q: 'Nous ___ avons vus hier.', answers: ['les'], explain: 'Direct object before the auxiliary: les, with vus agreeing.' }
    ],
    g04: [
      { type: 'type', prompt: 'I have some money, but I don\'t need any.', answers: ['J\'ai de l\'argent, mais je n\'en ai pas besoin.'], explain: 'En replaces the quantity: n\'en ai pas besoin.' },
      { type: 'fill', q: 'Vous avez des frères ? Oui, j\'___ ai deux.', answers: ['en'], explain: 'En replaces de + noun.' },
      { type: 'fix', q: 'Correct the sentence: Je pense y souvent.', answers: ['J\'y pense souvent.'], explain: 'Penser à: y before the verb.' },
      { type: 'reorder', q: 'There are two of them on the table.', words: ['Il', 'y', 'en', 'a', 'deux', 'sur', 'la', 'table.'], answers: ['Il y en a deux sur la table.'], explain: 'Il y en a + number.' },
      { type: 'fill', q: 'Vous allez à Paris ce week-end ? Oui, nous ___ allons.', answers: ['y'], explain: 'Y replaces à + place.' }
    ],
    g05: [
      { type: 'type', prompt: 'Nobody has ever told me that.', answers: ['Personne ne me l\'a jamais dit.'], explain: 'Personne as subject, jamais after the auxiliary.' },
      { type: 'fill', q: 'Il n\'y a ___ de pain.', answers: ['plus'], explain: 'Ne ... plus: no more.' },
      { type: 'fix', q: 'Correct the sentence: Il ne veut rien pas manger.', answers: ['Il ne veut rien manger.'], explain: 'Rien replaces pas.' },
      { type: 'reorder', q: 'Nothing is ready yet.', words: ['Rien', 'n\'est', 'encore', 'prêt.'], answers: ['Rien n\'est encore prêt.'], explain: 'Rien as subject, with ne before the verb.' },
      { type: 'fill', q: 'Je ne suis ___ allé à Rome.', answers: ['jamais'], explain: 'Ne ... jamais around the auxiliary.' }
    ],
    g06: [
      { type: 'type', prompt: 'He is the youngest in the family.', answers: ['Il est le plus jeune de la famille.'], explain: 'Le plus + adjective.' },
      { type: 'fill', q: 'Ce film est ___ (bon) que le livre.', answers: ['meilleur'], explain: 'Good has an irregular comparative: meilleur.' },
      { type: 'fix', q: 'Correct the sentence: Le café est plus bon que le thé.', answers: ['Le café est meilleur que le thé.'], explain: 'Meilleur, not plus bon.' },
      { type: 'reorder', q: 'This is the most expensive car in the shop.', words: ['C\'est', 'la', 'voiture', 'la', 'plus', 'chère', 'du', 'magasin.'], answers: ['C\'est la voiture la plus chère du magasin.'], explain: 'La plus + adjective, then du for in.' },
      { type: 'fill', q: 'Plus je travaille, ___ je suis fatigué.', answers: ['plus'], explain: 'Plus ... plus: the more ... the more.' }
    ],
    g07: [
      { type: 'type', prompt: 'Next year, we will move to Lyon.', answers: ['L\'année prochaine, nous déménagerons à Lyon.'], explain: 'Futur simple: déménagerons.' },
      { type: 'fill', q: 'Quand vous ___ (venir), je vous montrerai la maison.', answers: ['viendrez'], explain: 'Quand + future: viendrez.' },
      { type: 'fix', q: 'Correct the sentence: Demain, je vais mange au restaurant.', answers: ['Demain, je vais manger au restaurant.'], explain: 'Aller + infinitive: manger.' },
      { type: 'reorder', q: 'They will be happy when they see you.', words: ['Ils', 'seront', 'heureux', 'quand', 'ils', 'te', 'verront.'], answers: ['Ils seront heureux quand ils te verront.'], explain: 'Future of être: seront; voir: verront.' },
      { type: 'fill', q: 'Quand je ___ (avoir) le temps, je t\'appellerai.', answers: ['aurai'], explain: 'Quand + future: aurai.' }
    ],
    g08: [
      { type: 'type', prompt: 'I would like a coffee, please.', answers: ['Je voudrais un café, s\'il vous plaît.'], explain: 'Vouloir in the conditional: voudrais.' },
      { type: 'fill', q: 'Vous ___ (devoir) partir plus tôt.', answers: ['devriez'], explain: 'Devoir in the conditional gives advice: devriez.' },
      { type: 'fix', q: 'Correct the sentence: Si je serai riche, je voyagerai.', answers: ['Si j\'étais riche, je voyagerais.'], explain: 'Si + imparfait, then conditional.' },
      { type: 'reorder', q: 'Would you mind opening the window?', words: ['Pourriez-vous', 'ouvrir', 'la', 'fenêtre', '?'], answers: ['Pourriez-vous ouvrir la fenêtre ?'], explain: 'Polite request with the conditional of pouvoir.' },
      { type: 'fill', q: 'À ta place, je ___ (partir) tout de suite.', answers: ['partirais'], explain: 'Advice with the conditional: partirais.' }
    ],
    g09: [
      { type: 'type', prompt: 'Although it is late, I still want to go out.', answers: ['Bien qu\'il soit tard, je veux encore sortir.'], explain: 'Bien que + subjunctive: soit.' },
      { type: 'fill', q: 'Il faut que tu ___ (prendre) ton médicament.', answers: ['prennes'], explain: 'Prendre in the subjunctive: prennes.' },
      { type: 'fix', q: 'Correct the sentence: Je veux que tu peux venir.', answers: ['Je veux que tu puisses venir.'], explain: 'Pouvoir in the subjunctive: puisses.' },
      { type: 'reorder', q: 'I hope that you are well.', words: ['J\'espère', 'que', 'tu', 'vas', 'bien.'], answers: ['J\'espère que tu vas bien.'], explain: 'Espérer que takes the indicative.' },
      { type: 'fill', q: 'Pour que nous ___ (arriver) à l\'heure, il faut partir maintenant.', answers: ['arrivions'], explain: 'Pour que + subjunctive: arrivions.' }
    ],
    g10: [
      { type: 'type', prompt: 'The friend who helped me is coming tonight.', answers: ['L\'ami qui m\'a aidé vient ce soir.'], explain: 'Qui as the subject of the second clause.' },
      { type: 'fill', q: 'Voici les livres ___ je t\'ai parlé.', answers: ['dont'], explain: 'Parler de: dont.' },
      { type: 'fix', q: 'Correct the sentence: C\'est la femme que parle français.', answers: ['C\'est la femme qui parle français.'], explain: 'Qui is the subject of parle.' },
      { type: 'reorder', q: 'The city which I visited last year is beautiful.', words: ['La', 'ville', 'que', 'j\'ai', 'visitée', 'l\'année', 'dernière', 'est', 'belle.'], answers: ['La ville que j\'ai visitée l\'année dernière est belle.'], explain: 'Que is the object; visitée agrees with the object that comes before.' },
      { type: 'fill', q: 'Le restaurant ___ nous avons mangé était excellent.', answers: ['où'], explain: 'Où for a place.' }
    ],
    g11: [
      { type: 'type', prompt: 'The children are going to bed early.', answers: ['Les enfants se couchent tôt.'], explain: 'Se coucher: se couchent.' },
      { type: 'fill', q: 'Ils ___ (se disputer) souvent.', answers: ['se disputent'], explain: 'Se disputer: ils se disputent.' },
      { type: 'fix', q: 'Correct the sentence: Elles se sont rencontré à Paris.', answers: ['Elles se sont rencontrées à Paris.'], explain: 'The se is a direct object, so the participle agrees: rencontrées.' },
      { type: 'reorder', q: 'Are you (vous) getting ready for the party?', words: ['Vous', 'préparez-vous', 'pour', 'la', 'fête', '?'], answers: ['Vous préparez-vous pour la fête ?'], explain: 'Inversion with a pronominal verb.' },
      { type: 'fill', q: 'Tu ___ mon nom ? (se rappeler)', answers: ['te rappelles'], explain: 'Se rappeler: tu te rappelles.' }
    ],
    g12: [
      { type: 'type', prompt: 'The bridge was built in 1900.', answers: ['Le pont a été construit en 1900.'], explain: 'Passé composé passive: a été construit.' },
      { type: 'fill', q: 'Ces lettres ___ (écrire) il y a longtemps.', answers: ['ont été écrites'], explain: 'Plural passive, agreeing with lettres.' },
      { type: 'fix', q: 'Correct the sentence: La porte a été fermé par Marc.', answers: ['La porte a été fermée par Marc.'], explain: 'Passive participle agrees with la porte.' },
      { type: 'reorder', q: 'The bread is baked every morning.', words: ['Le', 'pain', 'est', 'cuit', 'chaque', 'matin.'], answers: ['Le pain est cuit chaque matin.'], explain: 'Present passive: est cuit.' },
      { type: 'fill', q: 'Ces photos ___ (prendre) par mon frère.', answers: ['ont été prises'], explain: 'Passive in the passé composé, feminine plural.' }
    ],
    g13: [
      { type: 'type', prompt: 'By practising every day, you will improve.', answers: ['En pratiquant tous les jours, tu vas progresser.'], explain: 'En + gerund: by doing.' },
      { type: 'fill', q: 'Elle est partie ___ (pleurer).', answers: ['en pleurant'], explain: 'En + gerund for manner.' },
      { type: 'fix', q: 'Correct the sentence: En tant écoutant la radio, il conduit.', answers: ['En écoutant la radio, il conduit.'], explain: 'Gerund: en écoutant.' },
      { type: 'reorder', q: 'Having finished, she went home.', words: ['Ayant', 'fini,', 'elle', 'est', 'rentrée', 'chez', 'elle.'], answers: ['Ayant fini, elle est rentrée chez elle.'], explain: 'Perfect participle: ayant fini.' },
      { type: 'fill', q: 'Il se trompe en ___ (répéter) la même erreur.', answers: ['répétant'], explain: 'En + gerund: répétant.' }
    ],
    g14: [
      { type: 'type', prompt: 'I am afraid that you will be late.', answers: ['J\'ai peur que tu sois en retard.'], explain: 'Avoir peur que + subjunctive.' },
      { type: 'fill', q: 'Bien qu\'elle ___ (être) fatiguée, elle a travaillé.', answers: ['soit'], explain: 'Bien que + subjunctive: soit.' },
      { type: 'fix', q: 'Correct the sentence: Je doute qu\'il vient demain.', answers: ['Je doute qu\'il vienne demain.'], explain: 'Douter que + subjunctive: vienne.' },
      { type: 'reorder', q: 'We are happy that they have come.', words: ['Nous', 'sommes', 'contents', 'qu\'ils', 'soient', 'venus.'], answers: ['Nous sommes contents qu\'ils soient venus.'], explain: 'Past subjunctive: soient venus.' },
      { type: 'fill', q: 'Je suis triste qu\'elle ___ (partir).', answers: ['soit partie'], explain: 'Past subjunctive: soit partie.' }
    ],
    g15: [
      { type: 'type', prompt: 'If she had arrived earlier, we would have eaten together.', answers: ['Si elle était arrivée plus tôt, nous aurions mangé ensemble.'], explain: 'Si + plus-que-parfait, conditionnel passé.' },
      { type: 'fill', q: 'Si j\'___ (savoir), je te l\'aurais dit.', answers: ['avais su'], explain: 'Si + plus-que-parfait: avais su.' },
      { type: 'fix', q: 'Correct the sentence: Si tu viendrais, je serais content.', answers: ['Si tu venais, je serais content.'], explain: 'After si: imparfait, never the conditional.' },
      { type: 'reorder', q: 'If you had told me, I would have helped you.', words: ['Si', 'tu', 'me', 'l\'avais', 'dit,', 'je', 't\'aurais', 'aidé.'], answers: ['Si tu me l\'avais dit, je t\'aurais aidé.'], explain: 'Plus-que-parfait in the si clause, conditionnel passé after.' },
      { type: 'fill', q: 'Si nous ___ (avoir) de l\'argent, nous achèterions une maison.', answers: ['avions'], explain: 'Si + imparfait: avions.' }
    ],
    g16: [
      { type: 'type', prompt: 'He told me that he would come back soon.', answers: ['Il m\'a dit qu\'il reviendrait bientôt.'], explain: 'Future becomes conditional in reported speech.' },
      { type: 'fill', q: 'Elle nous a demandé ___ (when) nous partions.', answers: ['quand'], explain: 'Question word kept: quand.' },
      { type: 'fix', q: 'Correct the sentence: Il m\'a demandé pourquoi je suis en retard.', answers: ['Il m\'a demandé pourquoi j\'étais en retard.'], explain: 'Reported tense: imparfait.' },
      { type: 'reorder', q: 'She asked whether we would come.', words: ['Elle', 'a', 'demandé', 'si', 'nous', 'viendrions.'], answers: ['Elle a demandé si nous viendrions.'], explain: 'Si reports a yes or no question.' },
      { type: 'fill', q: 'Il m\'a dit de ___ (venir) plus tôt.', answers: ['venir'], explain: 'Dire de + infinitive.' }
    ],
    g17: [
      { type: 'type', prompt: 'Despite the rain, we went out.', answers: ['Malgré la pluie, nous sommes sortis.'], explain: 'Malgré + noun.' },
      { type: 'fill', q: 'Il est fatigué ; ___ il continue.', answers: ['pourtant'], explain: 'Pourtant: however, a contrasting connector.' },
      { type: 'fix', q: 'Correct the sentence: Il a réussi, bien qu\'il était malade.', answers: ['Il a réussi, bien qu\'il soit malade.'], explain: 'Bien que + subjunctive.' },
      { type: 'reorder', q: 'In spite of the cold, he went swimming.', words: ['Malgré', 'le', 'froid,', 'il', 'est', 'allé', 'nager.'], answers: ['Malgré le froid, il est allé nager.'], explain: 'Malgré + noun, then the infinitive.' },
      { type: 'fill', q: 'Je viendrai ___ tu me le demandes.', answers: ['à condition que'], explain: 'À condition que + subjunctive.' }
    ],
    g18: [
      { type: 'type', prompt: 'We are going to Spain and to Italy.', answers: ['Nous allons en Espagne et en Italie.'], explain: 'Feminine countries take en.' },
      { type: 'fill', q: 'Il revient ___ Belgique demain.', answers: ['de'], explain: 'Revenir de + country: de Belgique.' },
      { type: 'fix', q: 'Correct the sentence: Il habite à Portugal.', answers: ['Il habite au Portugal.'], explain: 'Le Portugal is masculine: au.' },
      { type: 'reorder', q: 'She is working in the United States.', words: ['Elle', 'travaille', 'aux', 'États-Unis.'], answers: ['Elle travaille aux États-Unis.'], explain: 'Plural countries take aux.' },
      { type: 'fill', q: 'Nous rentrons ___ Londres ce soir.', answers: ['de'], explain: 'Rentrer de + city: de Londres.' }
    ],
    a01: [
      { type: 'type', prompt: 'She had never seen snow before.', answers: ['Elle n\'avait jamais vu la neige auparavant.'], explain: 'Plus-que-parfait: avait vu; jamais after the auxiliary.' },
      { type: 'fill', q: 'Quand je suis arrivé, le film ___ (déjà/commencer).', answers: ['avait déjà commencé'], explain: 'Plus-que-parfait with déjà between auxiliary and participle.' },
      { type: 'fix', q: 'Correct the sentence: Nous avions finis le travail quand tu es arrivé.', answers: ['Nous avions fini le travail quand tu es arrivé.'], explain: 'Avoir with a direct object before: no agreement.' },
      { type: 'reorder', q: 'We had already left when they called.', words: ['Nous', 'étions', 'déjà', 'partis', 'quand', 'ils', 'ont', 'appelé.'], answers: ['Nous étions déjà partis quand ils ont appelé.'], explain: 'Partir takes être, so partis agrees with nous.' },
      { type: 'fill', q: 'Ils ___ (manger) avant notre arrivée.', answers: ['avaient mangé'], explain: 'Plus-que-parfait: avaient mangé.' }
    ],
    a02: [
      { type: 'type', prompt: 'By next June, I will have finished my degree.', answers: ['D\'ici juin prochain, j\'aurai terminé mes études.'], explain: 'Futur antérieur: aurai terminé.' },
      { type: 'fill', q: 'Quand tu ___ (lire) ce message, je serai déjà parti.', answers: ['auras lu'], explain: 'Futur antérieur: auras lu.' },
      { type: 'fix', q: 'Correct the sentence: Quand elle sera rentré, nous mangerons.', answers: ['Quand elle sera rentrée, nous mangerons.'], explain: 'Rentrer takes être, so rentrée agrees with elle.' },
      { type: 'reorder', q: 'They will have left before noon.', words: ['Ils', 'seront', 'partis', 'avant', 'midi.'], answers: ['Ils seront partis avant midi.'], explain: 'Futur antérieur with être.' },
      { type: 'fill', q: 'Dès que vous ___ (finir), appelez-moi.', answers: ['aurez fini'], explain: 'Dès que + futur antérieur for something finished first.' }
    ],
    a03: [
      { type: 'type', prompt: 'You should have called me. (tu)', answers: ['Tu aurais dû m\'appeler.'], explain: 'Devoir in the conditionnel passé: aurais dû.' },
      { type: 'fill', q: 'Elles ___ (pouvoir) venir, mais elles étaient malades.', answers: ['auraient pu'], explain: 'Pouvoir in the conditionnel passé: auraient pu.' },
      { type: 'fix', q: 'Correct the sentence: Il aurait mangé si il avait faim.', answers: ['Il aurait mangé s\'il avait eu faim.'], explain: 'S\' before il, and avoir faim in the plus-que-parfait: avait eu faim.' },
      { type: 'reorder', q: 'I would have liked to see you.', words: ['J\'aurais', 'aimé', 'te', 'voir.'], answers: ['J\'aurais aimé te voir.'], explain: 'Conditionnel passé of aimer, then the infinitive.' },
      { type: 'fill', q: 'Nous ___ (partir) plus tôt si nous avions su.', answers: ['serions partis'], explain: 'Conditionnel passé with être: serions partis.' }
    ],
    a04: [
      { type: 'type', prompt: 'Show it to me, please. (tu)', answers: ['Montre-le-moi, s\'il te plaît.'], explain: 'Positive imperative: le, then moi.' },
      { type: 'fill', q: 'Ne ___ lui donne pas !', answers: ['le'], explain: 'Negative imperative: ne le lui donne pas.' },
      { type: 'fix', q: 'Correct the sentence: Je te le lui ai donné.', answers: ['Je le lui ai donné.'], explain: 'Two object pronouns: le lui. Not te and le lui together.' },
      { type: 'reorder', q: 'Don\'t tell it to them! (tu)', words: ['Ne', 'le', 'leur', 'dis', 'pas', '!'], answers: ['Ne le leur dis pas !'], explain: 'Negative imperative: le leur before the verb.' },
      { type: 'fill', q: 'Il vient de ___ le dire.', answers: ['me'], explain: 'Before the infinitive: me le dire.' }
    ],
    a05: [
      { type: 'type', prompt: 'What is important is that you are happy.', answers: ['Ce qui est important, c\'est que tu es heureux.'], explain: 'Ce qui as the subject; c\'est que + indicative here.' },
      { type: 'fill', q: 'Voilà ___ je parle.', answers: ['ce dont'], explain: 'Parler de: ce dont.' },
      { type: 'fix', q: 'Correct the sentence: Ce qui je veux, c\'est une maison.', answers: ['Ce que je veux, c\'est une maison.'], explain: 'Ce que, because je veux is the object.' },
      { type: 'reorder', q: 'All I want is peace.', words: ['Ce', 'que', 'je', 'veux,', 'c\'est', 'la', 'paix.'], answers: ['Ce que je veux, c\'est la paix.'], explain: 'Ce que as the object.' },
      { type: 'fill', q: 'C\'est ___ elle a besoin. (what she needs)', answers: ['ce dont'], explain: 'Avoir besoin de: ce dont.' }
    ],
    a06: [
      { type: 'type', prompt: 'I have not seen him for a long time.', answers: ['Je ne l\'ai pas vu depuis longtemps.'], explain: 'Depuis + time for an action that began earlier.' },
      { type: 'fill', q: 'Il habite ici ___ cinq ans.', answers: ['depuis'], explain: 'Depuis with a period of time.' },
      { type: 'fix', q: 'Correct the sentence: Il conduit très bien très.', answers: ['Il conduit très bien.'], explain: 'Avoid repeating the adverb.' },
      { type: 'reorder', q: 'We will see each other soon.', words: ['Nous', 'nous', 'verrons', 'bientôt.'], answers: ['Nous nous verrons bientôt.'], explain: 'Future of voir: verrons.' },
      { type: 'fill', q: 'Ils sont arrivés ___ (tôt/tard) hier soir.', answers: ['tard'], explain: 'Tard: late. Tôt: early.' }
    ],
    a07: [
      { type: 'type', prompt: 'The soldiers marched into the city.', answers: ['Les soldats entrèrent dans la ville.'], explain: 'Passé simple of entrer: entrèrent.' },
      { type: 'fill', q: 'Elle ___ (vouloir) partir, mais elle resta.', answers: ['voulut'], explain: 'Vouloir in the passé simple: voulut.' },
      { type: 'fix', q: 'Correct the sentence: Ils vîrent le roi.', answers: ['Ils virent le roi.'], explain: 'Voir in the passé simple: virent.' },
      { type: 'reorder', q: 'The prince found the treasure.', words: ['Le', 'prince', 'trouva', 'le', 'trésor.'], answers: ['Le prince trouva le trésor.'], explain: 'Passé simple of trouver: trouva.' },
      { type: 'fill', q: 'Ils ___ (faire) le tour du monde.', answers: ['firent'], explain: 'Faire in the passé simple: firent.' }
    ],
    a08: [
      { type: 'type', prompt: 'He began to cry after hearing the news.', answers: ['Il a commencé à pleurer après avoir entendu la nouvelle.'], explain: 'Après avoir + participle.' },
      { type: 'fill', q: 'Elle a promis ___ venir.', answers: ['de'], explain: 'Promettre de + infinitive.' },
      { type: 'fix', q: 'Correct the sentence: Elle s\'intéresse de la musique.', answers: ['Elle s\'intéresse à la musique.'], explain: 'S\'intéresser à.' },
      { type: 'reorder', q: 'She is looking forward to seeing you.', words: ['Elle', 'a', 'hâte', 'de', 'te', 'voir.'], answers: ['Elle a hâte de te voir.'], explain: 'Avoir hâte de + infinitive.' },
      { type: 'fill', q: 'Je te conseille ___ partir tôt.', answers: ['de'], explain: 'Conseiller de + infinitive.' }
    ],
    a09: [
      { type: 'type', prompt: 'However tired you are, you must finish. (tu)', answers: ['Quelque fatigué que tu sois, tu dois finir.'], explain: 'Quelque + adjective + que + subjunctive.' },
      { type: 'fill', q: 'Quoi qu\'il ___ (faire), il réussit.', answers: ['fasse'], explain: 'Quoi que + subjunctive: fasse.' },
      { type: 'fix', q: 'Correct the sentence: Il a beau est riche, il n\'est pas heureux.', answers: ['Il a beau être riche, il n\'est pas heureux.'], explain: 'Avoir beau + infinitive.' },
      { type: 'reorder', q: 'Whatever happens, I will stay.', words: ['Quoi', 'qu\'il', 'arrive,', 'je', 'resterai.'], answers: ['Quoi qu\'il arrive, je resterai.'], explain: 'Quoi que + subjunctive, then the future.' },
      { type: 'fill', q: 'Où que vous ___ (aller), vous serez bien accueillis.', answers: ['alliez'], explain: 'Où que + subjunctive: alliez.' }
    ]
  };
  var bank = window.TESTBANK || {};
  Object.keys(MORE).forEach(function (id) {
    bank[id] = (bank[id] || []).concat(MORE[id]);
  });
  window.TESTBANK = bank;
})();
