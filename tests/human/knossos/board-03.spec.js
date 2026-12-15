// Knossos, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCw2LDAsMCwwLDAsMCwwLDEyLDAsOCwwLDYsMTAsMCwwLDAsMTAsMCwxMCwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 2
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 3
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 4
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 5
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 6
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 7
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 8
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 9
    { hint: "Every room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 10
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 11
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 12
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 14
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 15
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 16
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 17
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 19
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 20
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 21
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
