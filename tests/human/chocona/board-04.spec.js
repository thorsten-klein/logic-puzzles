// Chocona, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwNDAyMDUwNTAzMDQwMjAyMDUwNTAzMDQwMjAyMDIwMjAzMDEwMTAxMDIwMjAxMDEwMTAxMDAwNjAxMDEwMTAwMDAwMCIsIm4iOiIzLDYsNywwLDQsMCwxIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[6,2],[12,2],[18,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[4,2],[5,2],[10,2],[11,2]] },
    // 3
    { hint: "This room needs 1 shaded cells.",
      set: [[29,1]] },
    // 4
    { hint: "Suppose E5 is a white cell.\nThen D6, E6 and F6 are shaded cells, since the room at E5 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 5
    { hint: "Suppose E6 is a white cell.\nThen D6 and F6 are shaded cells, since the room at E5 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 6
    { hint: "Suppose D6 is a shaded cell.\nThen F6 is a white cell, since the room at E5 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 7
    { hint: "This room needs 3 shaded cells.",
      set: [[35,1]] },
    // 8
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 9
    { hint: "Suppose C1 is a white cell.\nThen A1, B1, B2 and B3 are shaded cells, since the room at A1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 10
    { hint: "Suppose B3 is a white cell.\nThen A1, B1 and B2 are shaded cells, since the room at A1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 14
    { hint: "This room already has its 4 shaded cells.",
      set: [[0,2]] },
    // 15
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 16
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 17
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 18
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 19
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose E4 is a white cell.\nThen F3 and F4 are shaded cells, since the room at D1 needs 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 21
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 23
    { hint: "Suppose C4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 24
    { hint: "This room needs 6 shaded cells.",
      set: [[24,1],[25,1],[26,1],[30,1],[31,1],[32,1]] },
    // 25
    { hint: "Suppose F3 is a shaded cell.\nThen F4 is a white cell, since the room at D1 already has its 7 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 26
    { hint: "This room needs 7 shaded cells.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
