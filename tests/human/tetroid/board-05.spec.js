// Tetroid, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDAwMDAxMDExMDAwMDAwMTAwMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 5
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 7
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 8
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 9
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
