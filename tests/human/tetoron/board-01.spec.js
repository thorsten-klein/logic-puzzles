// Tetoron, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetoron', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidGV0b3JvbiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDMsMyw0LDQsMCw1LDAsMiwzLDAsMCwzLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 11
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
