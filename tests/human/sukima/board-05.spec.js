// Sukima, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAiLCJ4IjoiMDAxMDAxMDEwMDAwMTExMDAwMDAwMDAwMDAxMTExMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 9
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 11
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 12
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 13
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 14
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
