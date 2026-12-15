// Hanare, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDYwNjA2MDIwMzA2MDYwMjAyMDMwNTAxMDEwNDAwMDUwNTAxMDQwNDA1MDEwMTA0MDQifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[14,1]] },
    // 2
    { hint: "Suppose E1 is a number.\nThen E2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 3
    { hint: "This region needs its number, and only this cell is left.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose C2 is a number.\nThen D1 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose D3 is a number.\nThen D4, E4, D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose E4 is a number.\nThen D4, D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an empty cell.",
      set: [[19,2]] },
    // 7
    { hint: "Suppose E5 is a number.\nThen D4 and D5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[24,2]] },
    // 8
    { hint: "Suppose B3 is a number.\nThen C3, C4, B5 and C5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[11,2]] },
    // 9
    { hint: "Suppose C3 is a number.\nThen C4, B5 and C5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose A3 is a number.\nThen A4, B4 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[10,2]] },
    // 11
    { hint: "No simple step is left. A number goes here.",
      set: [[2,1]] },
    // 12
    { hint: "This region already has its number.",
      set: [[0,2],[1,2],[5,2],[6,2]] },
    // 13
    { hint: "Suppose D1 is a number.\nThen D2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 14
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 15
    { hint: "Suppose D4 is an empty cell.\nThen D5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a number.",
      set: [[18,1]] },
    // 16
    { hint: "This region already has its number.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose C4 is a number.\nThen B5 and C5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[17,2]] },
    // 18
    { hint: "Suppose B5 is an empty cell.\nThen C5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a number.",
      set: [[21,1]] },
    // 19
    { hint: "This region already has its number.",
      set: [[22,2]] },
    // 20
    { hint: "Suppose A4 is a number.\nThen B4 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[15,2]] },
    // 21
    { hint: "Suppose B4 is a number.\nThen A5 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[16,2]] },
    // 22
    { hint: "This region needs its number, and only this cell is left.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
