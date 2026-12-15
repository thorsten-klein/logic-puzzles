// Starry Night, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('starry-night', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RhcnJ5LW5pZ2h0IiwiZCI6eyJuIjo3LCJyIjoiMzAwMDAwMSIsImMiOiIxMDAwMDAxIiwiZyI6IjAwNDAwMDAwMDAwMDAwMDAwMDAwMjAwMDM0MDAwMDAwMDAwMDIwMDAwNDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[3,1]] },
    // 4
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[4,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[5,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[6,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[7,1]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[8,1]] },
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
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[13,3]] },
    // 14
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[14,4]] },
    // 15
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[15,3]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[17,1]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[18,1]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[19,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[21,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[22,1]] },
    // 22
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[23,2]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[26,1]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[27,1]] },
    // 25
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[28,1]] },
    // 26
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[29,4]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[30,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[31,1]] },
    // 29
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[32,2]] },
    // 30
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[33,3]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[34,1]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[35,1]] },
    // 33
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[37,3]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[38,1]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[39,1]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[40,1]] },
    // 37
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[42,3]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[43,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[44,1]] },
    // 40
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[45,4]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[46,1]] },
    // 42
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[47,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
