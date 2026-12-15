// Mubunanba, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwxLDEsMCwyLDEsMCwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDIsMCwwLDAsMSJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 6
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose E3 and E4 share a room. Then:\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow E1 has no room left that follows the rules.\nSo a wall goes between E3 and E4.",
      set: [[34,1]] },
    // 7
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose C5 and D5 share a room. Then:\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.\nNow A2 has no room left that follows the rules.\nSo a wall goes between C5 and D5.",
      set: [[18,1]] },
    // 8
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose C4 and D4 share a room. Then:\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between C4 and D4.",
      set: [[14,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 10
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nSuppose E4 and E5 share a room. Then:\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between E4 and E5.",
      set: [[39,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 14
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose B5 and C5 share a room. Then:\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B5 and C5.",
      set: [[17,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 18
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 19
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 22
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 23
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 24
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 25
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 26
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
