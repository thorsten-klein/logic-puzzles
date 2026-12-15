// Hamusando, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hamusando', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGFtdXNhbmRvIiwiZCI6eyJuIjo0LCJrIjoxLCJ0IjoiMC4xMCIsImwiOiIuMS4xIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[2,3]] },
    // 4
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[3,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[5,3]] },
    // 7
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[6,2]] },
    // 8
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[8,3]] },
    // 10
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[9,3]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row or column.",
      set: [[10,1]] },
    // 12
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[11,2]] },
    // 13
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[12,3]] },
    // 14
    { hint: "This cell must be a circle: anything else breaks a row or column.",
      set: [[13,2]] },
    // 15
    { hint: "This cell must be a square: anything else breaks a row or column.",
      set: [[14,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
