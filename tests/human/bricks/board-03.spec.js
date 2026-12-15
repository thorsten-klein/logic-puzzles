// Bricks, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo2LCJnIjoiMiwwLDAsMSwwLDAsMCwwLDQsMCwwLDEsMCwwLDAsNCwwLDMsMCwwLDEsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDYsMCwwLDAiLCJ4IjoiMTAwMTAwMDEwMDEwMDEwMTAwMDEwMDEwMTAwMTAwMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Column C still needs a 3, and this is the only cell where it can go.",
      set: [[2,3]] },
    // 2
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[1,5]] },
    // 3
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 4
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[31,1]] },
    // 5
    { hint: "Row 5 still needs a 1, and this is the only cell where it can go.",
      set: [[24,1]] },
    // 6
    { hint: "Row 3 still needs a 1, and this is the only cell where it can go.",
      set: [[16,1]] },
    // 7
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[14,5]] },
    // 8
    { hint: "Row 3 has 1, 3, 4, 5. Column A has 1, 2. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[12,6]] },
    // 9
    { hint: "Row 2 has 1, 3, 4. Column A has 1, 2, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[6,5]] },
    // 10
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column B has 1, 3, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[13,2]] },
    // 11
    { hint: "Row 5 has 1, 3. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[26,2]] },
    // 12
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[27,6]] },
    // 13
    { hint: "Row 2 has 1, 3, 4, 5. Column D has 1, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[9,2]] },
    // 14
    { hint: "Row 2 has 1, 2, 3, 4, 5. Column E has 1, 3. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[10,6]] },
    // 15
    { hint: "Row 1 has 1, 2, 3, 5. Column E has 1, 3, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[4,4]] },
    // 16
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column F has 1, 3. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[5,6]] },
    // 17
    { hint: "Row 5 has 1, 2, 3, 6. Column B has 1, 2, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[25,4]] },
    // 18
    { hint: "Row 4 has 1. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[19,6]] },
    // 19
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column F has 1, 3, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[29,5]] },
    // 20
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[22,5]] },
    // 21
    { hint: "Row 4 has 1, 5, 6. Column D has 1, 2, 4, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[21,3]] },
    // 22
    { hint: "Row 4 has 1, 3, 5, 6. Column A has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[18,4]] },
    // 23
    { hint: "Row 4 has 1, 3, 4, 5, 6. Column F has 1, 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[23,2]] },
    // 24
    { hint: "Row 6 has 1, 6. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[30,3]] },
    // 25
    { hint: "Row 6 has 1, 3, 6. Column D has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[33,5]] },
    // 26
    { hint: "Row 6 has 1, 3, 5, 6. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[34,2]] },
    // 27
    { hint: "Row 6 has 1, 2, 3, 5, 6. Column F has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[35,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
