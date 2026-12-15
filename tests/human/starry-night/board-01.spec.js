// Starry Night, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('starry-night', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RhcnJ5LW5pZ2h0IiwiZCI6eyJuIjo1LCJyIjoiMjExMTAiLCJjIjoiMTIyMjAiLCJnIjoiMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[0,4]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[3,3]] },
    // 5
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[4,2]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[6,3]] },
    // 8
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[7,2]] },
    // 9
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[8,4]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[11,4]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[13,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[15,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a line rule or a clue.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[17,3]] },
    // 18
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[18,2]] },
    // 19
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[19,4]] },
    // 20
    { hint: "This cell must be a moon: anything else breaks a line rule or a clue.",
      set: [[20,3]] },
    // 21
    { hint: "This cell must be a sun: anything else breaks a line rule or a clue.",
      set: [[21,2]] },
    // 22
    { hint: "This cell must be a star: anything else breaks a line rule or a clue.",
      set: [[22,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
