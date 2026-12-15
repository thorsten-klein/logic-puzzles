// Heki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwyLDAsMywwLDIsMCwwLDAsNCwyLDAsMywwLDAsMCwwLDIsMCwwLDQsMywwLDAsNCwzLDAsMCwwLDMsMCwwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 3
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 11
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 12
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 13
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 14
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 15
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 16
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 17
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 18
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 19
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 20
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 21
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 22
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 23
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 24
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 25
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 26
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 27
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
