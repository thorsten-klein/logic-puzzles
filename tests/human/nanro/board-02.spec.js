// Nanro, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIwMjAzMDMwMzAzMDIwMjAyMDUwNTAyMDIwMjAxMDEwNDA0MDEwMTAxMDAwMDAxMDEwMSIsIm4iOiIwMTAwMDAwMDAwMDQwMDExMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This room already has its 1 numbered cells.",
      set: [[13,2],[17,2],[18,2],[19,2],[22,2],[23,2],[24,2]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[2,2],[3,2],[4,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[16,2]] },
    // 4
    { hint: "Suppose C2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a numbered cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose A3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a numbered cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose D2 is an empty cell.\nThen E2 is a numbered cell, since every room needs at least one number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a numbered cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose E2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a numbered cell.",
      set: [[9,1]] },
    // 8
    { hint: "Suppose A5 is an empty cell.\nThen B5 is a numbered cell, since every room needs at least one number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a numbered cell.",
      set: [[20,1]] },
    // 9
    { hint: "Suppose B5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a numbered cell.",
      set: [[21,1]] },
    // 10
    { hint: "Suppose A1 is a numbered cell.\nThen A2, B2 and C3 are empty cells, since the room at B3 already has its 4 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a numbered cell.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
