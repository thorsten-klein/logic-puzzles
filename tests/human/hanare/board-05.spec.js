// Hanare, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDkwOTA5MDkwMzAzMDgwNDA5MDAwMDAwMDgwNDA2MDYwMDAwMDgwNDAyMDYwNjA2MDgwNDAyMDYwNjAxMDUwNzA3MDEwMTAxIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[30,1]] },
    // 2
    { hint: "Suppose B6 is an empty cell.\nThen C6 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a number.",
      set: [[31,1]] },
    // 3
    { hint: "This region already has its number.",
      set: [[32,2]] },
    // 4
    { hint: "Suppose A2 is a number.\nThen A3, A4 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose A4 is a number.\nThen A3 and A5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[18,2]] },
    // 6
    { hint: "Suppose A3 is an empty cell.\nThen A5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a number.",
      set: [[12,1]] },
    // 7
    { hint: "This region already has its number.",
      set: [[24,2]] },
    // 8
    { hint: "Suppose B2 is a number.\nThen B3, B4 and B5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[7,2]] },
    // 9
    { hint: "Suppose B3 is a number.\nThen B4 and B5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[13,2]] },
    // 10
    { hint: "Suppose B4 is an empty cell.\nThen B5 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a number.",
      set: [[19,1]] },
    // 11
    { hint: "This region already has its number.",
      set: [[25,2]] },
    // 12
    { hint: "Suppose C4 is a number.\nThen C5 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[20,2]] },
    // 13
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 14
    { hint: "Suppose E6 is a number.\nThen F5, D6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an empty cell.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose F6 is a number.\nThen F5 and D6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be an empty cell.",
      set: [[35,2]] },
    // 16
    { hint: "Suppose A1 is a number.\nThen B1, C1, D1 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose B1 is a number.\nThen C1, D1 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 18
    { hint: "Suppose C3 is a number.\nThen D3, D4, E4, F4, D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[14,2]] },
    // 19
    { hint: "Suppose C1 is a number.\nThen D1 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 20
    { hint: "Suppose D4 is a number.\nThen D3, E4, F4, D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[21,2]] },
    // 21
    { hint: "Suppose F4 is a number.\nThen D3, E4, D5 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be an empty cell.",
      set: [[23,2]] },
    // 22
    { hint: "Suppose D5 is a number.\nThen D3, E4 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an empty cell.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose E5 is a number.\nThen D3 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[28,2]] },
    // 24
    { hint: "Suppose F5 is a number.\nThen D6 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 25
    { hint: "This region needs its number, and only this cell is left.",
      set: [[33,1]] },
    // 26
    { hint: "No simple step is left. A number goes here.",
      set: [[4,1]] },
    // 27
    { hint: "This region already has its number.",
      set: [[5,2]] },
    // 28
    { hint: "Suppose D1 is a number.\nThen C2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 29
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 30
    { hint: "Suppose D2 is a number.\nThen E2, F2, E3 and F3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an empty cell.",
      set: [[9,2]] },
    // 31
    { hint: "Suppose E2 is a number.\nThen F2, E3 and F3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[10,2]] },
    // 32
    { hint: "Suppose F2 is a number.\nThen E3 and F3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be an empty cell.",
      set: [[11,2]] },
    // 33
    { hint: "Suppose E3 is a number.\nThen F3 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an empty cell.",
      set: [[16,2]] },
    // 34
    { hint: "This region needs its number, and only this cell is left.",
      set: [[17,1]] },
    // 35
    { hint: "Suppose D3 is an empty cell.\nThen E4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a number.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
