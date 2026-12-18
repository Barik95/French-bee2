// Diagrams and visual summaries, added to lessons by id after the lesson files load.
// Each entry is one extra section shown at the top of the lesson.
(function () {
  function table(head, rows) {
    var t = '<table class="diag"><thead><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r) { t += '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; });
    return t + '</tbody></table>';
  }
  function flow(steps) {
    return '<div class="flow">' + steps.map(function (s, i) {
      return (i ? '<span class="arrow">→</span>' : '') + '<div class="step">' + s + '</div>';
    }).join('') + '</div>';
  }
  function timeline(labels, marks, caption) {
    // marks: [{x:0-100, label}]
    var s = '<svg class="timeline" viewBox="0 0 400 90" role="img" aria-label="' + caption + '">';
    s += '<line x1="20" y1="45" x2="380" y2="45" stroke="currentColor" stroke-width="2"/>';
    marks.forEach(function (m) {
      var x = 20 + m.x * 3.6;
      s += '<circle cx="' + x + '" cy="45" r="6" fill="currentColor"/>';
      s += '<text x="' + x + '" y="' + (m.up ? 22 : 74) + '" text-anchor="middle" font-size="12">' + m.label + '</text>';
    });
    return s + '</svg><p class="muted">' + caption + '</p>';
  }

  var D = {
    h01: [{ h: 'Diagram: the pattern', html:
      table(['Person', 'Ending', 'parler', 'finir (for comparison)'], [
        ['je', '-e', 'je parle', 'je finis'],
        ['tu', '-es', 'tu parles', 'tu finis'],
        ['il / elle / on', '-e', 'il parle', 'il finit'],
        ['nous', '-ons', 'nous parlons', 'nous finissons'],
        ['vous', '-ez', 'vous parlez', 'vous finissez'],
        ['ils / elles', '-ent', 'ils parlent', 'ils finissent']
      ]) + '<p>Remove -er, add the ending. The endings for je, tu, il and ils are silent in speech, so only the stem is heard.</p>' }],

    h03: [{ h: 'Diagram: être and avoir side by side', html:
      table(['Person', 'être', 'avoir'], [
        ['je', 'suis', 'ai'], ['tu', 'es', 'as'], ['il / elle', 'est', 'a'],
        ['nous', 'sommes', 'avons'], ['vous', 'êtes', 'avez'], ['ils / elles', 'sont', 'ont']
      ]) + '<p class="tip">Use avoir (not être) for hunger, thirst, cold and age: <i>J\'ai faim, j\'ai froid, j\'ai 25 ans.</i></p>' }],

    h07: [{ h: 'Diagram: how to build a question', html:
      flow(['Statement: <b>Tu viens</b>', 'Add intonation: <b>Tu viens ?</b>', 'Or est-ce que: <b>Est-ce que tu viens ?</b>', 'Or inversion: <b>Viens-tu ?</b>']) +
      '<p>With a noun subject, use the noun and the pronoun: <i>Marie vient-elle ?</i></p>' }],

    g01: [{ h: 'Diagram: avoir or être?', html:
      flow(['Is there a direct object?', 'Yes → avoir (j\'ai mangé une pomme)', 'No, and it is a verb of movement or change → être (je suis allé)']) +
      '<p>With être, the participle agrees with the subject. With avoir, it agrees with a direct object that comes <b>before</b> the verb.</p>' }],

    g02: [{ h: 'Diagram: imparfait and passé composé', html:
      timeline([], [{ x: 10, label: 'Background (imparfait)', up: true }, { x: 20, label: '' }, { x: 30, label: '' }, { x: 55, label: 'Event (passé composé)' }, { x: 78, label: 'Event (passé composé)' }], 'Background description is in the imparfait; the events that move the story forward are in the passé composé.') +
      '<p>Il pleuvait quand je suis sorti : <i>it was raining</i> (background) when I went out (event).</p>' }],

    g03: [{ h: 'Diagram: where object pronouns go', html:
      table(['Sentence type', 'Order', 'Example'], [
        ['Simple tense', 'pronoun + verb', 'Je <b>te</b> vois.'],
        ['Passé composé', 'pronoun + avoir + participle', 'Je <b>t\'</b>ai vu.'],
        ['Infinitive', 'pronoun + infinitive', 'Je vais <b>te</b> voir.'],
        ['Negative', 'ne + pronoun + verb + pas', 'Je ne <b>te</b> vois pas.'],
        ['Positive command', 'verb + pronoun (with hyphens)', 'Regarde-<b>moi</b> !']
      ]) }],

    g04: [{ h: 'Diagram: y or en?', html:
      table(['Replaces', 'Pronoun', 'Example'], [
        ['à + thing or place', 'y', 'J\'y pense. · J\'y vais.'],
        ['de + thing', 'en', 'J\'en parle. · J\'en ai deux.'],
        ['du / de la / des / un / une (amount)', 'en', 'Tu veux du café ? J\'en veux.'],
        ['de + person', 'de + stress pronoun', 'Je parle de lui.']
      ]) }],

    g09: [{ h: 'Diagram: building the subjunctive', html:
      flow(['Start with <b>ils</b>: ils parlent', 'Remove -ent: parl-', 'Add -e, -es, -e, -ions, -iez, -ent: que je parle, que nous parlions']) +
      '<p class="tip">Irregular stems to learn: être → sois / soyons; avoir → aie / ayons; aller → aille / allions; faire → fasse / fassions; savoir → sache / sachions.</p>' }],

    g10: [{ h: 'Diagram: choose the relative pronoun', html:
      flow(['Is the next word a preposition + noun?', 'No → subject? qui · object? que', 'Yes → de + thing? dont · place? où · other preposition + thing? lequel']) }],

    g12: [{ h: 'Diagram: passive structure', html:
      flow(['Subject (receives the action)', 'être (in the right tense)', 'past participle (agrees with the subject)', 'par + agent (who does it)']) +
      '<p>La lettre <b>est écrite</b> <b>par</b> ma sœur. Use <b>de</b> instead of par for states: la table est couverte de livres.</p>' }],

    g15: [{ h: 'Diagram: three types of si', html:
      table(['Type', 'Si clause', 'Main clause', 'Example'], [
        ['Real, present', 'si + present', 'present or future', 'Si tu viens, on mange.'],
        ['Unreal, present', 'si + imparfait', 'conditionnel present', 'Si j\'étais riche, je voyagerais.'],
        ['Unreal, past', 'si + plus-que-parfait', 'conditionnel passé', 'Si j\'avais su, je serais venu.']
      ]) }],

    a01: [{ h: 'Diagram: the plus-que-parfait', html:
      timeline([], [{ x: 10, label: 'First action (plus-que-parfait)', up: true }, { x: 60, label: 'Second action (passé composé)' }], 'The earlier action is in the plus-que-parfait; the later one is in the passé composé.') }],

    a02: [{ h: 'Diagram: which action finishes first?', html:
      timeline([], [{ x: 20, label: 'Action 1 (futur antérieur)', up: true }, { x: 70, label: 'Action 2 (futur simple)' }], 'Future perfect: an action that will already be finished before a second future action.') }],

    a04: [{ h: 'Diagram: order of two pronouns', html:
      table(['Position', 'Order', 'Example'], [
        ['Before the verb (1st)', 'me / te / se / nous / vous', 'Il <b>me</b> le donne.'],
        ['Before the verb (2nd)', 'le / la / les', 'Il me <b>le</b> donne.'],
        ['Before the verb (3rd)', 'lui / leur', 'Il <b>le lui</b> donne.'],
        ['Positive imperative', 'le / la / les, then moi / toi / lui / nous / vous / leur', 'Donne-<b>le-moi</b>.']
      ]) + '<p class="tip">Me, te, se, nous and vous come before le, la, les. Lui and leur come after le, la, les.</p>' }]
  };

  var GRAMMAR = window.GRAMMAR || [];
  GRAMMAR.forEach(function (L) {
    var extra = D[L.id];
    if (!extra) return;
    L.sections = extra.concat(L.sections);
  });
})();
