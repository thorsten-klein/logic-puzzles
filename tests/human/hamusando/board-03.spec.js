// Hamusando, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamusando', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFtdXNhbmRvIiwiZCI6eyJuIjo2LCJrIjozLCJ0IjoiMC4uLi4uIiwibCI6Ii4uMTAxMSIsImciOiIwMDAwMDAwMjAwMDAwMDAwMDIyMDAwMjAwMDMwMjIwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[3,2]] },
    // 5
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[4,3]] },
    // 6
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[5,3]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[8,2]] },
    // 9
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[9,2]] },
    // 10
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[10,3]] },
    // 11
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[11,3]] },
    // 12
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[12,2]] },
    // 13
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[13,3]] },
    // 14
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[14,2]] },
    // 15
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[15,3]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[19,3]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[20,1]] },
    // 19
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[21,3]] },
    // 20
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[23,2]] },
    // 21
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[24,3]] },
    // 22
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[25,2]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[27,1]] },
    // 24
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[30,3]] },
    // 25
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[31,2]] },
    // 26
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[32,3]] },
    // 27
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
