// Hanare, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDUwMzAzMDEwODA4MDUwNDAzMDgwODA4MDIwNDAwMDAwMDA5MDIwMjAwMDYwNjA5MDIwMjAyMDYwNzA3MDIwMjAyMDYwNzA3In19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose C1 is a number.\nThen B1 and C2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose E1 is a number.\nThen F1, D2, E2 and F2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose F1 is a number.\nThen D2, E2 and F2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose D2 is a number.\nThen E2 and F2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an empty cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose D3 is a number.\nThen C3, E3 and C4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[15,2]] },
    // 7
    { hint: "Suppose D5 is a number.\nThen D4, E4 and D6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an empty cell.",
      set: [[27,2]] },
    // 8
    { hint: "Suppose D6 is a number.\nThen D4 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be an empty cell.",
      set: [[33,2]] },
    // 9
    { hint: "No simple step is left. A number goes here.",
      set: [[0,1]] },
    // 10
    { hint: "This region already has its number.",
      set: [[6,2]] },
    // 11
    { hint: "Suppose B1 is an empty cell.\nThen C2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a number.",
      set: [[1,1]] },
    // 12
    { hint: "This region already has its number.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose B2 is an empty cell.\nThen B3 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a number.",
      set: [[7,1]] },
    // 14
    { hint: "This region already has its number.",
      set: [[13,2]] },
    // 15
    { hint: "Suppose E2 is an empty cell.\nThen F2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a number.",
      set: [[10,1]] },
    // 16
    { hint: "This region already has its number.",
      set: [[11,2]] },
    // 17
    { hint: "Suppose A3 is a number.\nThen A4, B4, A5, B5, C5, A6, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[12,2]] },
    // 18
    { hint: "Suppose A4 is a number.\nThen B4, A5, B5, C5, A6, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose B4 is a number.\nThen A5, B5, C5, A6, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[19,2]] },
    // 20
    { hint: "Suppose A5 is a number.\nThen B5, C5, A6, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose B5 is a number.\nThen C5, A6, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an empty cell.",
      set: [[25,2]] },
    // 22
    { hint: "Suppose A6 is a number.\nThen C5, B6 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an empty cell.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose B6 is a number.\nThen C5 and C6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be an empty cell.",
      set: [[31,2]] },
    // 24
    { hint: "No simple step is left. A number goes here.",
      set: [[16,1]] },
    // 25
    { hint: "This region already has its number.",
      set: [[14,2],[20,2]] },
    // 26
    { hint: "Suppose F3 is a number.\nThen F4 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an empty cell.",
      set: [[17,2]] },
    // 27
    { hint: "This region needs its number, and only this cell is left.",
      set: [[23,1]] },
    // 28
    { hint: "Suppose D4 is an empty cell.\nThen E4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a number.",
      set: [[21,1]] },
    // 29
    { hint: "This region already has its number.",
      set: [[22,2]] },
    // 30
    { hint: "Suppose E5 is a number.\nThen F5, E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[28,2]] },
    // 31
    { hint: "Suppose F5 is a number.\nThen E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 32
    { hint: "Suppose E6 is a number.\nThen F6 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an empty cell.",
      set: [[34,2]] },
    // 33
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
    // 34
    { hint: "Suppose C5 is an empty cell.\nThen C6 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a number.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
