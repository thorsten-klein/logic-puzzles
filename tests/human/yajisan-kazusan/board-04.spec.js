// Yajisan-Kazusan, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo4LCJjIjo4LCJuIjoiMjEsLiwuLC4sLiwuLC4sMTIsMjMsLiwuLDAyLDIyLC4sLiwwMiwuLC4sLiwxMiwuLDEwLC4sMjIsLiwuLDEzLC4sMTIsLiwuLDIyLC4sMDIsLiwxMCwwMCwuLC4sLiwuLDIxLDAwLDExLC4sLiwyMCwxMiwxMywuLC4sLiwuLC4sLiwyMCwuLC4sLiwuLC4sLiwuLDMyIn19',
  steps: [
    // 1
    { hint: "Suppose A5 is a shaded cell.\nThen A4, B5 and A6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at B5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2, D2 and C3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at D2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C2 must be a white cell.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose G2 is a shaded cell.\nThen G1, F2, H2 and G3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at H2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 4
    { hint: "Suppose E4 is a shaded cell.\nThen E3, D4, F4 and E5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at E5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so E4 must be a white cell.",
      set: [[28,2]] },
    // 5
    { hint: "Suppose C5 is a shaded cell.\nThen C4, B5, D5 and C6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at C6: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 6
    { hint: "Suppose B6 is a white cell.\nThen B7 and B8 are shaded cells, since the white clue at B6 needs every open cell in its direction shaded.\nThen A7 and C7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at B7 and B8: Shaded cells must never touch by a side.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[41,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[42,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 11
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[26,2],[18,2],[2,2]] },
    // 12
    { hint: "Suppose G6 is a shaded cell.\nThen G5, F6, H6 and G7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at H6: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 13
    { hint: "Suppose H2 is a white cell.\nThen F2, E2, D2, B2 and A2 are white cells, since the white clue at H2 already sees its 0 shaded cells.\nNow a rule is broken at A2: This white clue must be true, but it can see at most 0 shaded cells, not 2.\nThat is not possible, so H2 must be a shaded cell.",
      set: [[15,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 16
    { hint: "Suppose G1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nThen E1, D1, B1 and A1 are white cells, since the white clue at H1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 17
    { hint: "Suppose G5 is a white cell.\nThen G4 and G3 are shaded cells, since the white clue at G6 needs every open cell in its direction shaded.\nThen F3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at G3 and G4: Shaded cells must never touch by a side.\nThat is not possible, so G5 must be a shaded cell.",
      set: [[38,1]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 21
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[22,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 23
    { hint: "Suppose H4 is a shaded cell.\nThen D4 and F4 are white cells, since the white clue at C4 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H4 must be a white cell.",
      set: [[31,2]] },
    // 24
    { hint: "Suppose E3 is a shaded cell.\nThen E2 and D3 are white cells, since shaded cells must never touch by a side.\nThen B3 and A3 are white cells, since the white clue at H3 already sees its 2 shaded cells.\nNow a rule is broken at D3: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so E3 must be a white cell.",
      set: [[20,2]] },
    // 25
    { hint: "Suppose D4 is a shaded cell.\nThen D3 and D5 are white cells, since shaded cells must never touch by a side.\nThen F4 is a white cell, since the white clue at C4 already sees its 1 shaded cells.\nThen B4 and A4 are white cells, since the white clue at E4 already sees its 1 shaded cells.\nNow a rule is broken at H4: This white clue must be true, but it can see at most 1 shaded cell, not 2.\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 26
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[29,1]] },
    // 27
    { hint: "Suppose H6 is a shaded cell.\nThen H7 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white cell.",
      set: [[47,2]] },
    // 28
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[45,2],[44,2],[43,2]] },
    // 29
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[55,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[54,2]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 32
    { hint: "Suppose G8 is a shaded cell.\nThen F8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a white cell.",
      set: [[62,2]] },
    // 33
    { hint: "Suppose B2 is a shaded cell.\nThen B1, A2 and B3 are white cells, since shaded cells must never touch by a side.\nThen D2, E2 and F2 are white cells, since the white clue at A2 already sees its 2 shaded cells.\nNow a rule is broken at D2: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 34
    { hint: "Suppose A1 is a shaded cell.\nThen B1 and A2 are white cells, since shaded cells must never touch by a side.\nThen F1, E1 and D1 are white cells, since the white clue at H1 already sees its 1 shaded cells.\nThen E2 is a shaded cell, since the clue at E2 can not be true any more, so its cell must be shaded.\nThen D2 and F2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F3: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 35
    { hint: "Suppose D1 is a shaded cell.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen F1 and B1 are white cells, since the white clue at H1 already sees its 1 shaded cells.\nThen A2 is a white cell, since the white clue at D2 already sees its 0 shaded cells.\nThen E2 is a shaded cell, since the clue at E2 can not be true any more, so its cell must be shaded.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F3: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 36
    { hint: "Suppose C7 is a shaded cell.\nThen D7 and C8 are white cells, since shaded cells must never touch by a side.\nThen D8 is a shaded cell, since the white clue at D6 needs every open cell in its direction shaded.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nThen F8 and B8 are shaded cells, since the white clue at H8 needs every open cell in its direction shaded.\nThen F7 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 37
    { hint: "Suppose E8 is a shaded cell.\nThen E7, D8 and F8 are white cells, since shaded cells must never touch by a side.\nThen D7 is a shaded cell, since the white clue at D6 needs every open cell in its direction shaded.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nThen C8 and B8 are shaded cells, since the white clue at H8 needs every open cell in its direction shaded.\nNow a rule is broken at B8 and C8: Shaded cells must never touch by a side.\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 38
    { hint: "Suppose C8 is a shaded cell.\nThen B8 and D8 are white cells, since shaded cells must never touch by a side.\nThen D7 is a shaded cell, since the white clue at D6 needs every open cell in its direction shaded.\nThen E7 is a white cell, since shaded cells must never touch by a side.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at H8: This white clue must be true, but it can see at most 2 shaded cells, not 3.\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 39
    { hint: "Suppose D7 is a shaded cell.\nThen E7 and D8 are white cells, since shaded cells must never touch by a side.\nThen A7 is a shaded cell, since the clue at A7 can not be true any more, so its cell must be shaded.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at H8: This white clue must be true, but it can see at most 2 shaded cells, not 3.\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 40
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[59,1]] },
    // 41
    { hint: "Suppose F8 is a white cell.\nThen B8 and A8 are shaded cells, since the white clue at H8 needs every open cell in its direction shaded.\nThen A7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A8 and B8: Shaded cells must never touch by a side.\nThat is not possible, so F8 must be a shaded cell.",
      set: [[61,1]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 43
    { hint: "Suppose A7 is a shaded cell.\nThen A8 is a white cell, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since the white clue at H8 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[48,2]] },
    // 44
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[52,2]] },
    // 45
    { hint: "Suppose A2 is a shaded cell.\nThen A3 is a white cell, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since the clue at D2 can not be true any more, so its cell must be shaded.\nThen E2 and D3 are white cells, since shaded cells must never touch by a side.\nThen B3 is a shaded cell, since the white clue at D3 needs every open cell in its direction shaded.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nThen A4 is a shaded cell, since the white clue at E4 needs every open cell in its direction shaded.\nThen A8 is a white cell, since the white clue at A1 already sees its 2 shaded cells.\nThen B8 is a shaded cell, since the white clue at H8 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 46
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[12,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 49
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 50
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[5,1]] },
    // 51
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[1,2]] },
    // 52
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[36,1]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 54
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[19,1]] },
    // 55
    { hint: "This white clue already sees its 2 shaded cells.",
      set: [[17,2],[16,2]] },
    // 56
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[24,1],[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
