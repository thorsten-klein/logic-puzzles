// Futoshiki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo2LCJoIjoiLi4uPi48LjwuLjwuLi4uLj48Li4-Li4uLj48Li4uIiwidiI6Ii4uLi52Xl4uLi4udi4uLi5eLi52Ll4uXi52Li4uLiIsImciOiIwMTAwMDUwMDAwMDAwNjQwMDAwMDAwMDIwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,6]] },
    // 2
    { hint: "Column C can not follow the rules with 2 or 3 at C1. So C1 is 6.",
      set: [[2,6]] },
    // 3
    { hint: "Column C can not follow the rules with 3 at C6. So C6 is 5.",
      set: [[32,5]] },
    // 4
    { hint: "Column E can not follow the rules with 2 at E1. So E1 is 3.",
      set: [[4,3]] },
    // 5
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 6
    { hint: "Row 1 has 1, 3, 4, 5, 6. Column A has nothing yet. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[0,2]] },
    // 7
    { hint: "Column E can not follow the rules with 1 or 2 at E3. So E3 is 5.",
      set: [[16,5]] },
    // 8
    { hint: "Row 3 still needs a 2, and this is the only cell where it can go.",
      set: [[15,2]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,1]] },
    // 10
    { hint: "Row 3 has 2, 4, 5, 6. Column A has 1, 2. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[12,3]] },
    // 11
    { hint: "Row 3 has 2, 3, 4, 5, 6. Column F has 2, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 12
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 13
    { hint: "Row 2 has 1, 2, 6. Column C has 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[8,3]] },
    // 14
    { hint: "Row 2 has 1, 2, 3, 6. Column D has 2, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[9,5]] },
    // 15
    { hint: "Row 2 has 1, 2, 3, 5, 6. Column B has 1, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[7,4]] },
    // 16
    { hint: "Row 4 has 2. Column C has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[20,1]] },
    // 17
    { hint: "Row 5 has nothing yet. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[26,2]] },
    // 18
    { hint: "Row 6 still needs a 2, and this is the only cell where it can go.",
      set: [[31,2]] },
    // 19
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,5]] },
    // 20
    { hint: "Row 5 has 2. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[25,3]] },
    // 21
    { hint: "Row 5 has 2, 3. Column F has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[29,4]] },
    // 22
    { hint: "Row 6 has 2, 5. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[35,3]] },
    // 23
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[21,3]] },
    // 24
    { hint: "Row 5 still needs a 5, and this is the only cell where it can go.",
      set: [[24,5]] },
    // 25
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,6]] },
    // 26
    { hint: "Row 4 has 1, 2, 3, 5, 6. Column A has 1, 2, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[18,4]] },
    // 27
    { hint: "Row 5 has 2, 3, 4, 5. Column E has 2, 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[28,1]] },
    // 28
    { hint: "Row 5 has 1, 2, 3, 4, 5. Column D has 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[27,6]] },
    // 29
    { hint: "Row 6 has 2, 3, 5. Column A has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[30,6]] },
    // 30
    { hint: "Row 6 has 2, 3, 5, 6. Column D has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[33,1]] },
    // 31
    { hint: "Row 6 has 1, 2, 3, 5, 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[34,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
