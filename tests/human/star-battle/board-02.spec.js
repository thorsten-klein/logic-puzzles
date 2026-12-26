// Star Battle, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjYsImsiOjEsImciOiIyMjIwMzMyMjIwMDAyMjIwMDAxMjU0MDAxNTU1MDAxMTU1MDAifX0',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[21,1]] },
    // 2
    { hint: "Row 4 already has one star. No more stars go there.",
      set: [[18,2],[19,2],[20,2],[22,2],[23,2]] },
    // 3
    { hint: "Column 4 already has one star. No more stars go there.",
      set: [[3,2],[9,2],[15,2],[27,2],[33,2]] },
    // 4
    { hint: "Stars may not touch, not even at a corner.",
      set: [[14,2]] },
    // 5
    { hint: "Stars may not touch, not even at a corner.",
      set: [[16,2]] },
    // 6
    { hint: "Stars may not touch, not even at a corner.",
      set: [[26,2]] },
    // 7
    { hint: "Stars may not touch, not even at a corner.",
      set: [[28,2]] },
    // 8
    { hint: "Suppose A1 is a star.\nThen B1, C1, E1 and F1 are empty cells, since row 1 already has one star. No more stars go there.\nNow a rule is broken at E1 and F1: This region still needs stars, and only these cells are left. So A1 is an empty cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose B1 is a star.\nThen C1, E1 and F1 are empty cells, since row 1 already has one star. No more stars go there.\nNow a rule is broken at E1 and F1: This region still needs stars, and only these cells are left. So B1 is an empty cell.",
      set: [[1,2]] },
    // 10
    { hint: "Suppose C1 is a star.\nThen E1 and F1 are empty cells, since row 1 already has one star. No more stars go there.\nNow a rule is broken at E1 and F1: This region still needs stars, and only these cells are left. So C1 is an empty cell.",
      set: [[2,2]] },
    // 11
    { hint: "Suppose E2 is a star.\nThen E1, F1 and F2 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A1, B1, C1, D1, E1 and F1: Row 1 still needs stars, and only these cells are left. So E2 is an empty cell.",
      set: [[10,2]] },
    // 12
    { hint: "Suppose F2 is a star.\nThen E1 and F1 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A1, B1, C1, D1, E1 and F1: Row 1 still needs stars, and only these cells are left. So F2 is an empty cell.",
      set: [[11,2]] },
    // 13
    { hint: "Suppose A3 is a star.\nThen A2, B2, C2 and B3 are empty cells, since this region already has one star. No more stars go there.\nNow a rule is broken at A2, B2, C2, D2, E2 and F2: Row 2 still needs stars, and only these cells are left. So A3 is an empty cell.",
      set: [[12,2]] },
    // 14
    { hint: "Suppose B3 is a star.\nThen A2, B2 and C2 are empty cells, since this region already has one star. No more stars go there.\nNow a rule is broken at A2, B2, C2, D2, E2 and F2: Row 2 still needs stars, and only these cells are left. So B3 is an empty cell.",
      set: [[13,2]] },
    // 15
    { hint: "Row 3 still needs stars, and only these cells are left.",
      set: [[17,1]] },
    // 16
    { hint: "Column 6 already has one star. No more stars go there.",
      set: [[5,2],[29,2],[35,2]] },
    // 17
    { hint: "Row 1 still needs stars, and only these cells are left.",
      set: [[4,1]] },
    // 18
    { hint: "Column 5 already has one star. No more stars go there.",
      set: [[34,2]] },
    // 19
    { hint: "Suppose B5 is a star.\nThen A5, A6 and B6 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at A4, A5, A6 and B6: This region still needs stars, and only these cells are left. So B5 is an empty cell.",
      set: [[25,2]] },
    // 20
    { hint: "Row 5 still needs stars, and only these cells are left.",
      set: [[24,1]] },
    // 21
    { hint: "Column 1 already has one star. No more stars go there.",
      set: [[6,2],[30,2]] },
    // 22
    { hint: "This region already has one star. No more stars go there.",
      set: [[31,2]] },
    // 23
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[7,1]] },
    // 24
    { hint: "Row 2 already has one star. No more stars go there.",
      set: [[8,2]] },
    // 25
    { hint: "Column 3 still needs stars, and only these cells are left.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
