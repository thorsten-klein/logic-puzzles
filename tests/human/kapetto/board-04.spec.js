// Kapetto, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjIsMiwwLDAsMiwwLDAsMSwwLDEsMSwyLDAsMCw5LDEsMCwxLDAsMCwwLDAsNiwwLDAsMCwwLDAsMCwwLDIsMCwyLDAsMiwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 18
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 19
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 22
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 23
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 24
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 25
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 26
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 27
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 28
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 29
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 30
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 31
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 32
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 33
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 34
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
