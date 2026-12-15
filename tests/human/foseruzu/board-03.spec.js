// Foseruzu, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjYsImMiOjYsImciOiI0LDAsMCwwLDAsMCwwLDQsMCwwLDQsMCwwLDMsMywwLDQsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 2
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 18
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 20
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 22
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 23
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 24
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 25
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 26
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 27
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 28
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 29
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 30
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 31
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 32
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
