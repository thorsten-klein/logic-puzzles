// Yunikumaka, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJiIjoiMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMTAwMTAwMDAwIiwiYyI6IjAwMDAwMDAwMDEwMDAwMDAxMDAxMDEwMDAwMDAwMDAwMDAwMSIsImUiOiI0LDcsMTUsMzcsNDAsNDgsNTkifX19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "Every room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 4
    { hint: "Every room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 5
    { hint: "Every room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 14
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 15
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 16
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 17
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 18
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 19
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 20
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 21
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 22
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 23
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 24
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
