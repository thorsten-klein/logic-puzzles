// Starry Night, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('starry-night', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RhcnJ5LW5pZ2h0IiwiZCI6eyJuIjo2LCJyIjoiMDAyMDAzIiwiYyI6IjAzMDAwMCIsImciOiIwMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDAwMjAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[2,4]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[3,1]] },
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
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[8,2]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[10,4]] },
    // 12
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[11,3]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[13,4]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[14,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[17,2]] },
    // 18
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[18,3]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[19,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[20,1]] },
    // 21
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[21,2]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[22,1]] },
    // 23
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[23,4]] },
    // 24
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[24,4]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[26,1]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[27,1]] },
    // 27
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[28,3]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[29,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[30,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[31,1]] },
    // 31
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[32,3]] },
    // 32
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[33,4]] },
    // 33
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
