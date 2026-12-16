// Hanare, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDMwMDAwMDEwNDAzMDAwMTAxMDQwMzAxMDEwMTA0MDYwNjA2MDYwNjA2MDUwMjAyMDIifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 2
    { hint: "Suppose C5 is a number.\nThen D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an empty cell.",
      set: [[22,2]] },
    // 3
    { hint: "Suppose D5 is an empty cell.\nThen E5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a number.",
      set: [[23,1]] },
    // 4
    { hint: "This region already has its number.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose B4 is a number.\nThen A4, C4, D4, E4 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[16,2]] },
    // 6
    { hint: "Suppose D4 is a number.\nThen A4, C4, E4 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[18,2]] },
    // 7
    { hint: "Suppose A5 is a number.\nThen A4, C4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[20,2]] },
    // 8
    { hint: "Suppose D1 is a number.\nThen C2, D2, B3, C3 and D3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose B3 is a number.\nThen C2, D2, C3 and D3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[11,2]] },
    // 10
    { hint: "Suppose B1 is a number.\nThen C1 and B2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose C1 is an empty cell.\nThen B2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a number.",
      set: [[2,1]] },
    // 12
    { hint: "This region already has its number.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose A1 is a number.\nThen A2 and A3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose E1 is a number.\nThen E2 and E3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose C2 is a number.\nThen D2, C3 and D3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose C3 is a number.\nThen D2 and D3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[12,2]] },
    // 17
    { hint: "Suppose D2 is an empty cell.\nThen D3 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a number.",
      set: [[8,1]] },
    // 18
    { hint: "This region already has its number.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose E2 is a number.\nThen E3 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[9,2]] },
    // 20
    { hint: "This region needs its number, and only this cell is left.",
      set: [[14,1]] },
    // 21
    { hint: "Suppose A2 is an empty cell.\nThen A3 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a number.",
      set: [[5,1]] },
    // 22
    { hint: "This region already has its number.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose A4 is a number.\nThen C4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[15,2]] },
    // 24
    { hint: "Suppose C4 is an empty cell.\nThen E4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a number.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
