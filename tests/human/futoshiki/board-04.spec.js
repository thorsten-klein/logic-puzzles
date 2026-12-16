// Futoshiki, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo3LCJoIjoiPC4-Pj4-Lj4uLj48Pj48Li4uLi4uLj4-PC4uLi4uPi4uLi4uLi4uPi4-IiwidiI6Ii4uLi52Li4uLi52Ll4uLi4uLi5eLnYuLnYuLi4uXi4uLi4uLl52Li4uLiIsImciOiIwMzc2NTQwMDAwMDMyMDAwMDUwMDA0MDAwNzAwMDQwMDAxMDA1MDAyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Row 5 has 1, 4. Column E has 2, 3, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[32,6]] },
    // 2
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,7]] },
    // 3
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,6]] },
    // 4
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,2]] },
    // 5
    { hint: "Row 4 has 4, 7. Column B has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[22,1]] },
    // 6
    { hint: "Row 7 has nothing yet. Column B has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[43,7]] },
    // 7
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[16,1]] },
    // 8
    { hint: "Row 3 has 1, 2, 5. Column E has 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[18,4]] },
    // 9
    { hint: "Row 7 has 7. Column E has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[46,1]] },
    // 10
    { hint: "Column D still needs a 1, and this is the only cell where it can go.",
      set: [[38,1]] },
    // 11
    { hint: "Column D still needs a 4, and this is the only cell where it can go.",
      set: [[45,4]] },
    // 12
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,3]] },
    // 13
    { hint: "Column F still needs a 7, and this is the only cell where it can go.",
      set: [[40,7]] },
    // 14
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[24,3]] },
    // 15
    { hint: "Row 5 has 1, 4, 6. Column D has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[31,2]] },
    // 16
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 17
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column C has 1, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[30,5]] },
    // 18
    { hint: "Row 2 has 2, 3, 6, 7. Column C has 1, 5, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[9,4]] },
    // 19
    { hint: "Row 5 has 1, 2, 3, 4, 5, 6. Column G has nothing yet. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[34,7]] },
    // 20
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column G has 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[20,6]] },
    // 21
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6. Column A has 3, 4. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[14,7]] },
    // 22
    { hint: "Row 6 has 1, 2, 5, 7. Column A has 3, 4, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[35,6]] },
    // 23
    { hint: "Row 6 has 1, 2, 5, 6, 7. Column C has 1, 4, 5, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[37,3]] },
    // 24
    { hint: "Row 6 has 1, 2, 3, 5, 6, 7. Column G has 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[41,4]] },
    // 25
    { hint: "Row 7 still needs a 3, and this is the only cell where it can go.",
      set: [[48,3]] },
    // 26
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[13,5]] },
    // 27
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7. Column A has 3, 4, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[7,1]] },
    // 28
    { hint: "Row 1 has 3, 4, 5, 6, 7. Column A has 1, 3, 4, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[0,2]] },
    // 29
    { hint: "Row 1 has 2, 3, 4, 5, 6, 7. Column G has 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[6,1]] },
    // 30
    { hint: "Row 4 has 1, 3, 4, 7. Column G has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[27,2]] },
    // 31
    { hint: "Row 4 has 1, 2, 3, 4, 7. Column C has 1, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[23,6]] },
    // 32
    { hint: "Row 4 has 1, 2, 3, 4, 6, 7. Column F has 1, 2, 3, 4, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[26,5]] },
    // 33
    { hint: "Row 7 has 1, 3, 4, 7. Column A has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[42,5]] },
    // 34
    { hint: "Row 7 has 1, 3, 4, 5, 7. Column C has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[44,2]] },
    // 35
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
