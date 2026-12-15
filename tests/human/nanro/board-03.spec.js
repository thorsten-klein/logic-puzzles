// Nanro, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwNTA1MDUwNjA2MDEwNzA1MDUwNjAxMDEwNzA1MDUwNTAxMDEwNTA1MDIwNDA0MDQwMDAwMDIwMjAzMDMwMDAwMDAwMDAwMDMiLCJuIjoiMDAwMDEwMDA0MDAwMTAwMDMwMDAwMDAxMDAwMTAwMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "This room already has its 1 numbered cells.",
      set: [[24,2],[25,2],[30,2],[31,2],[32,2],[33,2]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[20,2],[26,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[21,2],[22,2]] },
    // 4
    { hint: "This room already has its 1 numbered cells.",
      set: [[3,2],[9,2]] },
    // 5
    { hint: "This room already has its 1 numbered cells.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose B3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a numbered cell.",
      set: [[13,1]] },
    // 7
    { hint: "Suppose C3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a numbered cell.",
      set: [[14,1]] },
    // 8
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[7,2]] },
    // 9
    { hint: "Suppose D3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a numbered cell.",
      set: [[15,1]] },
    // 10
    { hint: "This room already has its 4 numbered cells.",
      set: [[0,2],[1,2],[2,2],[18,2],[19,2]] },
    // 11
    { hint: "Suppose F3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a numbered cell.",
      set: [[17,1]] },
    // 12
    { hint: "Suppose E5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a numbered cell.",
      set: [[28,1]] },
    // 13
    { hint: "Suppose F5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a numbered cell.",
      set: [[29,1]] },
    // 14
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[35,2]] },
    // 15
    { hint: "Suppose F1 is a numbered cell.\nThen E2 and F2 are empty cells, since the room at E3 already has its 3 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose E2 is an empty cell.\nThen F2 is a numbered cell, since the room at E3 needs 3 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a numbered cell.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
