// Star Battle, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjYsImsiOjEsImciOiIzMzAwMDAzMzAwMDIzMzMwNDQzMzM0NDQzMzE0NDQ1MTE0NDQifX0',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[11,1]] },
    // 2
    { hint: "Row 2 already has one star. No more stars go there.",
      set: [[6,2],[7,2],[8,2],[9,2],[10,2]] },
    // 3
    { hint: "Column 6 already has one star. No more stars go there.",
      set: [[5,2],[17,2],[23,2],[29,2],[35,2]] },
    // 4
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[30,1]] },
    // 5
    { hint: "Column 1 already has one star. No more stars go there.",
      set: [[0,2],[12,2],[18,2],[24,2]] },
    // 6
    { hint: "Row 6 already has one star. No more stars go there.",
      set: [[31,2],[32,2],[33,2],[34,2]] },
    // 7
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[26,1]] },
    // 8
    { hint: "Column 3 already has one star. No more stars go there.",
      set: [[2,2],[14,2],[20,2]] },
    // 9
    { hint: "Row 5 already has one star. No more stars go there.",
      set: [[25,2],[27,2],[28,2]] },
    // 10
    { hint: "Stars may not touch, not even at a corner.",
      set: [[4,2]] },
    // 11
    { hint: "Stars may not touch, not even at a corner.",
      set: [[16,2]] },
    // 12
    { hint: "Column 5 still needs stars, and only these cells are left.",
      set: [[22,1]] },
    // 13
    { hint: "Row 4 already has one star. No more stars go there.",
      set: [[19,2],[21,2]] },
    // 14
    { hint: "Stars may not touch, not even at a corner.",
      set: [[15,2]] },
    // 15
    { hint: "Row 3 still needs stars, and only these cells are left.",
      set: [[13,1]] },
    // 16
    { hint: "Column 2 already has one star. No more stars go there.",
      set: [[1,2]] },
    // 17
    { hint: "Row 1 still needs stars, and only these cells are left.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
