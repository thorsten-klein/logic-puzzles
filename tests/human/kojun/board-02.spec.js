// Kojun, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kojun', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29qdW4iLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwMTAxMDIwMDAwMDMwMTA0MDIwNTA1MDMwMTAyMDIwNjA3MDMwODA4MDIwOTA3MDcwODA4MGEwOTA5MDcwYTBhMGEiLCJ2IjoiMDUwMDAwMTIwMDAwMDAwMDAzMDAwMjAwMDA0MDA0MDMwMDAxIn19',
  steps: [
    // 1
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[0,3]] },
    // 2
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[2,4]] },
    // 3
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[3,3]] },
    // 4
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[4,4]] },
    // 5
    { hint: "Only 5 fits here, because of its region and its neighbours.",
      set: [[5,5]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[8,3]] },
    // 7
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[9,2]] },
    // 8
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[10,1]] },
    // 9
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[11,4]] },
    // 10
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[12,2]] },
    // 11
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[13,1]] },
    // 12
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[14,2]] },
    // 13
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[15,1]] },
    // 14
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[16,2]] },
    // 15
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[18,1]] },
    // 16
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[19,3]] },
    // 17
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[20,1]] },
    // 18
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[22,4]] },
    // 19
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[23,1]] },
    // 20
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[24,2]] },
    // 21
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[25,1]] },
    // 22
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[27,1]] },
    // 23
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[28,3]] },
    // 24
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[30,1]] },
    // 25
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[32,2]] },
    // 26
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[33,3]] },
    // 27
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
