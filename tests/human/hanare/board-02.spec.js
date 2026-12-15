// Hanare, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDQwNDA0MDIwMDA0MDQwNDAyMDYwMzAzMDMwNjA2MDEwMzAzMDYwNjAxMDMwNTA1MDUifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose E2 is a number.\nThen D3, E3, D4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[9,2]] },
    // 3
    { hint: "Suppose E3 is a number.\nThen D3, D4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an empty cell.",
      set: [[14,2]] },
    // 4
    { hint: "Suppose E4 is a number.\nThen D3 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an empty cell.",
      set: [[19,2]] },
    // 5
    { hint: "Suppose E5 is a number.\nThen C5 and D5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[24,2]] },
    // 6
    { hint: "No simple step is left. A number goes here.",
      set: [[3,1]] },
    // 7
    { hint: "This region already has its number.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose D3 is a number.\nThen D4 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[13,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[18,1]] },
    // 10
    { hint: "Suppose C5 is an empty cell.\nThen D5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a number.",
      set: [[22,1]] },
    // 11
    { hint: "This region already has its number.",
      set: [[23,2]] },
    // 12
    { hint: "Suppose A1 is a number.\nThen B1, C1, A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 13
    { hint: "Suppose B1 is a number.\nThen C1, A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 14
    { hint: "Suppose C1 is a number.\nThen A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 15
    { hint: "Suppose C3 is a number.\nThen A3, B3, B4, C4 and B5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose B4 is a number.\nThen A3, B3, C4 and B5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[16,2]] },
    // 17
    { hint: "Suppose C4 is a number.\nThen A3, B3 and B5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[17,2]] },
    // 18
    { hint: "Suppose B5 is a number.\nThen A3 and B3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an empty cell.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose A4 is an empty cell.\nThen A5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a number.",
      set: [[15,1]] },
    // 20
    { hint: "This region already has its number.",
      set: [[20,2]] },
    // 21
    { hint: "Suppose A3 is a number.\nThen B3 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[10,2]] },
    // 22
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 23
    { hint: "Suppose A2 is a number.\nThen B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[5,2]] },
    // 24
    { hint: "Suppose B2 is a number.\nThen C2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[6,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
