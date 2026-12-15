// Raneko, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsNSwwLDAsMCwwLDAsMywyLDIsMCw1LDAsMCwxLDEsMCwwLDAsMCwwLDAsMCwwLDQsMCw0LDAsMSwwLDAsMSwxLDEiLCJ4IjoiLjIuLi4uLi4uLi4uLi4uLi4uLi40Li4uMy4uLi4uLjIuLi4uIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 2
    { hint: "No room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 3
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 6
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 7
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 8
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 9
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 11
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 12
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 13
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 14
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 15
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 16
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 17
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 18
    { hint: "No room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 19
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 20
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 21
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 22
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 23
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 24
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 25
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 26
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 27
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
