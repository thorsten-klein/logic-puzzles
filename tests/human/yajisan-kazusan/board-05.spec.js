// Yajisan-Kazusan, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo5LCJjIjo5LCJuIjoiLiwxMSwuLDIxLC4sMDMsMDIsLiwuLDIzLC4sMTEsMDIsLiwwMSwuLDEwLC4sLiwuLC4sLiwwMSwxMywyMiwuLDExLC4sMjIsMDEsMDAsLiwuLDEyLC4sLiwuLDIzLC4sLiwxMiwwMCwyMywuLC4sMDAsLiwuLC4sLiwuLC4sMDMsMDEsLiwxMiwuLC4sLiwuLC4sMjEsLiwxMywuLC4sLiwuLDAyLC4sLiwuLC4sMTMsLiwuLC4sLiwwMywuLDEyIn19',
  steps: [
    // 1
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[28,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 6
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[38,2],[47,2],[56,2],[65,2],[74,2]] },
    // 7
    { hint: "Suppose F1 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G1: This white clue must be true, but it already sees 1 shaded cell, not 0. So F1 is a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[6,2],[7,2],[8,2]] },
    // 9
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[4,2],[3,2],[2,2],[1,2],[0,2]] },
    // 10
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[10,2],[46,2],[55,2],[64,2],[73,2]] },
    // 11
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[16,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 15
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[54,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 18
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[36,2],[18,2],[9,2]] },
    // 19
    { hint: "Suppose C2 is a shaded cell.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at D2 is not true. So C2 is a white cell.",
      set: [[11,2]] },
    // 20
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[20,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose F3 is a shaded cell.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F2: This white clue must be true, but it already sees 1 shaded cell, not 0. So F3 is a white cell.",
      set: [[23,2]] },
    // 23
    { hint: "Suppose E4 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at E3: This white clue must be true, but it already sees 1 shaded cell, not 0. So E4 is a white cell.",
      set: [[31,2]] },
    // 24
    { hint: "Suppose F4 is a shaded cell.\nThen G4 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at G4 is not true. So F4 is a white cell.",
      set: [[32,2]] },
    // 25
    { hint: "Suppose G5 is a white cell.\nThen H5 and I5 are shaded cells, since the white clue at G5 needs every open cell in its direction shaded.\nNow a rule is broken at H5 and I5: Shaded cells must never touch by a side. So G5 is a shaded cell.",
      set: [[42,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 30
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[30,2]] },
    // 31
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[12,2]] },
    // 32
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[14,2]] },
    // 33
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[13,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 35
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[50,2],[59,2],[68,2],[77,2]] },
    // 36
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[40,2],[49,2],[58,2],[67,2],[76,2]] },
    // 37
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[24,1]] },
    // 38
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[26,2]] },
    // 39
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[39,1]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 41
    { hint: "This white clue already sees its 2 shaded cells.",
      set: [[44,2]] },
    // 42
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[66,2]] },
    // 43
    { hint: "Suppose I6 is a shaded cell.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at H6 is not true. So I6 is a white cell.",
      set: [[53,2]] },
    // 44
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[62,2],[71,2],[80,2]] },
    // 45
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[35,1]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 47
    { hint: "Suppose H7 is a white cell.\nThen H8 and H9 are shaded cells, since the white clue at H7 needs every open cell in its direction shaded.\nNow a rule is broken at H8 and H9: Shaded cells must never touch by a side. So H7 is a shaded cell.",
      set: [[61,1]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[52,2]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 50
    { hint: "Shaded cells must never touch by a side.",
      set: [[70,2]] },
    // 51
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[69,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[78,2]] },
    // 53
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[79,2]] },
    // 54
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[75,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
