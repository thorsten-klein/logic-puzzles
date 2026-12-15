// Knossos, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjYsMCwxMCwwLDAsMCw4LDgsNCwwLDAsOCwwLDAsMCwwLDAsMCwwLDAsMCwxMiwwLDAsOCJ9fQ',
  steps: [
    // 1
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 7
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 8
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 9
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 10
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 11
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 13
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 14
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 15
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 16
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 17
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 18
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 19
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 21
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 22
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
