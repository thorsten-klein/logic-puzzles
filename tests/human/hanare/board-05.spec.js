// Hanare, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hanare', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFuYXJlIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDMwMzA0MDQwNjA2MDMwMzA0MDQwODA4MDMwMzAxMDEwODAyMDMwMDAxMDEwODAyMDkwOTA3MDIwMjAyMDkwNTA1MDUwMjAyIn19',
  steps: [
    // 1
    { hint: "This region needs its number, and only this cell is left.",
      set: [[19,1]] },
    // 2
    { hint: "This region needs its number, and only this cell is left.",
      set: [[26,1]] },
    // 3
    { hint: "Suppose B5 is a number.\nThen A5 and A6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an empty cell.",
      set: [[25,2]] },
    // 4
    { hint: "Suppose C6 is a number.\nThen B6 and D6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be an empty cell.",
      set: [[32,2]] },
    // 5
    { hint: "Suppose C3 is a number.\nThen D3, C4 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[14,2]] },
    // 6
    { hint: "Suppose C4 is a number.\nThen D3 and D4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[20,2]] },
    // 7
    { hint: "Suppose D3 is an empty cell.\nThen D4 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a number.",
      set: [[15,1]] },
    // 8
    { hint: "This region already has its number.",
      set: [[21,2]] },
    // 9
    { hint: "Suppose C1 is a number.\nThen D1, C2 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose D1 is a number.\nThen C2 and D2 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose C2 is an empty cell.\nThen D2 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a number.",
      set: [[8,1]] },
    // 12
    { hint: "This region already has its number.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose E2 is a number.\nThen F2, E3 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be an empty cell.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose F2 is a number.\nThen E3 and E4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be an empty cell.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose E3 is a number.\nThen E4 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an empty cell.",
      set: [[16,2]] },
    // 16
    { hint: "This region needs its number, and only this cell is left.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose E1 is a number.\nThen F1 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 18
    { hint: "This region needs its number, and only this cell is left.",
      set: [[5,1]] },
    // 19
    { hint: "Suppose B1 is a number.\nThen A1, A2, B2, A3, B3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 20
    { hint: "Suppose A2 is a number.\nThen A1, B2, A3, B3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[6,2]] },
    // 21
    { hint: "Suppose B2 is a number.\nThen A1, A3, B3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[7,2]] },
    // 22
    { hint: "Suppose B3 is a number.\nThen A1, A3 and A4 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[13,2]] },
    // 23
    { hint: "Suppose A4 is a number.\nThen A1 and A3 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[18,2]] },
    // 24
    { hint: "Suppose F3 is a number.\nThen F4, D5, E5, F5, E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an empty cell.",
      set: [[17,2]] },
    // 25
    { hint: "Suppose F4 is a number.\nThen D5, E5, F5, E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be an empty cell.",
      set: [[23,2]] },
    // 26
    { hint: "Suppose D5 is a number.\nThen E5, F5, E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be an empty cell.",
      set: [[27,2]] },
    // 27
    { hint: "Suppose B6 is an empty cell.\nThen D6 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a number.",
      set: [[31,1]] },
    // 28
    { hint: "This region already has its number.",
      set: [[33,2]] },
    // 29
    { hint: "Suppose A5 is an empty cell.\nThen A6 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a number.",
      set: [[24,1]] },
    // 30
    { hint: "This region already has its number.",
      set: [[30,2]] },
    // 31
    { hint: "Suppose A1 is an empty cell.\nThen A3 is a number, since this region needs its number, and only this cell is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a number.",
      set: [[0,1]] },
    // 32
    { hint: "This region already has its number.",
      set: [[12,2]] },
    // 33
    { hint: "Suppose E5 is a number.\nThen F5, E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[28,2]] },
    // 34
    { hint: "Suppose F5 is a number.\nThen E6 and F6 are empty cells, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 35
    { hint: "Suppose E6 is a number.\nThen F6 is an empty cell, since this region already has its number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an empty cell.",
      set: [[34,2]] },
    // 36
    { hint: "This region needs its number, and only this cell is left.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
