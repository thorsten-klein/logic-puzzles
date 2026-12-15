// Firumatto, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwyLDQsMCwwLDMsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 4
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 5
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 8
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 9
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 10
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 11
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nSuppose A2 and B2 share a room. Then:\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNow D2 has no room left that follows the rules.\nSo a wall goes between A2 and B2.",
      set: [[5,1]] },
    // 12
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nSuppose A3 and B3 share a room. Then:\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNow A3 has no room left that follows the rules.\nSo a wall goes between A3 and B3.",
      set: [[10,1]] },
    // 13
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nSuppose B2 and C2 share a room. Then:\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B2 and C2.",
      set: [[6,1]] },
    // 14
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nSuppose B3 and B4 share a room. Then:\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B3 and B4.",
      set: [[43,1]] },
    // 15
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose B5 and C5 share a room. Then:\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.\nNow D5 has no room left that follows the rules.\nSo a wall goes between B5 and C5.",
      set: [[21,1]] },
    // 16
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose A5 and B5 share a room. Then:\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNow D3 has no room left that follows the rules.\nSo a wall goes between A5 and B5.",
      set: [[20,1]] },
    // 17
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 18
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 19
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 20
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 21
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 22
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\n(2 more pairs that share a room)\nSuppose C2 and C3 share a room. Then:\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.\nNow D1 has no room left that follows the rules.\nSo a wall goes between C2 and C3.",
      set: [[38,1]] },
    // 23
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 24
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 25
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 26
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\n(3 more pairs that share a room)\nSuppose C2 and D2 share a room. Then:\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNow F3 has no room left that follows the rules.\nSo a wall goes between C2 and D2.",
      set: [[7,1]] },
    // 27
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 28
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 29
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 30
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 31
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 32
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 33
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 34
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 35
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 36
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 37
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 38
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 39
    { hint: "Every room that can hold C3 also holds C4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 40
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 41
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 42
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
