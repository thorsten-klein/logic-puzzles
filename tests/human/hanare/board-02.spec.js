// Hanare, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwNjA2MDYwNjAxMDYwNjA2MDYwNTA1MDYwMzAzMDUwNDA2MDMwMzAwMDAwMjAzMDMifX0',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[22,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 3
    { hint: "Suppose A5 is a number.\nThen B5 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[20,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[21,1]] },
    // 5
    { hint: "Suppose B3 is a number.\nThen A3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[11,2]] },
    // 6
    { hint: "Suppose A3 is an empty cell.\nThen A4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a number.",
      set: [[10,1]] },
    // 7
    { hint: "This region already has its number.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose A1 is a number.\nThen A2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 9
    { hint: "This region needs its number, and only this cell is left.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose D5 is a number.\nThen D3, E3, D4, E4 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an empty cell.",
      set: [[23,2]] },
    // 11
    { hint: "Suppose E5 is a number.\nThen D3, E3, D4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose B1 is a number.\nThen C1, D1, E1, B2, C2, D2, E2, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose C1 is a number.\nThen D1, E1, B2, C2, D2, E2, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose B2 is a number.\nThen D1, E1, C2, D2, E2, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose C2 is a number.\nThen D1, E1, D2, E2, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose D2 is a number.\nThen D1, E1, E2, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an empty cell.",
      set: [[8,2]] },
    // 17
    { hint: "Suppose E2 is a number.\nThen D1, E1, C3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[9,2]] },
    // 18
    { hint: "Suppose C3 is a number.\nThen D1, E1 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose C4 is a number.\nThen D1 and E1 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[17,2]] },
    // 20
    { hint: "Suppose E3 is a number.\nThen D3, D4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an empty cell.",
      set: [[14,2]] },
    // 21
    { hint: "Suppose D4 is a number.\nThen D3 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[18,2]] },
    // 22
    { hint: "Suppose D3 is an empty cell.\nThen E4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a number.",
      set: [[13,1]] },
    // 23
    { hint: "This region already has its number.",
      set: [[19,2]] },
    // 24
    { hint: "Suppose D1 is a number.\nThen E1 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
