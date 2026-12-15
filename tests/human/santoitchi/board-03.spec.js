// Santoitchi, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMywxLDAsMSwwLDMsMCwxLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMiwyLDAsMCwwLDAsMiwwLDAsMSwyLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 4
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 5
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 6
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 7
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 8
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 9
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 10
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 11
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 12
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 13
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 14
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 16
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 17
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 18
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 19
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 20
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 21
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 22
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 23
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 24
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 25
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 26
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 27
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 28
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 29
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 30
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 31
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 32
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 33
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 34
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 35
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 36
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 37
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 38
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
