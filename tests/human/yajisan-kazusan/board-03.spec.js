// Yajisan-Kazusan, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo3LCJjIjo3LCJuIjoiLiwuLDExLC4sLiwyMiwyMSwuLDEwLDAyLC4sMTAsMDAsMTIsLiwuLC4sLiwuLC4sMTIsLiwyMywxMSwxMiwuLDAzLDExLDIxLC4sMDEsLiwyMiwuLC4sLiwuLDEyLDEwLC4sMjAsMTIsLiwuLDIzLDAzLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "Suppose G4 is a shaded cell.\nThen G3, F4 and G5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F4: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 2
    { hint: "Suppose A5 is a white cell.\nThen A6 and A7 are shaded cells, since the white clue at A5 needs every open cell in its direction shaded.\nThen B6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A6 and A7: Shaded cells must never touch by a side.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 6
    { hint: "Suppose E7 is a shaded cell.\nThen E6, D7 and F7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at D7: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so E7 must be a white cell.",
      set: [[46,2]] },
    // 7
    { hint: "Suppose B1 is a white cell.\nThen B2 is a shaded cell, since the clue at B2 can not be true any more, so its cell must be shaded.\nThen A2, C2 and B3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at C2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nThen E1, G1 and F2 are white cells, since shaded cells must never touch by a side.\nThen E2 is a shaded cell, since the clue at E2 can not be true any more, so its cell must be shaded.\nThen D2 and E3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose C2 is a shaded cell.\nThen D2 and C3 are white cells, since shaded cells must never touch by a side.\nThen C4, C5, C6 and C7 are white cells, since the white clue at C1 already sees its 1 shaded cells.\nNow a rule is broken at C4: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 13
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose C3 is a shaded cell.\nThen B3, D3 and C4 are white cells, since shaded cells must never touch by a side.\nThen C5, C6 and C7 are white cells, since the white clue at C1 already sees its 1 shaded cells.\nNow a rule is broken at C4: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 15
    { hint: "Suppose B6 is a white cell.\nThen C6 is a shaded cell, since the clue at C6 can not be true any more, so its cell must be shaded.\nThen C5, D6 and C7 are white cells, since shaded cells must never touch by a side.\nThen C4 is a white cell, since the white clue at C1 already sees its 1 shaded cells.\nNow a rule is broken at C5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 18
    { hint: "Suppose A7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 19
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a white cell, since shaded cells must never touch by a side.\nThen C4 and C5 are white cells, since the white clue at C1 already sees its 1 shaded cells.\nNow a rule is broken at C5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 20
    { hint: "Suppose B4 is a shaded cell.\nThen B3 and C4 are white cells, since shaded cells must never touch by a side.\nThen C5 is a shaded cell, since the white clue at C1 needs every open cell in its direction shaded.\nThen D5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[22,2]] },
    // 21
    { hint: "Suppose F6 is a shaded cell.\nThen F5, E6, G6 and F7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at G6: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 22
    { hint: "Suppose D7 is a white cell.\nThen F7 and G7 are shaded cells, since the white clue at C7 needs every open cell in its direction shaded.\nThen G6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F7 and G7: Shaded cells must never touch by a side.\nThat is not possible, so D7 must be a shaded cell.",
      set: [[45,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 24
    { hint: "Suppose G6 is a shaded cell.\nThen G5 and G7 are white cells, since shaded cells must never touch by a side.\nThen F7 is a shaded cell, since the white clue at C7 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 25
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[39,2]] },
    // 26
    { hint: "Suppose D1 is a shaded cell.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen E2 is a shaded cell, since the clue at E2 can not be true any more, so its cell must be shaded.\nThen F2 and E3 are white cells, since shaded cells must never touch by a side.\nThen D5, D4 and D3 are white cells, since the white clue at D6 already sees its 1 shaded cells.\nThen C4 is a shaded cell, since the white clue at D4 needs every open cell in its direction shaded.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nThen E5 is a shaded cell, since the clue at E5 can not be true any more, so its cell must be shaded.\nThen E4 and F5 are white cells, since shaded cells must never touch by a side.\nThen F4 is a shaded cell, since the white clue at B4 needs every open cell in its direction shaded.\nThen F3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F6: This white clue must be true, but it can see at most 1 shaded cell, not 2.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 27
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[4,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 29
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nThen D5 and D4 are white cells, since the white clue at D6 already sees its 1 shaded cells.\nThen C4 is a shaded cell, since the white clue at D4 needs every open cell in its direction shaded.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nThen E5 is a shaded cell, since the clue at E5 can not be true any more, so its cell must be shaded.\nThen E4 and F5 are white cells, since shaded cells must never touch by a side.\nThen F4 is a shaded cell, since the white clue at B4 needs every open cell in its direction shaded.\nThen F3 is a white cell, since shaded cells must never touch by a side.\nThen F2 is a shaded cell, since the white clue at F6 needs every open cell in its direction shaded.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G2: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 30
    { hint: "Suppose G1 is a shaded cell.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nThen F2 is a shaded cell, since the white clue at G2 needs every open cell in its direction shaded.\nThen F3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 31
    { hint: "Suppose G3 is a shaded cell.\nThen G2 and F3 are white cells, since shaded cells must never touch by a side.\nThen F2 is a shaded cell, since the white clue at G2 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 32
    { hint: "Suppose F2 is a shaded cell.\nThen G2 and F3 are white cells, since shaded cells must never touch by a side.\nThen G5 and G7 are shaded cells, since the white clue at G1 needs every open cell in its direction shaded.\nThen F5 and F7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at G4: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 33
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[13,1]] },
    // 34
    { hint: "Suppose F3 is a white cell.\nThen F5 and F4 are shaded cells, since the white clue at F6 needs every open cell in its direction shaded.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F4 and F5: Shaded cells must never touch by a side.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 37
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[17,2],[15,2],[14,2]] },
    // 38
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[33,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 41
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[48,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 43
    { hint: "Suppose E4 is a white cell.\nThen C4 and D4 are shaded cells, since the white clue at B4 needs every open cell in its direction shaded.\nNow a rule is broken at C4 and D4: Shaded cells must never touch by a side.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 45
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[23,1]] },
    // 46
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 47
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
