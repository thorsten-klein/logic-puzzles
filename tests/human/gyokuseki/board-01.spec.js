// Gyokuseki, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gyokuseki', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3lva3VzZWtpIiwiZCI6eyJuIjo0LCJ0IjoiMS4yLiIsImIiOiIuNC4yIiwibCI6Ii4yLjMiLCJyIjoiMi4zMSJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[3,1]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[5,2]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[8,3]] },
    // 10
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[9,2]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[10,1]] },
    // 12
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[11,2]] },
    // 13
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[12,2]] },
    // 14
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[13,2]] },
    // 15
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[14,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
