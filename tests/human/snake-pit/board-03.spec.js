// Snake Pit, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake-pit', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic25ha2UtcGl0IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwxMiwwLDAsMCwwLDE0LDAsMCwyLDEsMCwxMiwwLDAsMTYsMTMsMCwwLDE1LDAsMCwwLDEsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 2
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 3
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 5
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 6
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 7
    { hint: "From the walls so far:\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nSuppose C1 and D1 share a room. Then:\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nEvery room that can hold E3 also holds E4: they share a room.\nNow A2 has no room left that follows the rules.\nSo a wall goes between C1 and D1.",
      set: [[2,1]] },
    // 8
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 9
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "From the walls so far:\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nSuppose D2 and D3 share a room. Then:\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between D2 and D3.",
      set: [[28,1]] },
    // 11
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 12
    { hint: "From the walls so far:\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nSuppose B3 and B4 share a room. Then:\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNow C3 has no room left that follows the rules.\nSo a wall goes between B3 and B4.",
      set: [[31,1]] },
    // 13
    { hint: "Every room that can hold C3 also holds D3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 16
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 17
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 18
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 19
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 20
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 21
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 22
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
