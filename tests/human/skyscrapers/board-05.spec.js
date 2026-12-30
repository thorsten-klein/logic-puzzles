// Skyscrapers, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjcsImMiOiI0MDQxMDAwMDAwNDQ0MTMwNDAwMTAwMDAwMDAwIiwiZyI6IjEwMDAwMDAwMzAwMDAwMDAwMDAxMjAwNzA0MDAwMDAwMDAwMDAwMTAwMDQwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 7 fits here. Look at the view clue for column D (top 1): with the numbers its row and column already hold, no other number works.",
      set: [[3,7]] },
    // 2
    { hint: "Only 7 fits here. Look at the view clue for column F (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[12,7]] },
    // 3
    { hint: "Only 7 fits here. Look at the view clue for column E (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[18,7]] },
    // 4
    { hint: "Only 7 fits here. Look at the view clue for column G (bottom 1): with the numbers its row and column already hold, no other number works.",
      set: [[48,7]] },
    // 5
    { hint: "Only 3 fits here. Look at the view clue for row 3 (left 4): with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 6
    { hint: "Only 5 fits here. Look at the view clue for column A (top 4): with the numbers its row and column already hold, no other number works.",
      set: [[7,5]] },
    // 7
    { hint: "Only 4 fits here. Look at the view clue for column C (top 4): with the numbers its row and column already hold, no other number works.",
      set: [[9,4]] },
    // 8
    { hint: "Only 6 fits here. Look at the view clue for row 3 (left 4): with the numbers its row and column already hold, no other number works.",
      set: [[16,6]] },
    // 9
    { hint: "Only 7 fits here. Look at the view clue for row 6 (left 1): with the numbers its row and column already hold, no other number works.",
      set: [[35,7]] },
    // 10
    { hint: "Row 5 still needs a 7, and this is the only cell where it can go.",
      set: [[29,7]] },
    // 11
    { hint: "Row 7 still needs a 6. By row and column alone it could go in cells B7, D7, E7 or F7. Using the view clues for column D (bottom 4), column E (bottom 4) and column F (bottom 4), cells D7, E7 and F7 drop out. So it must go here.",
      set: [[43,6]] },
    // 12
    { hint: "Column B still needs a 1, and this is the only cell where it can go.",
      set: [[22,1]] },
    // 13
    { hint: "Column B still needs a 2. By row and column alone it could go in cells B1 or B6. Using the view clue for row 1 (left 3), cells B1 drop out. So it must go here.",
      set: [[36,2]] },
    // 14
    { hint: "Row 6 still needs a 6. By row and column alone it could go in cells E6, F6 or G6. Using the view clues for column E (bottom 4) and column F (bottom 4), cells E6 and F6 drop out. So it must go here.",
      set: [[41,6]] },
    // 15
    { hint: "Row 2 has 3, 4, 5, 7. Column G has 2, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[13,1]] },
    // 16
    { hint: "Row 6 still needs a 4, and this is the only cell where it can go.",
      set: [[40,4]] },
    // 17
    { hint: "Row 7 still needs a 5. By row and column alone it could go in cells C7, D7, E7 or F7. Using the view clues for column D (bottom 4), column E (bottom 4) and column F (bottom 4), cells D7, E7 and F7 drop out. So it must go here.",
      set: [[44,5]] },
    // 18
    { hint: "Row 6 has 1, 2, 4, 6, 7. Column C has 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[37,3]] },
    // 19
    { hint: "Row 1 has 1, 7. Column C has 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[2,2]] },
    // 20
    { hint: "Row 5 has 7. Column C has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[30,1]] },
    // 21
    { hint: "Row 6 has 1, 2, 3, 4, 6, 7. Column E has 4, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[39,5]] },
    // 22
    { hint: "Row 7 still needs a 1, and this is the only cell where it can go.",
      set: [[46,1]] },
    // 23
    { hint: "Only 3 fits here. Look at the view clue for column E (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[4,3]] },
    // 24
    { hint: "Row 1 still needs a 6, and this is the only cell where it can go.",
      set: [[5,6]] },
    // 25
    { hint: "Only 2 fits here. Look at the view clue for column E (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[11,2]] },
    // 26
    { hint: "Row 2 has 1, 2, 3, 4, 5, 7. Column D has 1, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[10,6]] },
    // 27
    { hint: "Row 5 has 1, 7. Column E has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[32,6]] },
    // 28
    { hint: "Row 5 has 1, 6, 7. Column A has 1, 3, 4, 5, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[28,2]] },
    // 29
    { hint: "Row 4 has 1, 4, 7. Column A has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[21,6]] },
    // 30
    { hint: "Only 4 fits here. Look at the view clue for column D (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[17,4]] },
    // 31
    { hint: "Row 3 has 1, 2, 3, 4, 6, 7. Column B has 1, 2, 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[15,5]] },
    // 32
    { hint: "Row 1 has 1, 2, 3, 6, 7. Column B has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[1,4]] },
    // 33
    { hint: "Row 1 has 1, 2, 3, 4, 6, 7. Column G has 1, 2, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[6,5]] },
    // 34
    { hint: "Row 4 has 1, 4, 6, 7. Column G has 1, 2, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[27,3]] },
    // 35
    { hint: "Row 5 has 1, 2, 6, 7. Column G has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[34,4]] },
    // 36
    { hint: "Only 2 fits here. Look at the view clue for column D (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[24,2]] },
    // 37
    { hint: "Row 4 has 1, 2, 3, 4, 6, 7. Column F has 1, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[26,5]] },
    // 38
    { hint: "Row 5 has 1, 2, 4, 6, 7. Column F has 1, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[33,3]] },
    // 39
    { hint: "Row 5 has 1, 2, 3, 4, 6, 7. Column D has 1, 2, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[31,5]] },
    // 40
    { hint: "Row 7 has 1, 4, 5, 6, 7. Column D has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[45,3]] },
    // 41
    { hint: "Row 7 has 1, 3, 4, 5, 6, 7. Column F has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[47,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
