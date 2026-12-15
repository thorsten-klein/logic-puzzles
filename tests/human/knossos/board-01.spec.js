// Knossos, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMTAsMTAsMTAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 10
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 12
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
