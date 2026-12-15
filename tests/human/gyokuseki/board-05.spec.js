// Gyokuseki, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gyokuseki', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ3lva3VzZWtpIiwiZCI6eyJuIjo3LCJ0IjoiLjE0LjEuNCIsImIiOiIuNjI1LjIuIiwibCI6IjMxNDI1Mi4iLCJyIjoiMjUxLi4zMiJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[1,1]] },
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
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[6,2]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[7,1]] },
    // 9
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[8,3]] },
    // 10
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[9,2]] },
    // 11
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[11,1]] },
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
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[16,2]] },
    // 18
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[17,2]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[18,1]] },
    // 20
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[19,3]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[20,1]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[21,1]] },
    // 23
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[22,2]] },
    // 24
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[23,3]] },
    // 25
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[24,2]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[25,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[26,1]] },
    // 28
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[27,2]] },
    // 29
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[28,2]] },
    // 30
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[29,2]] },
    // 31
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[30,2]] },
    // 32
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[31,2]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[32,1]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[33,1]] },
    // 35
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[34,3]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[35,1]] },
    // 37
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[36,2]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[37,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row or column clue.",
      set: [[38,1]] },
    // 40
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[39,3]] },
    // 41
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[40,2]] },
    // 42
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[41,2]] },
    // 43
    { hint: "This cell must be a black circle: anything else breaks a row or column clue.",
      set: [[42,3]] },
    // 44
    { hint: "This cell must be a white circle: anything else breaks a row or column clue.",
      set: [[43,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
