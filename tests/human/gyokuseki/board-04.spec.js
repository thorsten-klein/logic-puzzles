// Gyokuseki, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gyokuseki', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ3lva3VzZWtpIiwiZCI6eyJuIjo2LCJ0IjoiMjI0MS4yIiwiYiI6Ii41MTEzMiIsImwiOiIuMjMuMTIiLCJyIjoiLjQuMzMuIn19',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[1,2]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[3,1]] },
    // 5
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[4,3]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[6,2]] },
    // 8
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[8,2]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[11,2]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[13,2]] },
    // 15
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[14,2]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[15,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[16,1]] },
    // 18
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[17,3]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[18,1]] },
    // 20
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[19,2]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[20,1]] },
    // 22
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[21,3]] },
    // 23
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[22,2]] },
    // 24
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[23,2]] },
    // 25
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[24,3]] },
    // 26
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[25,2]] },
    // 27
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[26,2]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[27,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[28,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[29,1]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[30,1]] },
    // 32
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[31,2]] },
    // 33
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[32,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
