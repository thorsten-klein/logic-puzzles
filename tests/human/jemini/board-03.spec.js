// Jemini, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMSwwLDAsMCwwLDAsMyw0LDIsMCwzLDAsMCw0LDAsMCwxLDAsMCwwLDAsMCwwLDAsMCIsIngiOiIwLDIsNCw4LDE2LDE5LDIyLDI1LDI2LDI5LDMyIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 8
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
