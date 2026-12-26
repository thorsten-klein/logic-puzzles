// Futoshiki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo2LCJoIjoiLjwuLjwuLj48Li48Pj4uPjw-Li4uLi4-Li4uLi4uIiwidiI6InYudi4uLnYuLi4udi4uLi4uLi4uLi4udi52dnYudiIsImciOiI2MTQwMjA0MDAwNTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells C2, D2 or F2. Using the signs, cells C2 and F2 drop out. So it must go here.",
      set: [[9,1]] },
    // 2
    { hint: "Row 3 still needs a 6. By row and column alone it could go in cells B3, C3, D3, E3 or F3. Using the signs, cells B3, D3, E3 and F3 drop out. So it must go here.",
      set: [[14,6]] },
    // 3
    { hint: "Row 4 still needs a 1. By row and column alone it could go in cells A4, C4, E4 or F4. Using the signs, cells A4, C4 and F4 drop out. So it must go here.",
      set: [[22,1]] },
    // 4
    { hint: "Row 4 still needs a 6. By row and column alone it could go in cells B4, D4 or F4. Using the signs, cells B4 and D4 drop out. So it must go here.",
      set: [[23,6]] },
    // 5
    { hint: "Row 2 still needs a 6, and this is the only cell where it can go.",
      set: [[7,6]] },
    // 6
    { hint: "Row 5 still needs a 1. By row and column alone it could go in cells A5, C5 or F5. Using the signs, cells C5 and F5 drop out. So it must go here.",
      set: [[24,1]] },
    // 7
    { hint: "Row 3 still needs a 1, and this is the only cell where it can go.",
      set: [[17,1]] },
    // 8
    { hint: "Row 6 still needs a 1, and this is the only cell where it can go.",
      set: [[32,1]] },
    // 9
    { hint: "Row 5 still needs a 2. By row and column alone it could go in cells B5, C5, D5 or F5. Using the signs, cells B5, D5 and F5 drop out. So it must go here.",
      set: [[26,2]] },
    // 10
    { hint: "Row 2 has 1, 4, 5, 6. Column C has 1, 2, 4, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[8,3]] },
    // 11
    { hint: "Row 2 has 1, 3, 4, 5, 6. Column F has 1, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[11,2]] },
    // 12
    { hint: "Row 4 has 1, 6. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[20,5]] },
    // 13
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,3]] },
    // 14
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,2]] },
    // 15
    { hint: "Row 6 has 1. Column A has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[30,5]] },
    // 16
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,2]] },
    // 17
    { hint: "Row 4 has 1, 2, 3, 5, 6. Column D has 1. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[21,4]] },
    // 18
    { hint: "Row 6 still needs a 2, and this is the only cell where it can go.",
      set: [[33,2]] },
    // 19
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[34,6]] },
    // 20
    { hint: "Row 5 still needs a 6, and this is the only cell where it can go.",
      set: [[27,6]] },
    // 21
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 22
    { hint: "Row 1 has 1, 2, 4, 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[3,3]] },
    // 23
    { hint: "Row 1 has 1, 2, 3, 4, 6. Column F has 1, 2, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[5,5]] },
    // 24
    { hint: "Row 5 still needs a 5, and this is the only cell where it can go.",
      set: [[25,5]] },
    // 25
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[29,4]] },
    // 26
    { hint: "Row 5 has 1, 2, 4, 5, 6. Column E has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[28,3]] },
    // 27
    { hint: "Row 3 has 1, 2, 5, 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[16,4]] },
    // 28
    { hint: "Row 3 has 1, 2, 4, 5, 6. Column B has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[13,3]] },
    // 29
    { hint: "Row 6 has 1, 2, 5, 6. Column B has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[31,4]] },
    // 30
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
