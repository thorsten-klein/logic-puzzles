// Chocona, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMDEwMTA1MDQwNDAwMDEwMTA1MDQwNDAwMDMwMzA1MDUwNDAzMDMwMzA1MDUwNTAzMDMwMzAyMDIwMjAzMDYwMzAyMDIwMiIsIm4iOiItMSwwLDQsOCw0LDQsMCJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[7,2],[8,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[31,2]] },
    // 3
    { hint: "Suppose E1 is a white cell.\nThen F1, E2, F2 and F3 are shaded cells, since the room at E1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Suppose F1 is a white cell.\nThen E2, F2 and F3 are shaded cells, since the room at E1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nThen F2 and F3 are shaded cells, since the room at E1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose F2 is a white cell.\nThen F3 is a shaded cell, since the room at E1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 7
    { hint: "This room already has its 4 shaded cells.",
      set: [[17,2]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 10
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 14
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 17
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 18
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 19
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 20
    { hint: "This room needs 4 shaded cells.",
      set: [[22,1],[23,1]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 23
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 24
    { hint: "This room already has its 8 shaded cells.",
      set: [[30,2],[32,2]] },
    // 25
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 26
    { hint: "Suppose E5 is a white cell.\nThen F5, D6, E6 and F6 are shaded cells, since the room at D5 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 27
    { hint: "Suppose F5 is a white cell.\nThen D6, E6 and F6 are shaded cells, since the room at D5 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 28
    { hint: "Suppose E6 is a white cell.\nThen D6 and F6 are shaded cells, since the room at D5 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 29
    { hint: "Suppose D6 is a shaded cell.\nThen F6 is a white cell, since the room at D5 already has its 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 30
    { hint: "This room needs 4 shaded cells.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
