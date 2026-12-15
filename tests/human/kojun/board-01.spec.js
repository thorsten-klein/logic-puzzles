// Kojun, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kojun', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29qdW4iLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAxMDEwMjAzMDAwMDA0MDQwMzA1MDYwNjA2MDcwNTA4MDYwOTA3MDgwODA5MDkwOSIsInYiOiIyMDAwMDAwMDAwMDAwMzAwMDIwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[1,1]] },
    // 2
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[2,2]] },
    // 3
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[3,1]] },
    // 4
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[5,1]] },
    // 6
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[6,3]] },
    // 7
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[7,1]] },
    // 8
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[8,2]] },
    // 9
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[9,1]] },
    // 10
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[10,2]] },
    // 11
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[11,1]] },
    // 12
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[12,4]] },
    // 13
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[14,2]] },
    // 14
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[15,1]] },
    // 15
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[16,3]] },
    // 16
    { hint: "Only 4 fits here, because of its region and its neighbours.",
      set: [[18,4]] },
    // 17
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[19,1]] },
    // 18
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[20,2]] },
    // 19
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[21,1]] },
    // 20
    { hint: "Only 3 fits here, because of its region and its neighbours.",
      set: [[22,3]] },
    // 21
    { hint: "Only 1 fits here, because of its region and its neighbours.",
      set: [[23,1]] },
    // 22
    { hint: "Only 2 fits here, because of its region and its neighbours.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
