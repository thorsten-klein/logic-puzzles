// Nanro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIwNTA1MDEwMzAzMDAwMDAxMDMwMzAwMDIwMTAzMDMwMDAyMDEwMzAzMDQwNDAxMDEwMyIsIm4iOiIxMDAwMDAyMDAwMDEzMDAwMDAwMjAyMDAwIn19',
  steps: [
    // 1
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[7,2]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[16,2]] },
    // 3
    { hint: "This room needs 2 numbered cells.",
      set: [[20,1]] },
    // 4
    { hint: "This room already has its 1 numbered cells.",
      set: [[1,2]] },
    // 5
    { hint: "Both rooms hold 2s. Equal numbers may not touch across a room border.",
      set: [[15,2]] },
    // 6
    { hint: "Suppose C5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a numbered cell.",
      set: [[22,1]] },
    // 7
    { hint: "Suppose A2 is an empty cell.\nThen A3 is a numbered cell, since the room at B2 needs 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a numbered cell.",
      set: [[5,1]] },
    // 8
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[10,2]] },
    // 9
    { hint: "Suppose C1 is a numbered cell.\nThen C4 and D5 are empty cells, since the room at C3 already has its 3 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose D1 is a numbered cell.\nThen E1, D2, E2, D3, E3, D4 and E5 are empty cells, since the room at E4 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose E1 is a numbered cell.\nThen D2, E2, D3, E3, D4 and E5 are empty cells, since the room at E4 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose D2 is a numbered cell.\nThen E2, D3, E3, D4 and E5 are empty cells, since the room at E4 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an empty cell.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose E2 is a numbered cell.\nThen D3, E3, D4 and E5 are empty cells, since the room at E4 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose D3 is a numbered cell.\nThen E3, D4 and E5 are empty cells, since the room at E4 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[13,2]] },
    // 15
    { hint: "Suppose C4 is an empty cell.\nThen D5 is a numbered cell, since the room at C3 needs 3 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a numbered cell.",
      set: [[17,1]] },
    // 16
    { hint: "This room already has its 3 numbered cells.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose D4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a numbered cell.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
