// Sign In, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIrLisuLi4tLisrLi4uLi4uLS4tLS4rLi0uLi4uLi4uLi4uLi4uLi4uLi4iLCJ2IjoiLi4uLi0uLi4uLi4uLS4uLi4uLi4rKy4uLi4uLi4uListLSsuLi4uLi4rIn19fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[0,5]] },
    // 2
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,6]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[2,2]] },
    // 4
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 5
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,7]] },
    // 6
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,5]] },
    // 7
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,4]] },
    // 8
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,6]] },
    // 9
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 10
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,2]] },
    // 11
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,1]] },
    // 12
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,1]] },
    // 13
    { hint: "Row 1 has 1, 2, 3, 5, 6, 7. Column G has nothing yet. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[6,4]] },
    // 14
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 15
    { hint: "Row 2 has 1, 2, 3, 4, 5, 6. Column G has 4. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[13,7]] },
    // 16
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,3]] },
    // 17
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,2]] },
    // 18
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,5]] },
    // 19
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,3]] },
    // 20
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[23,1]] },
    // 21
    { hint: "Row 4 has 1, 2, 3. Column G has 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[27,6]] },
    // 22
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[24,4]] },
    // 23
    { hint: "Row 4 has 1, 2, 3, 4, 6. Column E has 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[25,5]] },
    // 24
    { hint: "Row 4 has 1, 2, 3, 4, 5, 6. Column F has 1, 2, 3. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[26,7]] },
    // 25
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[28,4]] },
    // 26
    { hint: "Row 3 still needs a 4, and this is the only cell where it can go.",
      set: [[15,4]] },
    // 27
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[29,7]] },
    // 28
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[32,2]] },
    // 29
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[31,6]] },
    // 30
    { hint: "Row 5 has 2, 4, 6, 7. Column F has 1, 2, 3, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[33,5]] },
    // 31
    { hint: "Row 5 has 2, 4, 5, 6, 7. Column C has 1, 2, 4. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[30,3]] },
    // 32
    { hint: "Row 5 has 2, 3, 4, 5, 6, 7. Column G has 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[34,1]] },
    // 33
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[38,7]] },
    // 34
    { hint: "Row 3 has 2, 3, 4, 5. Column D has 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[17,1]] },
    // 35
    { hint: "Row 7 has nothing yet. Column D has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[45,2]] },
    // 36
    { hint: "Row 7 has 2. Column G has 1, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[48,3]] },
    // 37
    { hint: "Row 6 has 7. Column G has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[41,2]] },
    // 38
    { hint: "Row 7 has 2, 3. Column B has 1, 2, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[43,5]] },
    // 39
    { hint: "Row 6 has 2, 7. Column B has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[36,3]] },
    // 40
    { hint: "Row 6 still needs a 5, and this is the only cell where it can go.",
      set: [[37,5]] },
    // 41
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[39,1]] },
    // 42
    { hint: "Row 6 has 1, 2, 3, 5, 7. Column A has 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[35,6]] },
    // 43
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column A has 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[14,7]] },
    // 44
    { hint: "Row 3 has 1, 2, 3, 4, 5, 7. Column C has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[16,6]] },
    // 45
    { hint: "Row 6 has 1, 2, 3, 5, 6, 7. Column F has 1, 2, 3, 5, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[40,4]] },
    // 46
    { hint: "Row 7 has 2, 3, 5. Column A has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[42,1]] },
    // 47
    { hint: "Row 7 has 1, 2, 3, 5. Column C has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[44,7]] },
    // 48
    { hint: "Row 7 has 1, 2, 3, 5, 7. Column E has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[46,4]] },
    // 49
    { hint: "Row 7 has 1, 2, 3, 4, 5, 7. Column F has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[47,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
