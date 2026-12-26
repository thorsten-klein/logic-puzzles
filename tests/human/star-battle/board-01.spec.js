// Star Battle, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('star-battle', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3Rhci1iYXR0bGUiLCJkIjp7Im4iOjUsImsiOjEsImciOiIwMDAxMjAwMDAyMDAwMDI0MzMzMzQ0NDMzIn19',
  steps: [
    // 1
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[3,1]] },
    // 2
    { hint: "Row 1 already has one star. No more stars go there.",
      set: [[0,2],[1,2],[2,2],[4,2]] },
    // 3
    { hint: "Column 4 already has one star. No more stars go there.",
      set: [[8,2],[13,2],[18,2],[23,2]] },
    // 4
    { hint: "Stars may not touch, not even at a corner.",
      set: [[7,2]] },
    // 5
    { hint: "Stars may not touch, not even at a corner.",
      set: [[9,2]] },
    // 6
    { hint: "This region still needs stars, and only these cells are left.",
      set: [[14,1]] },
    // 7
    { hint: "Row 3 already has one star. No more stars go there.",
      set: [[10,2],[11,2],[12,2]] },
    // 8
    { hint: "Column 5 already has one star. No more stars go there.",
      set: [[19,2],[24,2]] },
    // 9
    { hint: "Suppose A4 is a star.\nThen B4 and C4 are empty cells, since row 4 already has one star. No more stars go there.\nNow a rule is broken at B4, C4, D4, E4, D5 and E5: This region still needs stars, and only these cells are left. So A4 is an empty cell.",
      set: [[15,2]] },
    // 10
    { hint: "Suppose B4 is a star.\nThen C4, B5 and C5 are empty cells, since stars may not touch, not even at a corner.\nNow a rule is broken at C1, C2, C3, C4 and C5: Column 3 still needs stars, and only these cells are left. So B4 is an empty cell.",
      set: [[16,2]] },
    // 11
    { hint: "Row 4 still needs stars, and only these cells are left.",
      set: [[17,1]] },
    // 12
    { hint: "Column 3 already has one star. No more stars go there.",
      set: [[22,2]] },
    // 13
    { hint: "Stars may not touch, not even at a corner.",
      set: [[21,2]] },
    // 14
    { hint: "Column 2 still needs stars, and only these cells are left.",
      set: [[6,1]] },
    // 15
    { hint: "Row 2 already has one star. No more stars go there.",
      set: [[5,2]] },
    // 16
    { hint: "Column 1 still needs stars, and only these cells are left.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
