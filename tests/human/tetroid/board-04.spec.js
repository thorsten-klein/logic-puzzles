// Tetroid, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDAwMDAwMDAwMTEwMDAwMDExMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Every room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 6
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 7
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 8
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
