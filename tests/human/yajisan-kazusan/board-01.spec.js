// Yajisan-Kazusan, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo1LCJjIjo1LCJuIjoiLiwuLC4sMjIsLiwyMywuLC4sMTEsLiwuLC4sLiwuLDAxLC4sLiwxMiwuLDEyLDEwLC4sMDAsLiwwMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E4 is a shaded cell.\nThen E3, D4 and E5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at E3: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 2
    { hint: "Suppose C4 is a shaded cell.\nThen C3, B4, D4 and C5 are white cells, since shaded cells must never touch by a side.\nThen A4 is a white cell, since the white clue at E4 already sees its 1 shaded cells.\nNow a rule is broken at C5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 3
    { hint: "Suppose D4 is a shaded cell.\nThen D3 and D5 are white cells, since shaded cells must never touch by a side.\nThen B4 and A4 are white cells, since the white clue at E4 already sees its 1 shaded cells.\nNow a rule is broken at C4: This white clue must be true, but it can see at most 0 shaded cells, not 1.\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 4
    { hint: "Suppose D5 is a shaded cell.\nThen C5 and E5 are white cells, since shaded cells must never touch by a side.\nThen C3, C2 and C1 are white cells, since the white clue at C5 already sees its 0 shaded cells.\nNow a rule is broken at E5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 5
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2, D2 and C3 are white cells, since shaded cells must never touch by a side.\nThen D3 is a shaded cell, since the white clue at D2 needs every open cell in its direction shaded.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nThen E5 is a white cell, since the white clue at E3 already sees its 0 shaded cells.\nThen C5 is a shaded cell, since the clue at C5 can not be true any more, so its cell must be shaded.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at E5: This white clue must be true, but it already sees 1 shaded cell, not 0.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 6
    { hint: "Suppose B3 is a shaded cell.\nThen B2, A3, C3 and B4 are white cells, since shaded cells must never touch by a side.\nThen A4 is a shaded cell, since the white clue at C4 needs every open cell in its direction shaded.\nThen A5 is a white cell, since shaded cells must never touch by a side.\nThen A2 and A1 are white cells, since the white clue at A5 already sees its 1 shaded cells.\nThen D2 and E2 are shaded cells, since the white clue at A2 needs every open cell in its direction shaded.\nThen D1 and E1 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at D2 and E2: Shaded cells must never touch by a side.\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose C1 is a shaded cell.\nThen B1 and D1 are white cells, since shaded cells must never touch by a side.\nThen A1 is a shaded cell, since the white clue at D1 needs every open cell in its direction shaded.\nThen A2 is a white cell, since shaded cells must never touch by a side.\nThen C5 is a shaded cell, since the clue at C5 can not be true any more, so its cell must be shaded.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nThen E5 is a shaded cell, since the clue at E5 can not be true any more, so its cell must be shaded.\nThen E3 is a shaded cell, since the clue at E3 can not be true any more, so its cell must be shaded.\nThen E2 and D3 are white cells, since shaded cells must never touch by a side.\nThen B2 and D2 are shaded cells, since the white clue at A2 needs every open cell in its direction shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 8
    { hint: "Suppose D1 is a white cell.\nThen B1 and A1 are shaded cells, since the white clue at D1 needs every open cell in its direction shaded.\nNow a rule is broken at A1 and B1: Shaded cells must never touch by a side.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[8,2]] },
    // 11
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[13,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 14
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[24,2]] },
    // 15
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[22,2],[21,2],[20,2]] },
    // 16
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 17
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[5,1]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 21
    { hint: "This white clue already sees its 1 shaded cells.",
      set: [[15,2]] },
    // 22
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
