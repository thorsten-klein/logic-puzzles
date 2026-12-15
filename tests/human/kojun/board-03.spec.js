// Kojun, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kojun', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29qdW4iLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDEwMTAyMDIwMzAzMDQwNTA1MDEwMjAyMDIwMzA0MDQwNTA1MDYwNzA3MDgwOTA5MDkwOTBhMGEwNzA4MDkwYjBjMGMwYTBhMGQwODBlMGIwYzBjMGYwYTBkMDgwZTBnMGMwZjBmMGYwZDBkMGcwZzBnMGcwZjBoMGgwaCIsInYiOiIyMDAwNDAwMzAwMDAwMDAxMDAwMzAwMzAyMzAwMDAwMDAwMDQxMDAwMDAwMDAwMDAwNTAwMDMwMDAyMDQwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[1,1]] },
    // 2
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[2,3]] },
    // 3
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[3,2]] },
    // 4
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[5,3]] },
    // 5
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[6,2]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[8,3]] },
    // 7
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[9,4]] },
    // 8
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[10,2]] },
    // 9
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[11,1]] },
    // 10
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[12,2]] },
    // 11
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[13,1]] },
    // 12
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[14,5]] },
    // 13
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[16,1]] },
    // 14
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[17,2]] },
    // 15
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[18,1]] },
    // 16
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[20,1]] },
    // 17
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[21,2]] },
    // 18
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[23,4]] },
    // 19
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[26,4]] },
    // 20
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[27,5]] },
    // 21
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[28,4]] },
    // 22
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[29,5]] },
    // 23
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[30,1]] },
    // 24
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[31,3]] },
    // 25
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[32,1]] },
    // 26
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[33,2]] },
    // 27
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[34,5]] },
    // 28
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[37,3]] },
    // 29
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[38,4]] },
    // 30
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[39,2]] },
    // 31
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[40,2]] },
    // 32
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[41,1]] },
    // 33
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[42,3]] },
    // 34
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[43,1]] },
    // 35
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[44,4]] },
    // 36
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[45,2]] },
    // 37
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[46,3]] },
    // 38
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[47,1]] },
    // 39
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[48,1]] },
    // 40
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[50,2]] },
    // 41
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[51,5]] },
    // 42
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[52,2]] },
    // 43
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[54,1]] },
    // 44
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[55,2]] },
    // 45
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[56,3]] },
    // 46
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[58,1]] },
    // 47
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[60,1]] },
    // 48
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[61,2]] },
    // 49
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[62,3]] },
    // 50
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
