// Araf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjUsMiwxLDMsMSwxLDAsNCwyLDMsNCwwLDEsMCwzLDcsMCwwLDQsMSwxLDMsNCwxLDQifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 3
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 17
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 20
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 21
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 22
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 23
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 24
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 25
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
