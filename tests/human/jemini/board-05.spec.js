// Jemini, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMiwwLDAsMCwyLDAsMCwwLDAsMCwzLDAsMiwwLDAsMCwwLDAsMCwwLDAsNCwyLDAsMCwzLDAsMCw0LDQsNCwwLDAsMCwzLDAiLCJ4IjoiMiw0LDcsMTMsMTQsMTUsMTYsMjAsMjIsMjUsMjcsMjgsMzIsMzcsNDAsNDEsNDQsNDUsNDksNTYsNTkifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 2
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 3
    { hint: "No room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 4
    { hint: "Every room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 5
    { hint: "Every room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 6
    { hint: "Every room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "Every room that can hold F1 also holds F2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 10
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 12
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 13
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
