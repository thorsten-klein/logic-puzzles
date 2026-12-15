// Foseruzu, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMCwwLDAsMCw0LDAsMCwwLDAsNCwwLDAsMCwzIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 8
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 9
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 10
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 12
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
