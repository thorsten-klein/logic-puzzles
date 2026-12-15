// Calcudoku, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo4LCJjIjoiMHQwZjBqMG4wZDBkMGQwaTA4MGYwajBqMDcwNzA3MGkwODBrMGowYjA5MDkwNDAxMHIwNjBvMGIwYzBjMGMwMTBhMGEwYTBtMGMwMDAwMDAwaDBoMGgwbTAyMDIwMzAzMGwwZTBlMGcwczAyMDUwcTBsMGUwcDBnMGcwNTA1MDUiLCJvIjoiKjE2OCwqMjAsKzksLzYsPTcsKjEyMCw9MywrMjAsKzUsKjI0LCoyNCwrMTEsKzIwLCs5LCo2NCwtMywqMzAsKjI4MCwqNDIsKjEyLD02LCo0MiwqNiw9OCw9Miw9Nyw9Miw9NSw9NCw9NCJ9fQ',
  steps: [
    // 1
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[0,4]] },
    // 2
    { hint: "Only 8 fits here. Look at its 8 cage: with the numbers its row and column already hold, no other number works.",
      set: [[3,8]] },
    // 3
    { hint: "Only 6 fits here. Look at its 6 cage: with the numbers its row and column already hold, no other number works.",
      set: [[17,6]] },
    // 4
    { hint: "Only 7 fits here. Look at its 7 cage: with the numbers its row and column already hold, no other number works.",
      set: [[22,7]] },
    // 5
    { hint: "Only 5 fits here. Look at its 5 cage: with the numbers its row and column already hold, no other number works.",
      set: [[24,5]] },
    // 6
    { hint: "Only 5 fits here. Look at its 20× cage: with the numbers its row and column already hold, no other number works.",
      set: [[23,5]] },
    // 7
    { hint: "Only 4 fits here. Look at its 11+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 8
    { hint: "Only 3 fits here. Look at its 3 cage: with the numbers its row and column already hold, no other number works.",
      set: [[25,3]] },
    // 9
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[26,2]] },
    // 10
    { hint: "Only 4 fits here. Look at its 12× cage: with the numbers its row and column already hold, no other number works.",
      set: [[10,4]] },
    // 11
    { hint: "Only 1 fits here. Look at its 12× cage: with the numbers its row and column already hold, no other number works.",
      set: [[11,1]] },
    // 12
    { hint: "Only 7 fits here. Look at its 11+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[27,7]] },
    // 13
    { hint: "Only 4 fits here. Look at its 20× cage: with the numbers its row and column already hold, no other number works.",
      set: [[31,4]] },
    // 14
    { hint: "Only 5 fits here. Look at its 20+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[36,5]] },
    // 15
    { hint: "Only 8 fits here. Look at its 64× cage: with the numbers its row and column already hold, no other number works.",
      set: [[50,8]] },
    // 16
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[52,4]] },
    // 17
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[55,2]] },
    // 18
    { hint: "Only 1 fits here. Look at its 64× cage: with the numbers its row and column already hold, no other number works.",
      set: [[49,1]] },
    // 19
    { hint: "Only 8 fits here. Look at its 64× cage: with the numbers its row and column already hold, no other number works.",
      set: [[57,8]] },
    // 20
    { hint: "Only 4 fits here. Look at its 24× cage: with the numbers its row and column already hold, no other number works.",
      set: [[33,4]] },
    // 21
    { hint: "Only 8 fits here. Look at its 280× cage: with the numbers its row and column already hold, no other number works.",
      set: [[40,8]] },
    // 22
    { hint: "Only 7 fits here. Look at its 7 cage: with the numbers its row and column already hold, no other number works.",
      set: [[58,7]] },
    // 23
    { hint: "Only 7 fits here. Look at its 280× cage: with the numbers its row and column already hold, no other number works.",
      set: [[41,7]] },
    // 24
    { hint: "Only 5 fits here. Look at its 280× cage: with the numbers its row and column already hold, no other number works.",
      set: [[42,5]] },
    // 25
    { hint: "Only 7 fits here. Look at its 42× cage: with the numbers its row and column already hold, no other number works.",
      set: [[48,7]] },
    // 26
    { hint: "Only 6 fits here. Look at its 42× cage: with the numbers its row and column already hold, no other number works.",
      set: [[56,6]] },
    // 27
    { hint: "Row 1 still needs a 7. By row and column alone it could go in cells E1, F1 or H1. Using its 42× cage, cells E1 and F1 drop out. So it must go here.",
      set: [[7,7]] },
    // 28
    { hint: "Row 5 still needs a 7, and this is the only cell where it can go.",
      set: [[37,7]] },
    // 29
    { hint: "Row 2 still needs a 7, and this is the only cell where it can go.",
      set: [[12,7]] },
    // 30
    { hint: "Only 6 fits here. Look at its 42× cage: with the numbers its row and column already hold, no other number works.",
      set: [[15,6]] },
    // 31
    { hint: "Column H still needs a 8, and this is the only cell where it can go.",
      set: [[39,8]] },
    // 32
    { hint: "Only 3 fits here. Look at its 168× cage: with the numbers its row and column already hold, no other number works.",
      set: [[38,3]] },
    // 33
    { hint: "Only 1 fits here. Look at its 24× cage: with the numbers its row and column already hold, no other number works.",
      set: [[32,1]] },
    // 34
    { hint: "Row 5 has 1, 3, 4, 5, 7, 8. Column C has 2, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[34,6]] },
    // 35
    { hint: "Row 5 has 1, 3, 4, 5, 6, 7, 8. Column D has 1, 4, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[35,2]] },
    // 36
    { hint: "Only 3 fits here. Look at its 6× cage: with the numbers its row and column already hold, no other number works.",
      set: [[43,3]] },
    // 37
    { hint: "Row 6 has 3, 5, 7, 8. Column H has 2, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[47,1]] },
    // 38
    { hint: "Row 8 has 6, 7, 8. Column D has 1, 2, 3, 4, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[59,5]] },
    // 39
    { hint: "Row 7 has 1, 2, 4, 7, 8. Column D has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[51,6]] },
    // 40
    { hint: "Row 7 has 1, 2, 4, 6, 7, 8. Column G has 3, 7. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[54,5]] },
    // 41
    { hint: "Row 7 has 1, 2, 4, 5, 6, 7, 8. Column F has 7. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[53,3]] },
    // 42
    { hint: "Row 8 has 5, 6, 7, 8. Column H has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[63,3]] },
    // 43
    { hint: "Row 2 still needs a 3, and this is the only cell where it can go.",
      set: [[8,3]] },
    // 44
    { hint: "Row 3 has 4, 5, 6, 7. Column A has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[16,2]] },
    // 45
    { hint: "Only 5 fits here. Look at its 20+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[13,5]] },
    // 46
    { hint: "Row 2 has 1, 3, 4, 5, 6, 7. Column B has 1, 3, 4, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[9,2]] },
    // 47
    { hint: "Row 1 has 4, 7, 8. Column B has 1, 2, 3, 4, 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[1,5]] },
    // 48
    { hint: "Row 2 has 1, 2, 3, 4, 5, 6, 7. Column G has 3, 5, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[14,8]] },
    // 49
    { hint: "Only 3 fits here. Look at its 24× cage: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 50
    { hint: "Row 3 has 2, 3, 4, 5, 6, 7. Column C has 2, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[18,1]] },
    // 51
    { hint: "Row 1 has 4, 5, 7, 8. Column C has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[2,3]] },
    // 52
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6, 7. Column F has 3, 5, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[21,8]] },
    // 53
    { hint: "Row 4 still needs a 8, and this is the only cell where it can go.",
      set: [[28,8]] },
    // 54
    { hint: "Only 2 fits here. Look at its 9+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[44,2]] },
    // 55
    { hint: "Row 8 has 3, 5, 6, 7, 8. Column E has 2, 3, 4, 5, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[60,1]] },
    // 56
    { hint: "Row 1 has 3, 4, 5, 7, 8. Column E has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[4,6]] },
    // 57
    { hint: "Only 4 fits here. Look at its 9+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[45,4]] },
    // 58
    { hint: "Row 6 has 1, 2, 3, 4, 5, 7, 8. Column G has 3, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[46,6]] },
    // 59
    { hint: "Row 4 has 2, 3, 4, 5, 7, 8. Column G has 3, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[30,1]] },
    // 60
    { hint: "Row 1 has 3, 4, 5, 6, 7, 8. Column G has 1, 3, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[6,2]] },
    // 61
    { hint: "Row 1 has 2, 3, 4, 5, 6, 7, 8. Column F has 3, 4, 5, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[5,1]] },
    // 62
    { hint: "Row 4 has 1, 2, 3, 4, 5, 7, 8. Column F has 1, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[29,6]] },
    // 63
    { hint: "Row 8 has 1, 3, 5, 6, 7, 8. Column F has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[61,2]] },
    // 64
    { hint: "Row 8 has 1, 2, 3, 5, 6, 7, 8. Column G has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[62,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
