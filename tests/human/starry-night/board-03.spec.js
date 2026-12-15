// Starry Night, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('starry-night', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RhcnJ5LW5pZ2h0IiwiZCI6eyJuIjo3LCJyIjoiMzEwMzAyMCIsImMiOiIxMjAwMDEwIiwiZyI6IjAwMDAwMDAwMzAwMDAwMDAwMDAwMjIwMDAwMDAwMDAwMDA0MDAwMDAwMDAwMzAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[1,2]] },
    // 3
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[2,4]] },
    // 4
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[3,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[7,1]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[9,1]] },
    // 10
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[10,2]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[11,1]] },
    // 12
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[12,4]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[13,1]] },
    // 14
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[14,4]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[15,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[17,1]] },
    // 18
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[18,3]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[19,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[22,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[23,1]] },
    // 22
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[24,4]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[26,1]] },
    // 25
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[27,3]] },
    // 26
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[28,3]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[29,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[30,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[31,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[32,1]] },
    // 31
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[33,2]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[35,1]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[36,1]] },
    // 34
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[37,2]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[38,1]] },
    // 36
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[39,4]] },
    // 37
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[40,3]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[41,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[42,1]] },
    // 40
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[43,4]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[45,1]] },
    // 42
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[46,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
