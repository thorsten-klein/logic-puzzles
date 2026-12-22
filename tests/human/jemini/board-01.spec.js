// Jemini, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCwwLDAsMCwwLDQsMCwyLDAsMCwxLDAsMCwxLDAsMiIsIngiOiIxLDYsMTAsMTgsMTksMjAsMjIifX0',
  steps: [
    // 1
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 3
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 4
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
