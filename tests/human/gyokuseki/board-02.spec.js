// Gyokuseki, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gyokuseki', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ3lva3VzZWtpIiwiZCI6eyJuIjo1LCJ0IjoiNC4uLjEiLCJiIjoiLjEuMzIiLCJsIjoiNDMuNC4iLCJyIjoiLi4zLjIifX0',
  steps: [
    // 1
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[1,2]] },
    // 3
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[3,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[5,2]] },
    // 7
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[6,2]] },
    // 8
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[8,1]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[10,1]] },
    // 12
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[11,3]] },
    // 13
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[12,2]] },
    // 14
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[13,2]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[14,1]] },
    // 16
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[15,2]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[16,1]] },
    // 18
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[17,2]] },
    // 19
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[18,2]] },
    // 20
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[19,3]] },
    // 21
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[20,3]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[21,1]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[22,1]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[23,1]] },
    // 25
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
