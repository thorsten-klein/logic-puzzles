// Hanare, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDYwNjA2MDMwMDA3MDYwNjA2MDMwNzA3MDkwNDA4MDgwODAyMDkwNDA0MDEwMTAyMDUwNTA1MDEwMjAyMDUwNTAxMDEwMTAyIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose F1 is a number.\nThen E2 and F2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose E2 is a number.\nThen F2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[10,2]] },
    // 4
    { hint: "This region needs its number, and only this cell is left.",
      set: [[11,1]] },
    // 5
    { hint: "Suppose D1 is an empty cell.\nThen D2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a number.",
      set: [[3,1]] },
    // 6
    { hint: "This region already has its number.",
      set: [[9,2]] },
    // 7
    { hint: "Suppose D3 is a number.\nThen C3 and E3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose F3 is a number.\nThen F4, E5, F5 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an empty cell.",
      set: [[17,2]] },
    // 9
    { hint: "Suppose F5 is a number.\nThen F4, E5 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 10
    { hint: "Suppose F6 is a number.\nThen F4 and E5 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be an empty cell.",
      set: [[35,2]] },
    // 11
    { hint: "Suppose A1 is a number.\nThen B1, C1, A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 12
    { hint: "Suppose B1 is a number.\nThen C1, A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose C1 is a number.\nThen A2, B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose A2 is a number.\nThen B2 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose B2 is a number.\nThen C2 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[7,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[8,1]] },
    // 17
    { hint: "Suppose C3 is a number.\nThen E3 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[14,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[16,1]] },
    // 19
    { hint: "Suppose B3 is a number.\nThen B4 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose A3 is a number.\nThen A4 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[12,2]] },
    // 21
    { hint: "This region needs its number, and only this cell is left.",
      set: [[18,1]] },
    // 22
    { hint: "Suppose B4 is an empty cell.\nThen C4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a number.",
      set: [[19,1]] },
    // 23
    { hint: "This region already has its number.",
      set: [[20,2]] },
    // 24
    { hint: "Suppose A5 is a number.\nThen B5, C5, A6 and B6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose B5 is a number.\nThen C5, A6 and B6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an empty cell.",
      set: [[25,2]] },
    // 26
    { hint: "Suppose C5 is a number.\nThen A6 and B6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be an empty cell.",
      set: [[26,2]] },
    // 27
    { hint: "Suppose A6 is a number.\nThen B6 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an empty cell.",
      set: [[30,2]] },
    // 28
    { hint: "This region needs its number, and only this cell is left.",
      set: [[31,1]] },
    // 29
    { hint: "Suppose D4 is a number.\nThen E4, D5, C6, D6 and E6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[21,2]] },
    // 30
    { hint: "Suppose E4 is a number.\nThen D5, C6, D6 and E6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be an empty cell.",
      set: [[22,2]] },
    // 31
    { hint: "Suppose F4 is a number.\nThen E5 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be an empty cell.",
      set: [[23,2]] },
    // 32
    { hint: "This region needs its number, and only this cell is left.",
      set: [[28,1]] },
    // 33
    { hint: "Suppose C6 is a number.\nThen D5, D6 and E6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be an empty cell.",
      set: [[32,2]] },
    // 34
    { hint: "Suppose D6 is a number.\nThen D5 and E6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be an empty cell.",
      set: [[33,2]] },
    // 35
    { hint: "Suppose D5 is an empty cell.\nThen E6 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a number.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
