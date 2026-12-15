// Yunikumaka, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImIiOiIwMTAxMDAwMDEwMDAxMDAwMTAwMDAwMDAwIiwiYyI6IjAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJlIjoiMTEsMTgsMjAsMzMsMzQsMzcifX19',
  steps: [
    // 1
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 2
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 7
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 8
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
