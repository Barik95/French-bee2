// Hard test bank. Five questions per lesson. Every question is typed or built
// from words (no multiple choice), so the answer cannot be guessed.
// Written for this site; not copied from any book.
window.TESTBANK = {
  h01: [
    { type: 'type', prompt: 'We often travel to Lyon on Saturdays.', answers: ['Nous voyageons souvent à Lyon le samedi.'], explain: 'Voyager becomes voyageons with nous.' },
    { type: 'fill', q: 'Tu ___ (manger) trop vite.', answers: ['manges'], explain: 'Tu manges: the -e ending.' },
    { type: 'fix', q: 'Correct the sentence: Ils aimes le cinéma.', answers: ['Ils aiment le cinéma.'], explain: 'Ils takes -ent, so aiment.' },
    { type: 'reorder', q: 'Do you speak French at home?', words: ['Parlez-vous', 'français', 'à', 'la', 'maison', '?'], answers: ['Parlez-vous français à la maison ?'], explain: 'Vous form with inversion.' },
    { type: 'fill', q: 'Nous ___ (manger) à midi.', answers: ['mangeons'], explain: 'Manger keeps the e before -ons: mangeons.' }
  ],
  h02: [
    { type: 'type', prompt: 'I finish my work at six o\'clock.', answers: ['Je finis mon travail à six heures.', 'Je finis mon travail à 18 heures.'], explain: 'Finir: je finis.' },
    { type: 'fill', q: 'Vous ___ (attendre) le bus ?', answers: ['attendez'], explain: 'Attendre takes -ez with vous.' },
    { type: 'fix', q: 'Correct the sentence: Tu réponds pas toujours.', answers: ['Tu ne réponds pas toujours.'], explain: 'Negation needs ne ... pas.' },
    { type: 'reorder', q: 'We never lose our keys.', words: ['Nous', 'ne', 'perdons', 'jamais', 'nos', 'clés.'], answers: ['Nous ne perdons jamais nos clés.'], explain: 'Ne goes before the verb, jamais after it.' },
    { type: 'fill', q: 'Ils ___ (choisir) un restaurant.', answers: ['choisissent'], explain: 'Choisir: ils choisissent.' }
  ],
  h03: [
    { type: 'type', prompt: 'She is ill today.', answers: ['Elle est malade aujourd\'hui.'], explain: 'Être with an adjective.' },
    { type: 'fill', q: 'Nous ___ (avoir) trois enfants.', answers: ['avons'], explain: 'Avoir: nous avons.' },
    { type: 'fix', q: 'Correct the sentence: Je suis faim.', answers: ['J\'ai faim.'], explain: 'Feel hungry or cold uses avoir, not être.' },
    { type: 'reorder', q: 'Are you cold?', words: ['Tu', 'as', 'froid', '?'], answers: ['Tu as froid ?'], explain: 'Avoir froid, avoir faim, avoir soif.' },
    { type: 'fill', q: 'Mes parents ___ (être) à Paris.', answers: ['sont'], explain: 'Être: ils and elles forms: sont.' }
  ],
  h04: [
    { type: 'type', prompt: 'We are going to the cinema tonight.', answers: ['Nous allons au cinéma ce soir.'], explain: 'Aller à + le = au.' },
    { type: 'fill', q: 'Qu\'est-ce que tu ___ (faire) ce week-end ?', answers: ['fais'], explain: 'Faire: tu fais.' },
    { type: 'fix', q: 'Correct the sentence: Ils vient demain.', answers: ['Ils viennent demain.'], explain: 'Venir with ils: viennent.' },
    { type: 'reorder', q: 'I have just arrived in Paris.', words: ['Je', 'viens', 'd\'arriver', 'à', 'Paris.'], answers: ['Je viens d\'arriver à Paris.'], explain: 'Venir de + infinitive: just happened.' },
    { type: 'fill', q: 'Vous ___ (aller) bien ?', answers: ['allez'], explain: 'Aller: vous allez.' }
  ],
  h05: [
    { type: 'type', prompt: 'I know how to swim.', answers: ['Je sais nager.'], explain: 'Savoir + infinitive: a skill.' },
    { type: 'fill', q: 'Nous ___ (vouloir) partir tôt.', answers: ['voulons'], explain: 'Vouloir: nous voulons.' },
    { type: 'fix', q: 'Correct the sentence: Je peux savoir le faire.', answers: ['Je sais le faire.'], explain: 'Skill: savoir. Ability or permission: pouvoir.' },
    { type: 'reorder', q: 'You must be quiet.', words: ['Tu', 'dois', 'être', 'silencieux.'], answers: ['Tu dois être silencieux.'], explain: 'Devoir + infinitive: obligation.' },
    { type: 'type', prompt: 'There is a problem.', answers: ['Il y a un problème.'], explain: 'Il y a: there is or there are.' }
  ],
  h06: [
    { type: 'type', prompt: 'I have seen the film.', answers: ['J\'ai vu le film.'], explain: 'Voir: vu.' },
    { type: 'fill', q: 'Elle a ___ (prendre) le train.', answers: ['pris'], explain: 'Prendre: pris.' },
    { type: 'fix', q: 'Correct the sentence: Ils ont vus le match.', answers: ['Ils ont vu le match.'], explain: 'No agreement with avoir when the object is after the verb.' },
    { type: 'reorder', q: 'We have never been to Japan.', words: ['Nous', 'ne', 'sommes', 'jamais', 'allés', 'au', 'Japon.'], answers: ['Nous ne sommes jamais allés au Japon.'], explain: 'Aller takes être, so the participle agrees with nous.' },
    { type: 'fill', q: 'Tu as ___ (lire) ce livre ?', answers: ['lu'], explain: 'Lire: lu.' }
  ],
  h07: [
    { type: 'type', prompt: 'Where do you live?', answers: ['Où habites-tu ?', 'Où est-ce que tu habites ?'], explain: 'Inversion or est-ce que.' },
    { type: 'fill', q: 'Pourquoi ___-vous (partir) si tôt ?', answers: ['partez'], explain: 'Inversion with vous: partez-vous.' },
    { type: 'fix', q: 'Correct the sentence: Est-ce que tu viens-tu ce soir ?', answers: ['Est-ce que tu viens ce soir ?'], explain: 'Use est-ce que or inversion, not both.' },
    { type: 'reorder', q: 'What time does the train leave?', words: ['À', 'quelle', 'heure', 'part', 'le', 'train', '?'], answers: ['À quelle heure part le train ?'], explain: 'Quelle heure + inversion.' },
    { type: 'type', prompt: 'Who is coming with us?', answers: ['Qui vient avec nous ?', 'Qui est-ce qui vient avec nous ?'], explain: 'Qui as the subject.' }
  ],
  h08: [
    { type: 'type', prompt: 'I have two brothers and a sister.', answers: ['J\'ai deux frères et une sœur.'], explain: 'Numbers go before the noun, and une agrees with sœur.' },
    { type: 'fill', q: 'Je ne bois pas ___ café.', answers: ['de'], explain: 'After a negation, du, de la and des become de.' },
    { type: 'fix', q: 'Correct the sentence: Il y a des une pommes.', answers: ['Il y a des pommes.'], explain: 'Des is plural: no une.' },
    { type: 'reorder', q: 'These books are very interesting.', words: ['Ces', 'livres', 'sont', 'très', 'intéressants.'], answers: ['Ces livres sont très intéressants.'], explain: 'Ces is the plural of ce, cet and cette.' },
    { type: 'fill', q: 'Elle mange ___ pain tous les matins.', answers: ['du'], explain: 'Partitive: du before a masculine noun.' }
  ],
  h09: [
    { type: 'type', prompt: 'My grandmother\'s house is beautiful.', answers: ['La maison de ma grand-mère est belle.'], explain: 'Feminine maison: belle.' },
    { type: 'fill', q: 'C\'est une ___ (grand) ville.', answers: ['grande'], explain: 'Feminine adjective: grande.' },
    { type: 'fix', q: 'Correct the sentence: Ce sont des beau gâteaux.', answers: ['Ce sont de beaux gâteaux.'], explain: 'Plural des becomes de before an adjective.' },
    { type: 'reorder', q: 'We have a small new car.', words: ['Nous', 'avons', 'une', 'petite', 'nouvelle', 'voiture.'], answers: ['Nous avons une petite nouvelle voiture.'], explain: 'BAGS: petit goes before, nouvelle goes before the noun.' },
    { type: 'fill', q: 'Je n\'aime pas ___ hôtel.', answers: ['cet'], explain: 'Cet before a vowel or a silent h.' }
  ],
  h10: [
    { type: 'type', prompt: 'It is half past three.', answers: ['Il est trois heures et demie.'], explain: 'Et demie for half past.' },
    { type: 'fill', q: 'Il est ___ heures moins le quart. (8:45)', answers: ['neuf'], explain: 'Quarter to nine: neuf heures moins le quart.' },
    { type: 'fix', q: 'Correct the sentence: Elle a soixante-dix-deux ans.', answers: ['Elle a soixante-douze ans.'], explain: '72 is soixante-douze.' },
    { type: 'reorder', q: 'The meeting is on the fifteenth of March.', words: ['La', 'réunion', 'est', 'le', 'quinze', 'mars.'], answers: ['La réunion est le quinze mars.'], explain: 'Dates use cardinal numbers except for the first.' },
    { type: 'type', prompt: 'Our flight is at 11:30 p.m.', answers: ['Notre vol est à vingt-trois heures trente.', 'Notre vol est à 23 h 30.', 'Notre vol est à 23 heures 30.'], explain: 'The 24-hour clock is common in French.' }
  ],
  h11: [
    { type: 'type', prompt: 'Give me the book. (tu)', answers: ['Donne-moi le livre.'], explain: 'Positive imperative: pronoun after the verb with a hyphen.' },
    { type: 'fill', q: 'Ne ___ pas si fort !', answers: ['parle'], explain: 'Tu imperative: parle, no -s.' },
    { type: 'fix', q: 'Correct the sentence: Dis-moi-le.', answers: ['Dis-le-moi.'], explain: 'Order: le before moi.' },
    { type: 'reorder', q: 'Let us go!', words: ['Allons-y', '!'], answers: ['Allons-y !'], explain: 'Allons-y: nous imperative plus y.' },
    { type: 'fill', q: 'Mets-___ dans le vase. (the flowers)', answers: ['les'], explain: 'Positive imperative: mets-les.' }
  ],
  g01: [
    { type: 'type', prompt: 'We went to the market this morning.', answers: ['Nous sommes allés au marché ce matin.'], explain: 'Aller uses être, so allés agrees with nous.' },
    { type: 'fill', q: 'Elle ___ (rentrer) très tard hier soir.', answers: ['est rentrée'], explain: 'Rentrer is a être verb: est rentrée agrees with elle.' },
    { type: 'fix', q: 'Correct the sentence: Je suis mangé une pomme.', answers: ['J\'ai mangé une pomme.'], explain: 'Manger takes avoir.' },
    { type: 'reorder', q: 'Did you see my brother yesterday?', words: ['As-tu', 'vu', 'mon', 'frère', 'hier', '?'], answers: ['As-tu vu mon frère hier ?'], explain: 'Voir takes avoir: vu.' },
    { type: 'type', prompt: 'They got up early.', answers: ['Ils se sont levés tôt.'], explain: 'Pronominal verbs take être and agree with the subject.' }
  ],
  g02: [
    { type: 'type', prompt: 'When I was a child, I played every day.', answers: ['Quand j\'étais enfant, je jouais tous les jours.'], explain: 'Background description: imparfait.' },
    { type: 'fill', q: 'Il ___ (pleuvoir) quand nous sommes arrivés.', answers: ['pleuvait'], explain: 'Background when the main action happened: imparfait.' },
    { type: 'fix', q: 'Correct the sentence: Quand il est arrivé, nous mangeons.', answers: ['Quand il est arrivé, nous mangions.'], explain: 'The background action is imparfait.' },
    { type: 'reorder', q: 'We were living in Lyon at that time.', words: ['Nous', 'habitions', 'à', 'Lyon', 'à', 'cette', 'époque.'], answers: ['Nous habitions à Lyon à cette époque.'], explain: 'Habiter in a habit or state: imparfait.' },
    { type: 'fill', q: 'Pendant que je lisais, tu ___ (dormir).', answers: ['dormais'], explain: 'Two actions at once: both imparfait.' }
  ],
  g03: [
    { type: 'type', prompt: 'I gave the letter to her yesterday.', answers: ['Je la lui ai donnée hier.'], explain: 'La (the letter) comes before lui, and donnée agrees with la.' },
    { type: 'fill', q: 'Je ___ parle souvent. (to him)', answers: ['lui'], explain: 'Parler à quelqu\'un: lui.' },
    { type: 'fix', q: 'Correct the sentence: Il me regarde, je lui regarde.', answers: ['Il me regarde, je le regarde.'], explain: 'Regarder takes a direct object: le.' },
    { type: 'reorder', q: 'Give it to me, please.', words: ['Donne-le-moi,', 's\'il', 'te', 'plaît.'], answers: ['Donne-le-moi, s\'il te plaît.'], explain: 'Positive imperative order: le, then moi.' },
    { type: 'fill', q: 'Nous ___ attendions depuis une heure. (you, plural)', answers: ['vous'], explain: 'Attendre is a direct object verb: vous.' }
  ],
  g04: [
    { type: 'type', prompt: 'There are three of them in the box.', answers: ['Il y en a trois dans la boîte.'], explain: 'Il y a + en for a quantity.' },
    { type: 'fill', q: 'Tu veux du café ? Oui, j\'___ prends.', answers: ['en'], explain: 'En replaces du café.' },
    { type: 'fix', q: 'Correct the sentence: Tu vas à la poste ? J\'en vais après.', answers: ['Tu vas à la poste ? J\'y vais après.'], explain: 'Y replaces a place: à la poste.' },
    { type: 'reorder', q: 'I think about it often.', words: ['J\'y', 'pense', 'souvent.'], answers: ['J\'y pense souvent.'], explain: 'Penser à: y.' },
    { type: 'fill', q: 'Combien de frères as-tu ? J\'___ ai deux.', answers: ['en'], explain: 'En replaces de + noun.' }
  ],
  g05: [
    { type: 'type', prompt: 'I have never been to Italy.', answers: ['Je ne suis jamais allé en Italie.', 'Je ne suis jamais allée en Italie.'], explain: 'Ne ... jamais around the verb.' },
    { type: 'fill', q: 'Il ne travaille ___ le samedi.', answers: ['jamais'], explain: 'Ne ... jamais.' },
    { type: 'fix', q: 'Correct the sentence: Je ne veux rien pas.', answers: ['Je ne veux rien.'], explain: 'Rien replaces pas, it does not add to it.' },
    { type: 'reorder', q: 'Nobody came to the party.', words: ['Personne', 'n\'est', 'venu', 'à', 'la', 'fête.'], answers: ['Personne n\'est venu à la fête.'], explain: 'Personne is the subject: ne goes before the verb.' },
    { type: 'fill', q: 'Il ne veut ni thé ___ café.', answers: ['ni'], explain: 'Ni ... ni for two negative choices.' }
  ],
  g06: [
    { type: 'type', prompt: 'This book is more interesting than that one.', answers: ['Ce livre est plus intéressant que celui-là.'], explain: 'Plus ... que, with celui-là.' },
    { type: 'fill', q: 'C\'est la ___ (bon) solution.', answers: ['meilleure'], explain: 'Best: la meilleure.' },
    { type: 'fix', q: 'Correct the sentence: Elle est la plus bon étudiante.', answers: ['Elle est la meilleure étudiante.'], explain: 'Good has an irregular superlative: meilleur.' },
    { type: 'reorder', q: 'She speaks French as well as her brother.', words: ['Elle', 'parle', 'français', 'aussi', 'bien', 'que', 'son', 'frère.'], answers: ['Elle parle français aussi bien que son frère.'], explain: 'Aussi bien que for equality.' },
    { type: 'fill', q: 'Il court ___ que moi.', answers: ['plus vite'], explain: 'Vite has the comparative plus vite.' }
  ],
  g07: [
    { type: 'type', prompt: 'Tomorrow, I will go to the doctor.', answers: ['Demain, j\'irai chez le médecin.'], explain: 'Aller in the futur simple: irai.' },
    { type: 'fill', q: 'Nous ___ (finir) bientôt.', answers: ['finirons'], explain: 'Futur: finir + -ons.' },
    { type: 'fix', q: 'Correct the sentence: Quand tu arriveras, je mange.', answers: ['Quand tu arriveras, je mangerai.'], explain: 'Quand + future: the main clause also takes the future.' },
    { type: 'reorder', q: 'When will you call me?', words: ['Quand', 'est-ce', 'que', 'tu', 'me', 'téléphoneras', '?'], answers: ['Quand est-ce que tu me téléphoneras ?'], explain: 'Téléphoner à: me in the future.' },
    { type: 'fill', q: 'Si elles ne partent pas maintenant, elles ___ (être) en retard.', answers: ['seront'], explain: 'Si + present, then future: seront.' }
  ],
  g08: [
    { type: 'type', prompt: 'Could you call me tomorrow? (vous)', answers: ['Pourriez-vous me téléphoner demain ?'], explain: 'Polite request: conditional of pouvoir.' },
    { type: 'fill', q: 'Si j\'___ (être) riche, je ferais le tour du monde.', answers: ['étais'], explain: 'Si + imparfait, then conditional.' },
    { type: 'fix', q: 'Correct the sentence: Si nous serions riches, nous voyagerions.', answers: ['Si nous étions riches, nous voyagerions.'], explain: 'After si: imparfait, never the conditional.' },
    { type: 'reorder', q: 'I would go there if I could.', words: ['J\'y', 'irais', 'si', 'je', 'pouvais.'], answers: ['J\'y irais si je pouvais.'], explain: 'Conditional plus si + imparfait.' },
    { type: 'fill', q: 'Il ___ (falloir) partir maintenant.', answers: ['faudrait'], explain: 'Conditional of falloir: faudrait.' }
  ],
  g09: [
    { type: 'type', prompt: 'I want you to be here at eight.', answers: ['Je veux que tu sois là à huit heures.'], explain: 'Vouloir que + subjunctive: sois.' },
    { type: 'fill', q: 'Bien qu\'il ___ (avoir) beaucoup de travail, il vient.', answers: ['ait'], explain: 'Avoir in the subjunctive: qu\'il ait.' },
    { type: 'fix', q: 'Correct the sentence: Je veux que tu vas avec nous.', answers: ['Je veux que tu ailles avec nous.'], explain: 'Aller in the subjunctive: aille, ailles.' },
    { type: 'reorder', q: 'So that she understands, I explain again.', words: ['Pour', 'qu\'elle', 'comprenne,', 'je', 'réexplique.'], answers: ['Pour qu\'elle comprenne, je réexplique.'], explain: 'Pour que + subjunctive.' },
    { type: 'fill', q: 'Il est important que nous ___ (savoir) la vérité.', answers: ['sachions'], explain: 'Savoir in the subjunctive: sachions.' }
  ],
  g10: [
    { type: 'type', prompt: 'The house where we met is for sale.', answers: ['La maison où nous nous sommes rencontrés est à vendre.'], explain: 'Où for a place.' },
    { type: 'fill', q: 'C\'est le garçon ___ je t\'ai parlé.', answers: ['dont'], explain: 'Parler de: dont.' },
    { type: 'fix', q: 'Correct the sentence: La personne que parle est mon oncle.', answers: ['La personne qui parle est mon oncle.'], explain: 'Qui is the subject of parle.' },
    { type: 'reorder', q: 'The book I bought yesterday is on the table.', words: ['Le', 'livre', 'que', 'j\'ai', 'acheté', 'hier', 'est', 'sur', 'la', 'table.'], answers: ['Le livre que j\'ai acheté hier est sur la table.'], explain: 'Que is the object of acheté.' },
    { type: 'fill', q: 'C\'est la raison pour ___ je suis venu.', answers: ['laquelle'], explain: 'Raison is feminine: pour laquelle.' }
  ],
  g11: [
    { type: 'type', prompt: 'We get up at seven every day.', answers: ['Nous nous levons à sept heures tous les jours.'], explain: 'Se lever: nous nous levons.' },
    { type: 'fill', q: 'Elle ___ (se souvenir) de son nom.', answers: ['se souvient'], explain: 'Se souvenir: elle se souvient.' },
    { type: 'fix', q: 'Correct the sentence: Elle s\'est lavé.', answers: ['Elle s\'est lavée.'], explain: 'Agreement with a direct object before the verb: lavée.' },
    { type: 'reorder', q: 'They did not get bored.', words: ['Ils', 'ne', 'se', 'sont', 'pas', 'ennuyés.'], answers: ['Ils ne se sont pas ennuyés.'], explain: 'Negation goes around the auxiliary.' },
    { type: 'fill', q: 'Nous nous ___ des enfants.', answers: ['occupons'], explain: 'S\'occuper de: nous nous occupons.' }
  ],
  g12: [
    { type: 'type', prompt: 'The letter was written by my sister.', answers: ['La lettre a été écrite par ma sœur.'], explain: 'Être + past participle, agreement with the subject.' },
    { type: 'fill', q: 'Le repas ___ (préparer) par Marc.', answers: ['a été préparé'], explain: 'Passive in the passé composé.' },
    { type: 'fix', q: 'Correct the sentence: Hier, le gâteau est mangé par les enfants.', answers: ['Hier, le gâteau a été mangé par les enfants.'], explain: 'Past passive: a été.' },
    { type: 'reorder', q: 'The windows are cleaned every week.', words: ['Les', 'fenêtres', 'sont', 'nettoyées', 'chaque', 'semaine.'], answers: ['Les fenêtres sont nettoyées chaque semaine.'], explain: 'Present passive: sont nettoyées.' },
    { type: 'fill', q: 'Ces documents ___ (signer) par le directeur.', answers: ['ont été signés'], explain: 'Plural passive in the passé composé.' }
  ],
  g13: [
    { type: 'type', prompt: 'While walking, I listened to music.', answers: ['En marchant, j\'écoutais de la musique.'], explain: 'En + gerund: a simultaneous action.' },
    { type: 'fill', q: 'Il a eu un accident en ___ (conduire).', answers: ['conduisant'], explain: 'Conduire: conduisant.' },
    { type: 'fix', q: 'Correct the sentence: En tant lisant, j\'ai compris.', answers: ['En lisant, j\'ai compris.'], explain: 'Gerund: en lisant.' },
    { type: 'reorder', q: 'She learned by listening.', words: ['Elle', 'a', 'appris', 'en', 'écoutant.'], answers: ['Elle a appris en écoutant.'], explain: 'En + gerund for the means.' },
    { type: 'fill', q: 'Étant ___ (fatigué), je reste à la maison.', answers: ['fatigué'], explain: 'Étant + adjective: a participle used as a cause.' }
  ],
  g14: [
    { type: 'type', prompt: 'I am glad that you came.', answers: ['Je suis content que tu sois venu.'], explain: 'Emotion + que: subjunctive past, sois venu.' },
    { type: 'fill', q: 'Je doute qu\'il ___ (finir) avant lundi.', answers: ['finisse'], explain: 'Doubt + subjunctive: finisse.' },
    { type: 'fix', q: 'Correct the sentence: Je suis surpris qu\'il est parti.', answers: ['Je suis surpris qu\'il soit parti.'], explain: 'Emotion + que: subjunctive soit parti.' },
    { type: 'reorder', q: 'I doubt that they have understood.', words: ['Je', 'doute', 'qu\'ils', 'aient', 'compris.'], answers: ['Je doute qu\'ils aient compris.'], explain: 'Subjunctive past: aient compris.' },
    { type: 'fill', q: 'Il faut que vous ___ (avoir) fini demain.', answers: ['ayez'], explain: 'Avoir in the subjunctive: ayez.' }
  ],
  g15: [
    { type: 'type', prompt: 'If I had known, I would have come.', answers: ['Si j\'avais su, je serais venu.'], explain: 'Unreal past: si + plus-que-parfait, conditionnel passé.' },
    { type: 'fill', q: 'Si nous étions partis plus tôt, nous ___ (arriver) à l\'heure.', answers: ['serions arrivés'], explain: 'Conditional past in the main clause.' },
    { type: 'fix', q: 'Correct the sentence: Si j\'aurais su, je serais venu.', answers: ['Si j\'avais su, je serais venu.'], explain: 'Si is followed by the pluperfect, never the conditional.' },
    { type: 'reorder', q: 'If it rains tomorrow, we will stay home.', words: ['S\'il', 'pleut', 'demain,', 'nous', 'resterons', 'à', 'la', 'maison.'], answers: ['S\'il pleut demain, nous resterons à la maison.'], explain: 'Real future: si + present, future.' },
    { type: 'fill', q: 'Si tu ___ (venir), on ira ensemble.', answers: ['viens'], explain: 'Real condition: si + present.' }
  ],
  g16: [
    { type: 'type', prompt: 'She said that she was tired.', answers: ['Elle a dit qu\'elle était fatiguée.'], explain: 'Reported past: imparfait after a past reporting verb.' },
    { type: 'fill', q: 'Il m\'a demandé ___ j\'habitais.', answers: ['où'], explain: 'Question word kept: où.' },
    { type: 'fix', q: 'Correct the sentence: Il a dit qu\'il viendra demain.', answers: ['Il a dit qu\'il viendrait le lendemain.'], explain: 'Tenses and time words change in reported speech.' },
    { type: 'reorder', q: 'He asked me what I wanted.', words: ['Il', 'm\'a', 'demandé', 'ce', 'que', 'je', 'voulais.'], answers: ['Il m\'a demandé ce que je voulais.'], explain: 'Ce que for what in reported questions.' },
    { type: 'fill', q: 'Elle a demandé ___ je comprenais.', answers: ['si'], explain: 'Yes or no question reported with si.' }
  ],
  g17: [
    { type: 'type', prompt: 'Although he is tired, he works.', answers: ['Bien qu\'il soit fatigué, il travaille.'], explain: 'Bien que + subjunctive.' },
    { type: 'fill', q: 'Je te le dis ___ tu saches la vérité.', answers: ['pour que'], explain: 'Purpose + subjunctive: pour que.' },
    { type: 'fix', q: 'Correct the sentence: Malgré il pleut, nous sortons.', answers: ['Malgré la pluie, nous sortons.'], explain: 'Malgré takes a noun, not a clause.' },
    { type: 'reorder', q: 'However, I disagree.', words: ['Cependant,', 'je', 'ne', 'suis', 'pas', 'd\'accord.'], answers: ['Cependant, je ne suis pas d\'accord.'], explain: 'Cependant: a contrasting connector.' },
    { type: 'fill', q: 'Il a réussi ___ son travail.', answers: ['grâce à'], explain: 'Grâce à for a positive cause.' }
  ],
  g18: [
    { type: 'type', prompt: 'I am going to Japan next year.', answers: ['Je vais au Japon l\'année prochaine.'], explain: 'Le Japon is masculine: au.' },
    { type: 'fill', q: 'Elle habite ___ Canada.', answers: ['au'], explain: 'Le Canada: au.' },
    { type: 'fix', q: 'Correct the sentence: Nous allons à la France.', answers: ['Nous allons en France.'], explain: 'Feminine countries take en.' },
    { type: 'reorder', q: 'He has been living in Germany for ten years.', words: ['Il', 'habite', 'en', 'Allemagne', 'depuis', 'dix', 'ans.'], answers: ['Il habite en Allemagne depuis dix ans.'], explain: 'Depuis + present for an action still going on.' },
    { type: 'fill', q: 'Je pense ___ toi.', answers: ['à'], explain: 'Penser à.' }
  ],
  a01: [
    { type: 'type', prompt: 'I had already eaten when you arrived. (tu)', answers: ['J\'avais déjà mangé quand tu es arrivé.'], explain: 'Plus-que-parfait: avais mangé.' },
    { type: 'fill', q: 'Elle ___ (partir) avant nous.', answers: ['était partie'], explain: 'Être verb in the plus-que-parfait.' },
    { type: 'fix', q: 'Correct the sentence: Nous avions arrivé avant eux.', answers: ['Nous étions arrivés avant eux.'], explain: 'Arriver takes être.' },
    { type: 'reorder', q: 'They had never seen the sea before.', words: ['Ils', 'n\'avaient', 'jamais', 'vu', 'la', 'mer', 'auparavant.'], answers: ['Ils n\'avaient jamais vu la mer auparavant.'], explain: 'Jamais goes after the auxiliary.' },
    { type: 'fill', q: 'Quand je suis rentré, il ___ (déjà/partir).', answers: ['était déjà parti'], explain: 'Déjà goes after être, then the participle.' }
  ],
  a02: [
    { type: 'type', prompt: 'When you get home, I will have finished. (tu)', answers: ['Quand tu rentreras, j\'aurai fini.'], explain: 'Futur antérieur: aurai fini.' },
    { type: 'fill', q: 'Dès qu\'il ___ (arriver), nous partirons.', answers: ['sera arrivé'], explain: 'Dès que + futur antérieur for something finished first.' },
    { type: 'fix', q: 'Correct the sentence: Quand il aura arrivé, je serai content.', answers: ['Quand il sera arrivé, je serai content.'], explain: 'Arriver takes être: sera arrivé.' },
    { type: 'reorder', q: 'We will have finished by Friday.', words: ['Nous', 'aurons', 'fini', 'd\'ici', 'vendredi.'], answers: ['Nous aurons fini d\'ici vendredi.'], explain: 'D\'ici + a date for a deadline.' },
    { type: 'fill', q: 'Je ___ (finir) mon travail avant ce soir.', answers: ['aurai fini'], explain: 'Avoir in the future plus the participle.' }
  ],
  a03: [
    { type: 'type', prompt: 'I would have come if I had known.', answers: ['Je serais venu si j\'avais su.'], explain: 'Conditionnel passé: serais venu.' },
    { type: 'fill', q: 'Ils ___ (pouvoir) nous aider, mais ils ne l\'ont pas fait.', answers: ['auraient pu'], explain: 'Pouvoir in the conditionnel passé.' },
    { type: 'fix', q: 'Correct the sentence: Elle serait venue si elle aurait pu.', answers: ['Elle serait venue si elle avait pu.'], explain: 'Si + plus-que-parfait, never the conditional.' },
    { type: 'reorder', q: 'You should have told me.', words: ['Tu', 'aurais', 'dû', 'me', 'le', 'dire.'], answers: ['Tu aurais dû me le dire.'], explain: 'Devoir in the past conditional: aurais dû.' },
    { type: 'fill', q: 'Nous ___ (être) contents s\'il était venu.', answers: ['aurions été'], explain: 'Être in the past conditional.' }
  ],
  a04: [
    { type: 'type', prompt: 'I gave it to him yesterday.', answers: ['Je le lui ai donné hier.'], explain: 'Le before lui.' },
    { type: 'fill', q: 'Il veut me le ___ (donner).', answers: ['donner'], explain: 'Vouloir + infinitive: the pronouns go before the infinitive. Write the infinitive: donner.' },
    { type: 'fix', q: 'Correct the sentence: Je lui le donne.', answers: ['Je le lui donne.'], explain: 'Le comes before lui.' },
    { type: 'reorder', q: 'Send it to me, please.', words: ['Envoie-le-moi,', 's\'il', 'te', 'plaît.'], answers: ['Envoie-le-moi, s\'il te plaît.'], explain: 'Positive imperative: le, then moi.' },
    { type: 'fill', q: 'Je ne ___ ai pas vu hier.', answers: ['l\''], explain: 'Negation keeps the pronoun before the verb: je ne l\'ai pas vu.' }
  ],
  a05: [
    { type: 'type', prompt: 'What I like is the sea.', answers: ['Ce que j\'aime, c\'est la mer.'], explain: 'Ce que for the object.' },
    { type: 'fill', q: 'C\'est exactement ___ je pensais.', answers: ['ce que'], explain: 'Ce que: the object of pensais.' },
    { type: 'fix', q: 'Correct the sentence: Ce quoi tu parles est important.', answers: ['Ce dont tu parles est important.'], explain: 'Parler de → ce dont.' },
    { type: 'reorder', q: 'What surprised me was the silence.', words: ['Ce', 'qui', 'm\'a', 'surpris,', 'c\'était', 'le', 'silence.'], answers: ['Ce qui m\'a surpris, c\'était le silence.'], explain: 'Ce qui is the subject.' },
    { type: 'fill', q: 'Voilà ___ je rêvais.', answers: ['ce à quoi'], explain: 'Rêver à → ce à quoi.' }
  ],
  a06: [
    { type: 'type', prompt: 'I have already seen this film.', answers: ['J\'ai déjà vu ce film.'], explain: 'Déjà goes between the auxiliary and the participle.' },
    { type: 'fill', q: 'Je suis arrivé ___ deux heures.', answers: ['il y a'], explain: 'Il y a + a time: two hours ago.' },
    { type: 'fix', q: 'Correct the sentence: Elle parle très rapide.', answers: ['Elle parle très vite.'], explain: 'Vite is the adverb; rapide is an adjective.' },
    { type: 'reorder', q: 'We have been waiting for two hours.', words: ['Nous', 'attendons', 'depuis', 'deux', 'heures.'], answers: ['Nous attendons depuis deux heures.'], explain: 'Depuis + present for an action still going on.' },
    { type: 'type', prompt: 'She still lives in Paris.', answers: ['Elle habite toujours à Paris.'], explain: 'Toujours: still.' }
  ],
  a07: [
    { type: 'type', prompt: 'He arrived and sat down.', answers: ['Il arriva et s\'assit.'], explain: 'Passé simple of arriver and s\'asseoir.' },
    { type: 'fill', q: 'Ils ___ (partir) le lendemain.', answers: ['partirent'], explain: 'Partir in the passé simple: partirent.' },
    { type: 'fix', q: 'Correct the sentence: Le roi meurut.', answers: ['Le roi mourut.'], explain: 'Mourir in the passé simple: mourut.' },
    { type: 'reorder', q: 'The king died in 1500.', words: ['Le', 'roi', 'mourut', 'en', '1500.'], answers: ['Le roi mourut en 1500.'], explain: 'A narrative sentence in the passé simple.' },
    { type: 'fill', q: 'Il ___ (écrire) ce livre en 1900.', answers: ['écrivit'], explain: 'Écrire in the passé simple: écrivit.' }
  ],
  a08: [
    { type: 'type', prompt: 'I am looking forward to seeing you.', answers: ['J\'ai hâte de te voir.'], explain: 'Avoir hâte de + infinitive.' },
    { type: 'fill', q: 'Il a décidé ___ partir.', answers: ['de'], explain: 'Décider de.' },
    { type: 'fix', q: 'Correct the sentence: Je pense à partir demain.', answers: ['Je pense partir demain.'], explain: 'Penser + infinitive, with no preposition.' },
    { type: 'reorder', q: 'She is starting to understand.', words: ['Elle', 'commence', 'à', 'comprendre.'], answers: ['Elle commence à comprendre.'], explain: 'Commencer à.' },
    { type: 'fill', q: 'Nous avons essayé ___ le convaincre.', answers: ['de'], explain: 'Essayer de.' }
  ],
  a09: [
    { type: 'type', prompt: 'Whatever you do, do it well. (tu)', answers: ['Quoi que tu fasses, fais-le bien.'], explain: 'Quoi que + subjunctive.' },
    { type: 'fill', q: 'Il a ___ essayer, il n\'a pas réussi.', answers: ['eu beau'], explain: 'Avoir beau + infinitive: it did not help.' },
    { type: 'fix', q: 'Correct the sentence: Quoi qu\'il dit, je ne le crois pas.', answers: ['Quoi qu\'il dise, je ne le crois pas.'], explain: 'Quoi que takes the subjunctive.' },
    { type: 'reorder', q: 'However hard she tries, she fails.', words: ['Elle', 'a', 'beau', 'essayer,', 'elle', 'échoue.'], answers: ['Elle a beau essayer, elle échoue.'], explain: 'Avoir beau: however much.' },
    { type: 'fill', q: 'Où que tu ___ (aller), je te suivrai.', answers: ['ailles'], explain: 'Où que + subjunctive.' }
  ]
};
