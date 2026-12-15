// Bricks, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo2LCJnIjoiNiwwLDAsMywwLDAsNSwxLDAsMCw0LDAsMCwwLDAsNiwwLDAsMCwwLDUsMCwwLDAsMCwwLDAsMCw2LDQsMCwwLDAsMCwwLDAiLCJ4IjoiMTAxMDEwMDEwMDEwMDEwMTAwMDEwMTAwMTAwMTAwMTAwMTAwIn19',
  steps: [
    // 1
    { hint: "Row 2 has 1, 4, 5. Column D has 3, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[9,2]] },
    // 2
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[1,5]] },
    // 3
    { hint: "Row 1 still needs a 4, and this is the only cell where it can go.",
      set: [[2,4]] },
    // 4
    { hint: "Row 5 still needs a 5, and this is the only cell where it can go.",
      set: [[27,5]] },
    // 5
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[8,6]] },
    // 6
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column F has 4. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[11,3]] },
    // 7
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[4,1]] },
    // 8
    { hint: "Row 1 has 1, 3, 4, 5, 6. Column F has 3, 4. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[5,2]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[12,4]] },
    // 10
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[13,2]] },
    // 11
    { hint: "Row 5 has 4, 5, 6. Column B has 1, 2, 5. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[25,3]] },
    // 12
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[24,2]] },
    // 13
    { hint: "Row 5 has 2, 3, 4, 5, 6. Column C has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[26,1]] },
    // 14
    { hint: "Row 3 has 2, 4, 6. Column C has 1, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[14,3]] },
    // 15
    { hint: "Row 3 has 2, 3, 4, 6. Column E has 1, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[16,5]] },
    // 16
    { hint: "Row 3 has 2, 3, 4, 5, 6. Column F has 2, 3, 4. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 17
    { hint: "Row 4 has 5. Column F has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[23,6]] },
    // 18
    { hint: "Row 4 has 5, 6. Column B has 1, 2, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[19,4]] },
    // 19
    { hint: "Row 4 has 4, 5, 6. Column D has 2, 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[21,1]] },
    // 20
    { hint: "Row 4 has 1, 4, 5, 6. Column A has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[18,3]] },
    // 21
    { hint: "Row 4 has 1, 3, 4, 5, 6. Column E has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[22,2]] },
    // 22
    { hint: "Row 6 has nothing yet. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[30,1]] },
    // 23
    { hint: "Row 6 has 1. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[31,6]] },
    // 24
    { hint: "Row 6 has 1, 6. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[32,2]] },
    // 25
    { hint: "Row 6 has 1, 2, 6. Column D has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[33,4]] },
    // 26
    { hint: "Row 6 has 1, 2, 4, 6. Column E has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[34,3]] },
    // 27
    { hint: "Row 6 has 1, 2, 3, 4, 6. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[35,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
