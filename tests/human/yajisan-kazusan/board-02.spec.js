// Yajisan-Kazusan, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo2LCJjIjo2LCJuIjoiMjEsLiwyMiwxMSwuLDEyLC4sLiwuLC4sLiwuLC4sLiwuLDAxLDEzLC4sLiwyMywuLC4sLiwuLC4sMjAsLiwuLC4sMTAsLiwuLC4sMDIsMjIsLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nThen B1 and A1 are shaded cells, since the white clue at C1 needs every open cell in its direction shaded.\nNow a rule is broken at A1 and B1: Shaded cells must never touch by a side.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose E1 is a shaded cell.\nThen F1 and E2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F1: This white clue must be true, but it already sees 2 shaded cells, not 1.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose C6 is a shaded cell.\nThen C5, B6 and D6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at D6: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 7
    { hint: "Suppose D6 is a shaded cell.\nThen D5 and E6 are white cells, since shaded cells must never touch by a side.\nThen D2, D3 and D4 are white cells, since the white clue at D1 already sees its 1 shaded cells.\nNow a rule is broken at D3: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 8
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[31,2],[30,2]] },
    // 9
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[34,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose F5 is a shaded cell.\nThen F4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 13
    { hint: "Suppose D5 is a shaded cell.\nThen D4 and C5 are white cells, since shaded cells must never touch by a side.\nThen D2 and D3 are white cells, since the white clue at D1 already sees its 1 shaded cells.\nNow a rule is broken at D3: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nThen D3, C4 and E4 are white cells, since shaded cells must never touch by a side.\nThen D2 is a white cell, since the white clue at D1 already sees its 1 shaded cells.\nNow a rule is broken at D3: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose F4 is a shaded cell.\nThen F3 and E4 are white cells, since shaded cells must never touch by a side.\nThen E3 is a shaded cell, since the clue at E3 can not be true any more, so its cell must be shaded.\nThen E2 and D3 are white cells, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since the white clue at D1 needs every open cell in its direction shaded.\nThen F2 and F1 are white cells, since the white clue at F5 already sees its 1 shaded cells.\nThen A1 is a white cell, since the white clue at F1 already sees its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 16
    { hint: "Suppose C3 is a shaded cell.\nThen B3, D3 and C4 are white cells, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since the white clue at D1 needs every open cell in its direction shaded.\nThen E2 is a white cell, since shaded cells must never touch by a side.\nThen B4 is a shaded cell, since the clue at B4 can not be true any more, so its cell must be shaded.\nThen A4 and B5 are white cells, since shaded cells must never touch by a side.\nThen B2 is a shaded cell, since the white clue at B5 needs every open cell in its direction shaded.\nThen A2 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since shaded cells must never touch by a side.\nThen F1 is a shaded cell, since the clue at F1 can not be true any more, so its cell must be shaded.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a white cell, since the white clue at F5 already sees its 1 shaded cells.\nThen E3 is a shaded cell, since the clue at E3 can not be true any more, so its cell must be shaded.\nThen E2, D3 and E4 are white cells, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since the white clue at D1 needs every open cell in its direction shaded.\nThen B4 is a shaded cell, since the clue at B4 can not be true any more, so its cell must be shaded.\nThen B3, A4, C4 and B5 are white cells, since shaded cells must never touch by a side.\nThen B2 is a shaded cell, since the white clue at B5 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 18
    { hint: "Suppose A3 is a shaded cell.\nThen A2, B3 and A4 are white cells, since shaded cells must never touch by a side.\nThen A5 is a shaded cell, since the white clue at A1 needs every open cell in its direction shaded.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nThen B4 and B2 are shaded cells, since the white clue at B5 needs every open cell in its direction shaded.\nThen C4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose A2 is a white cell.\nThen A4 and A5 are shaded cells, since the white clue at A1 needs every open cell in its direction shaded.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A4 and A5: Shaded cells must never touch by a side.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 21
    { hint: "Suppose B5 is a white cell.\nThen B4 and B3 are shaded cells, since the white clue at B5 needs every open cell in its direction shaded.\nNow a rule is broken at B3 and B4: Shaded cells must never touch by a side.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 25
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[18,1]] },
    // 26
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[20,1],[22,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 28
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[17,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 30
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[5,2]] },
    // 31
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 32
    { hint: "Suppose D2 is a white cell.\nThen D3 is a shaded cell, since the white clue at D1 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
