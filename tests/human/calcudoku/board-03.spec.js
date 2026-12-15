// Calcudoku, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo2LCJjIjoiMGIwNzA3MDQwOTA1MGIwMTA0MDQwMzAzMGUwMTBkMGMwYzAzMGUwNjAwMGYwYzAzMDYwNjAwMDgwaDBhMDIwMjA4MDgwODBnIiwibyI6Iis3LC0yLC0xLCsxMywrMTEsPTUsKzE0LCs1LCsxMSw9Miw9NiwqNiwrMTQsPTEsLTEsPTQsPTIsPTQifX0',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 2
    { hint: "Only 5 fits here. Look at its 5 cage: with the numbers its row and column already hold, no other number works.",
      set: [[5,5]] },
    // 3
    { hint: "Only 1 fits here. Look at its 1 cage: with the numbers its row and column already hold, no other number works.",
      set: [[14,1]] },
    // 4
    { hint: "Only 1 fits here. Look at its 5+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 5
    { hint: "Only 4 fits here. Look at its 5+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[2,4]] },
    // 6
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[21,4]] },
    // 7
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[28,4]] },
    // 8
    { hint: "Only 6 fits here. Look at its 6 cage: with the numbers its row and column already hold, no other number works.",
      set: [[29,6]] },
    // 9
    { hint: "Only 6 fits here. Look at its 14+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[19,6]] },
    // 10
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[35,2]] },
    // 11
    { hint: "Only 5 fits here. Look at its 13+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[10,5]] },
    // 12
    { hint: "Only 5 fits here. Look at its 14+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 13
    { hint: "Only 6 fits here. Look at its 14+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[16,6]] },
    // 14
    { hint: "Only 3 fits here. Look at its 14+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[22,3]] },
    // 15
    { hint: "Row 4 has 3, 4, 6. Column F has 2, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[23,1]] },
    // 16
    { hint: "Row 6 has 2. Column E has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[34,1]] },
    // 17
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2 or D2. Using its 6× cage, cells D2 drop out. So it must go here.",
      set: [[6,1]] },
    // 18
    { hint: "Row 5 still needs a 1, and this is the only cell where it can go.",
      set: [[27,1]] },
    // 19
    { hint: "Column D still needs a 2, and this is the only cell where it can go.",
      set: [[9,2]] },
    // 20
    { hint: "Row 2 still needs a 6, and this is the only cell where it can go.",
      set: [[8,6]] },
    // 21
    { hint: "Only 6 fits here. Look at its 6× cage: with the numbers its row and column already hold, no other number works.",
      set: [[0,6]] },
    // 22
    { hint: "Row 1 has 1, 2, 4, 5, 6. Column D has 1, 2, 4, 5. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[3,3]] },
    // 23
    { hint: "Row 6 has 1, 2. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[33,6]] },
    // 24
    { hint: "Only 4 fits here. Look at its 2− cage: with the numbers its row and column already hold, no other number works.",
      set: [[7,4]] },
    // 25
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column F has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[11,3]] },
    // 26
    { hint: "Row 3 has 1, 5, 6. Column F has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[17,4]] },
    // 27
    { hint: "Row 6 still needs a 4, and this is the only cell where it can go.",
      set: [[30,4]] },
    // 28
    { hint: "Only 3 fits here. Look at its 1− cage: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 29
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column B has 1, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[13,2]] },
    // 30
    { hint: "Only 2 fits here. Look at its 1− cage: with the numbers its row and column already hold, no other number works.",
      set: [[18,2]] },
    // 31
    { hint: "Row 4 has 1, 2, 3, 4, 6. Column C has 1, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[20,5]] },
    // 32
    { hint: "Row 5 has 1, 4, 6. Column A has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[24,5]] },
    // 33
    { hint: "Row 5 has 1, 4, 5, 6. Column B has 1, 2, 4, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[25,3]] },
    // 34
    { hint: "Row 5 has 1, 3, 4, 5, 6. Column C has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[26,2]] },
    // 35
    { hint: "Row 6 has 1, 2, 4, 6. Column B has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[31,5]] },
    // 36
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column C has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[32,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
