// Nanro, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwMjA0MDQwNDA0MDQwMTA2MDYwNTA0MDQwMTA2MDYwNTAzMDAwNzA3MDMwMzAzMDAwNzA3MDMwMzAzMDAwNzA3MDcwNzAwMDAiLCJuIjoiMDAyMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDQyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every room needs at least one number.",
      set: [[0,1]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[9,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[7,2],[8,2],[14,2]] },
    // 4
    { hint: "Suppose A2 is an empty cell.\nThen A3 is a numbered cell, since every room needs at least one number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a numbered cell.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose A3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a numbered cell.",
      set: [[12,1]] },
    // 6
    { hint: "Suppose D1 is a numbered cell.\nThen B1, E1, F1, E2 and F2 are empty cells, since the room at C1 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose B1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a numbered cell.",
      set: [[1,1]] },
    // 8
    { hint: "This room already has its 2 numbered cells.",
      set: [[4,2],[5,2],[10,2],[11,2]] },
    // 9
    { hint: "Suppose D4 is a numbered cell.\nThen E3, C4, E4, D5 and E5 are empty cells, since the room at C5 already has its 2 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose E3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a numbered cell.",
      set: [[16,1]] },
    // 11
    { hint: "This room already has its 2 numbered cells.",
      set: [[20,2],[22,2],[27,2],[28,2]] },
    // 12
    { hint: "Suppose F3 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a numbered cell.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose F4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a numbered cell.",
      set: [[23,1]] },
    // 14
    { hint: "Suppose F5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a numbered cell.",
      set: [[29,1]] },
    // 15
    { hint: "Suppose C6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a numbered cell.",
      set: [[32,1]] },
    // 16
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[31,2]] },
    // 17
    { hint: "Suppose D6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a numbered cell.",
      set: [[33,1]] },
    // 18
    { hint: "Suppose E6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a numbered cell.",
      set: [[34,1]] },
    // 19
    { hint: "Suppose F6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a numbered cell.",
      set: [[35,1]] },
    // 20
    { hint: "Suppose A4 is a numbered cell.\nThen B4 is an empty cell, since numbered cells never fill a 2×2 block.\nThen A5 and A6 are empty cells, since the room at B5 already has its 4 numbered cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[18,2]] },
    // 21
    { hint: "Suppose B4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a numbered cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
