// Sukima, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAsMSwwLDAsMCwwLDAsMSwwLDAsMCwxLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAiLCJ4IjoiMDAxMDAxMTAwMTAxMDAwMDEwMDAxMDAxMDAwMTExMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 2
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 3
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 4
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 7
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 8
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 9
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 10
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 11
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 12
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 13
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
