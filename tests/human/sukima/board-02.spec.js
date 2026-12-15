// Sukima, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMSwwLDAsMCwwLDAsMCwxLDEsMCIsIngiOiIwMTAwMTAwMTAwMDEwMDAwMTAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 4
    { hint: "Every room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 5
    { hint: "Every room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "Every room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 8
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 9
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 11
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
