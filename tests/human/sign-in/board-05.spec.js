// Sign In, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIuLS4uLi4uLS0uLi4uLS4uLisuKy4uLi4uLS4uLi0tLS4rKy4uLisuLi4iLCJ2IjoiLi0tLi4uLi4uLi0tKy4uLSsuLisuLi4uLS4uLS4rKy4tLi4tLi4rLi4uIn19fQ',
  steps: [
    // 1
    { hint: "Column C still needs a 7. By row and column alone it could go in cells C1, C2, C3, C4, C5, C6 or C7. Using the signs, cells C1, C2, C3, C5, C6 and C7 drop out. So it must go here.",
      set: [[23,7]] },
    // 2
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,7]] },
    // 3
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[16,6]] },
    // 4
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,6]] },
    // 5
    { hint: "Column B still needs a 1. By row and column alone it could go in cells B1, B2, B5, B6 or B7. Using the signs, cells B1, B2, B5 and B6 drop out. So it must go here.",
      set: [[43,1]] },
    // 6
    { hint: "Row 6 still needs a 1. By row and column alone it could go in cells A6, C6, D6, E6, F6 or G6. Using the signs, cells A6, C6, D6, E6 and F6 drop out. So it must go here.",
      set: [[41,1]] },
    // 7
    { hint: "Row 6 still needs a 2. By row and column alone it could go in cells A6, B6, C6, D6, E6 or F6. Using the signs, cells A6, B6, D6, E6 and F6 drop out. So it must go here.",
      set: [[37,2]] },
    // 8
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,5]] },
    // 9
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,4]] },
    // 10
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 11
    { hint: "Row 6 has 1, 2. Column B has 1, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[36,3]] },
    // 12
    { hint: "Row 5 has nothing yet. Column B has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[29,2]] },
    // 13
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 14
    { hint: "Row 7 has 1. Column C has 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[44,5]] },
    // 15
    { hint: "Row 5 has 2. Column C has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[30,1]] },
    // 16
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 17
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,1]] },
    // 18
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[17,1]] },
    // 19
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,2]] },
    // 20
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 21
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[26,3]] },
    // 22
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[27,5]] },
    // 23
    { hint: "Row 4 has 3, 5, 6, 7. Column D has 1, 2. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[24,4]] },
    // 24
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[25,1]] },
    // 25
    { hint: "Row 4 has 1, 3, 4, 5, 6, 7. Column A has nothing yet. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[21,2]] },
    // 26
    { hint: "Row 1 still needs a 1, and this is the only cell where it can go.",
      set: [[0,1]] },
    // 27
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[31,3]] },
    // 28
    { hint: "Row 1 still needs a 3, and this is the only cell where it can go.",
      set: [[4,3]] },
    // 29
    { hint: "Row 1 still needs a 2, and this is the only cell where it can go.",
      set: [[6,2]] },
    // 30
    { hint: "Row 7 still needs a 2, and this is the only cell where it can go.",
      set: [[46,2]] },
    // 31
    { hint: "Row 7 still needs a 3, and this is the only cell where it can go.",
      set: [[42,3]] },
    // 32
    { hint: "Column D still needs a 5, and this is the only cell where it can go.",
      set: [[38,5]] },
    // 33
    { hint: "Column F still needs a 5, and this is the only cell where it can go.",
      set: [[33,5]] },
    // 34
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[32,7]] },
    // 35
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[34,4]] },
    // 36
    { hint: "Row 5 has 1, 2, 3, 4, 5, 7. Column A has 1, 2, 3. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[28,6]] },
    // 37
    { hint: "Row 7 still needs a 4, and this is the only cell where it can go.",
      set: [[47,4]] },
    // 38
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,7]] },
    // 39
    { hint: "Row 2 has 1, 2, 3, 4, 7. Column G has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[13,6]] },
    // 40
    { hint: "Row 2 has 1, 2, 3, 4, 6, 7. Column E has 1, 2, 3, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[11,5]] },
    // 41
    { hint: "Row 3 has 1, 2, 3, 6, 7. Column E has 1, 2, 3, 5, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[18,4]] },
    // 42
    { hint: "Row 3 has 1, 2, 3, 4, 6, 7. Column A has 1, 2, 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[14,5]] },
    // 43
    { hint: "Row 6 has 1, 2, 3, 5. Column A has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[35,4]] },
    // 44
    { hint: "Row 6 has 1, 2, 3, 4, 5. Column E has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[39,6]] },
    // 45
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6. Column F has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[40,7]] },
    // 46
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column F has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[5,6]] },
    // 47
    { hint: "Row 1 has 1, 2, 3, 4, 5, 6. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[3,7]] },
    // 48
    { hint: "Row 7 has 1, 2, 3, 4, 5. Column D has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[45,6]] },
    // 49
    { hint: "Row 7 has 1, 2, 3, 4, 5, 6. Column G has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[48,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
