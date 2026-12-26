// Yajisan-Kazusan, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo3LCJjIjo3LCJuIjoiMjMsLiwuLC4sLiwuLC4sLiwuLDAzLC4sLiwuLC4sMDAsLiwuLC4sMDMsLiwyMiwyMSwxMCwuLDExLC4sLiwxMCwuLDIzLC4sMTAsMjIsLiwuLC4sLiwxMCwuLC4sMTEsMDEsMjAsLiwuLC4sMTAsLiwwMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A3: This white clue must be true, but it already sees 1 shaded cell, not 0. So A2 is a white cell.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose D2 is a shaded cell.\nThen C2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at C2: This white clue must be true, but it already sees 1 shaded cell, not 0. So D2 is a white cell.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose F3 is a shaded cell.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at E3: This white clue must be true, but it already sees 1 shaded cell, not 0. So F3 is a white cell.",
      set: [[19,2]] },
    // 4
    { hint: "Suppose F7 is a shaded cell.\nThen G7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G7: This white clue must be true, but it already sees 1 shaded cell, not 0. So F7 is a white cell.",
      set: [[47,2]] },
    // 5
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[40,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 9
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[48,2]] },
    // 10
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[46,2],[45,2],[44,2],[43,2],[42,2]] },
    // 11
    { hint: "Suppose A4 is a white cell.\nThen A5 and A6 are shaded cells, since the white clue at A4 needs every open cell in its direction shaded.\nNow a rule is broken at A5 and A6: Shaded cells must never touch by a side. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 15
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[0,2]] },
    // 16
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[35,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose B5 is a shaded cell.\nNow A1 and A5 can no longer connect. So B5 is a white cell.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose E5 is a white cell.\nThen D5 and C5 are shaded cells, since the white clue at E5 needs every open cell in its direction shaded.\nNow a rule is broken at C5 and D5: Shaded cells must never touch by a side. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 22
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[18,2],[11,2],[4,2]] },
    // 23
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[20,2]] },
    // 24
    { hint: "Suppose B3 is a white cell.\nThen D3 and C3 are shaded cells, since the white clue at G3 needs every open cell in its direction shaded.\nNow a rule is broken at C3 and D3: Shaded cells must never touch by a side. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 27
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[17,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 29
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[1,2]] },
    // 30
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[38,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 32
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[3,2]] },
    // 33
    { hint: "Suppose C1 is a white cell.\nThen F1 and G1 are shaded cells, since the white clue at A1 needs every open cell in its direction shaded.\nNow a rule is broken at F1 and G1: Shaded cells must never touch by a side. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 35
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[12,2],[13,2]] },
    // 36
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[30,2],[23,2]] },
    // 37
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[34,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 39
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
