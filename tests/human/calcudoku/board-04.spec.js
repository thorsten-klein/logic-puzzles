// Calcudoku, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo3LCJjIjoiMGEwbTA1MDUwNTBjMGMwYTBlMDYwMDAwMDgwODBhMGwwNjA3MGIwYjBpMGswZjBvMDcwaDBoMDQwMTBmMGYwOTA5MDkwNDAxMDEwbjBnMDIwMzAzMGQwZDBuMGcwMjAzMGoiLCJvIjoiKzksKjIxMCwrMTMsKzExLCsxMSwrMTIsKzExLCo0MiwqMjEsKzE0LCoxNSwrNSwvNiwtMiw9MiwrNiwvMiwrNiw9Miw9Myw9Miw9Nyw9NCwrNCw9NCJ9fQ',
  steps: [
    // 1
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 2
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[8,2]] },
    // 3
    { hint: "Only 7 fits here. Look at its 7 cage: with the numbers its row and column already hold, no other number works.",
      set: [[15,7]] },
    // 4
    { hint: "Only 6 fits here. Look at its 42× cage: with the numbers its row and column already hold, no other number works.",
      set: [[17,6]] },
    // 5
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[20,2]] },
    // 6
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[21,2]] },
    // 7
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[23,4]] },
    // 8
    { hint: "Only 6 fits here. Look at its 11+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[9,6]] },
    // 9
    { hint: "Only 5 fits here. Look at its 11+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[16,5]] },
    // 10
    { hint: "Only 7 fits here. Look at its 42× cage: with the numbers its row and column already hold, no other number works.",
      set: [[24,7]] },
    // 11
    { hint: "Only 2 fits here. Look at its 6+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[30,2]] },
    // 12
    { hint: "Only 3 fits here. Look at its 3 cage: with the numbers its row and column already hold, no other number works.",
      set: [[48,3]] },
    // 13
    { hint: "Only 3 fits here. Look at its 21× cage: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 14
    { hint: "Only 7 fits here. Look at its 21× cage: with the numbers its row and column already hold, no other number works.",
      set: [[13,7]] },
    // 15
    { hint: "Only 3 fits here. Look at its 4+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[37,3]] },
    // 16
    { hint: "Only 1 fits here. Look at its 4+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[44,1]] },
    // 17
    { hint: "Row 1 has 4. Column C has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[2,7]] },
    // 18
    { hint: "Row 1 still needs a 5. By row and column alone it could go in cells A1, D1, E1, F1 or G1. Using its 15× cage, cells D1, E1, F1 and G1 drop out. So it must go here.",
      set: [[0,5]] },
    // 19
    { hint: "Only 1 fits here. Look at its 15× cage: with the numbers its row and column already hold, no other number works.",
      set: [[7,1]] },
    // 20
    { hint: "Only 3 fits here. Look at its 15× cage: with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 21
    { hint: "Only 5 fits here. Look at its 210× cage: with the numbers its row and column already hold, no other number works.",
      set: [[36,5]] },
    // 22
    { hint: "Row 7 has 1, 3. Column B has 2, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[43,6]] },
    // 23
    { hint: "Only 6 fits here. Look at its 13+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[39,6]] },
    // 24
    { hint: "Column A still needs a 6, and this is the only cell where it can go.",
      set: [[28,6]] },
    // 25
    { hint: "Only 6 fits here. Look at its 11+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[27,6]] },
    // 26
    { hint: "Row 1 has 4, 5, 7. Column G has 2, 3, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[6,1]] },
    // 27
    { hint: "Row 6 has 3, 5, 6. Column G has 1, 2, 3, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[41,4]] },
    // 28
    { hint: "Row 5 has 2, 6. Column G has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[34,5]] },
    // 29
    { hint: "Row 6 has 3, 4, 5, 6. Column A has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[35,7]] },
    // 30
    { hint: "Row 7 has 1, 3, 6. Column A has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[42,4]] },
    // 31
    { hint: "Row 1 still needs a 6, and this is the only cell where it can go.",
      set: [[5,6]] },
    // 32
    { hint: "Only 1 fits here. Look at its 2÷ cage: with the numbers its row and column already hold, no other number works.",
      set: [[38,1]] },
    // 33
    { hint: "Row 6 has 1, 3, 4, 5, 6, 7. Column F has 3, 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[40,2]] },
    // 34
    { hint: "Only 2 fits here. Look at its 2÷ cage: with the numbers its row and column already hold, no other number works.",
      set: [[45,2]] },
    // 35
    { hint: "Row 1 has 1, 4, 5, 6, 7. Column D has 1, 2, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[3,3]] },
    // 36
    { hint: "Row 1 has 1, 3, 4, 5, 6, 7. Column E has 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[4,2]] },
    // 37
    { hint: "Row 5 has 2, 5, 6. Column D has 1, 2, 3, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[31,4]] },
    // 38
    { hint: "Row 2 has 1, 2, 3, 6, 7. Column D has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[10,5]] },
    // 39
    { hint: "Row 2 has 1, 2, 3, 5, 6, 7. Column E has 2, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[11,4]] },
    // 40
    { hint: "Row 3 has 2, 3, 5, 6, 7. Column E has 2, 4, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[18,1]] },
    // 41
    { hint: "Row 3 has 1, 2, 3, 5, 6, 7. Column F has 2, 3, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[19,4]] },
    // 42
    { hint: "Only 5 fits here. Look at its 6+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[25,5]] },
    // 43
    { hint: "Row 4 has 2, 4, 5, 6, 7. Column F has 2, 3, 4, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[26,1]] },
    // 44
    { hint: "Row 4 has 1, 2, 4, 5, 6, 7. Column B has 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[22,3]] },
    // 45
    { hint: "Row 5 has 2, 4, 5, 6. Column B has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[29,1]] },
    // 46
    { hint: "Row 5 has 1, 2, 4, 5, 6. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[33,7]] },
    // 47
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7. Column E has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[32,3]] },
    // 48
    { hint: "Row 7 has 1, 2, 3, 4, 6. Column E has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[46,7]] },
    // 49
    { hint: "Row 7 has 1, 2, 3, 4, 6, 7. Column F has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[47,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
