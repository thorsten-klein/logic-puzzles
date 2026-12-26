// Futoshiki, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo4LCJoIjoiLi4uLj4uLi4uLj4-PC4uLj4uLi4-Li4uLi4uLi4uPi48Li4-Li4uLj4-Li48Li4uLi48Li4uPC4iLCJ2IjoiLnZ2Li4udi4udi5eLl52Li4uLl4uXi4udnYuLi4uLnZeLl4udi4uLl4uLi4uLi4uXl4uXi4uLl4iLCJnIjoiMjczMTAwODAwMDI0MDEwMDAwMDAwMDAxMzA0NzA2MDUwMDAwMDA0MjAwMDAwNzAzMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 2
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[32,1]] },
    // 3
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[25,8]] },
    // 4
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[37,8]] },
    // 5
    { hint: "Row 7 still needs a 8. By row and column alone it could go in cells A7, C7, D7, E7 or H7. Using the signs, cells A7, C7, D7 and H7 drop out. So it must go here.",
      set: [[52,8]] },
    // 6
    { hint: "Row 8 still needs a 1. By row and column alone it could go in cells B8, C8, E8 or G8. Using the signs, cells B8, C8 and G8 drop out. So it must go here.",
      set: [[60,1]] },
    // 7
    { hint: "Row 4 has 3, 4, 5, 6, 7, 8. Column E has 1, 3, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[28,2]] },
    // 8
    { hint: "Row 4 has 2, 3, 4, 5, 6, 7, 8. Column G has 4, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[30,1]] },
    // 9
    { hint: "Row 6 still needs a 1. By row and column alone it could go in cells B6 or C6. Using the signs, cells C6 drop out. So it must go here.",
      set: [[41,1]] },
    // 10
    { hint: "Row 7 still needs a 1, and this is the only cell where it can go.",
      set: [[50,1]] },
    // 11
    { hint: "Row 6 still needs a 2. By row and column alone it could go in cells D6 or G6. Using the signs, cells G6 drop out. So it must go here.",
      set: [[43,2]] },
    // 12
    { hint: "Row 6 still needs a 8. By row and column alone it could go in cells A6 or C6. Using the signs, cells A6 drop out. So it must go here.",
      set: [[42,8]] },
    // 13
    { hint: "Row 3 still needs a 8. By row and column alone it could go in cells A3 or D3. Using the signs, cells D3 drop out. So it must go here.",
      set: [[16,8]] },
    // 14
    { hint: "Row 2 still needs a 8, and this is the only cell where it can go.",
      set: [[15,8]] },
    // 15
    { hint: "Row 8 still needs a 8, and this is the only cell where it can go.",
      set: [[59,8]] },
    // 16
    { hint: "Row 7 still needs a 7. By row and column alone it could go in cells A7, G7 or H7. Using the signs, cells A7 and H7 drop out. So it must go here.",
      set: [[54,7]] },
    // 17
    { hint: "Row 2 still needs a 7, and this is the only cell where it can go.",
      set: [[8,7]] },
    // 18
    { hint: "Column H still needs a 7, and this is the only cell where it can go.",
      set: [[63,7]] },
    // 19
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[48,5]] },
    // 20
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[40,4]] },
    // 21
    { hint: "Row 8 has 1, 7, 8. Column A has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[56,6]] },
    // 22
    { hint: "Row 8 has 1, 6, 7, 8. Column C has 1, 2, 3, 4, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[58,5]] },
    // 23
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[61,2]] },
    // 24
    { hint: "Row 8 has 1, 2, 5, 6, 7, 8. Column G has 1, 4, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[62,3]] },
    // 25
    { hint: "Row 8 has 1, 2, 3, 5, 6, 7, 8. Column B has 1, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[57,4]] },
    // 26
    { hint: "Row 7 still needs a 2, and this is the only cell where it can go.",
      set: [[49,2]] },
    // 27
    { hint: "Row 3 still needs a 2, and this is the only cell where it can go.",
      set: [[22,2]] },
    // 28
    { hint: "Column E still needs a 4. By row and column alone it could go in cells E1 or E3. Using the signs, cells E1 drop out. So it must go here.",
      set: [[20,4]] },
    // 29
    { hint: "Row 3 still needs a 7, and this is the only cell where it can go.",
      set: [[18,7]] },
    // 30
    { hint: "Row 5 has 1, 2, 4, 8. Column C has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[34,6]] },
    // 31
    { hint: "Row 5 still needs a 7, and this is the only cell where it can go.",
      set: [[36,7]] },
    // 32
    { hint: "Row 3 still needs a 6. By row and column alone it could go in cells B3 or D3. Using the signs, cells B3 drop out. So it must go here.",
      set: [[19,6]] },
    // 33
    { hint: "Row 7 has 1, 2, 5, 7, 8. Column D has 1, 2, 4, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[51,3]] },
    // 34
    { hint: "Row 5 has 1, 2, 4, 6, 7, 8. Column D has 1, 2, 3, 4, 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[35,5]] },
    // 35
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7, 8. Column B has 1, 2, 4, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[33,3]] },
    // 36
    { hint: "Row 3 has 1, 2, 4, 6, 7, 8. Column B has 1, 2, 3, 4, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[17,5]] },
    // 37
    { hint: "Row 2 has 1, 2, 3, 4, 7, 8. Column B has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[9,6]] },
    // 38
    { hint: "Row 2 has 1, 2, 3, 4, 6, 7, 8. Column G has 1, 2, 3, 4, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[14,5]] },
    // 39
    { hint: "Row 3 has 1, 2, 4, 5, 6, 7, 8. Column F has 1, 2, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[21,3]] },
    // 40
    { hint: "Row 6 has 1, 2, 3, 4, 7, 8. Column G has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[46,6]] },
    // 41
    { hint: "Row 6 has 1, 2, 3, 4, 6, 7, 8. Column E has 1, 2, 3, 4, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[44,5]] },
    // 42
    { hint: "Row 1 has 1, 2, 3, 7, 8. Column E has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[4,6]] },
    // 43
    { hint: "Row 1 has 1, 2, 3, 6, 7, 8. Column H has 1, 2, 3, 5, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[7,4]] },
    // 44
    { hint: "Row 1 has 1, 2, 3, 4, 6, 7, 8. Column F has 1, 2, 3, 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[5,5]] },
    // 45
    { hint: "Row 7 has 1, 2, 3, 5, 7, 8. Column F has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[53,4]] },
    // 46
    { hint: "Row 7 has 1, 2, 3, 4, 5, 7, 8. Column H has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[55,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
