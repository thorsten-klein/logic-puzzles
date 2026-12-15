// Hamusando, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamusando', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFtdXNhbmRvIiwiZCI6eyJuIjo1LCJrIjoyLCJ0IjoiMDAuMC4iLCJsIjoiMDEyLi4iLCJnIjoiMzAwMDAwMDAwMDAzMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[1,1]] },
    // 2
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[2,3]] },
    // 3
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[3,2]] },
    // 4
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[4,2]] },
    // 5
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[5,3]] },
    // 6
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[6,2]] },
    // 7
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[7,3]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[8,1]] },
    // 9
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[9,2]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[10,1]] },
    // 11
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[12,2]] },
    // 12
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[13,2]] },
    // 13
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[14,3]] },
    // 14
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[15,2]] },
    // 15
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[16,3]] },
    // 16
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[17,2]] },
    // 17
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[18,3]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[19,1]] },
    // 19
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[20,2]] },
    // 20
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[21,2]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[22,1]] },
    // 22
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[23,3]] },
    // 23
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
