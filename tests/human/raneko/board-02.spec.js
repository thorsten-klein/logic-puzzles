// Raneko, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMSwyLDAsMCwwLDAsMSwwLDQsMCwzLDAsMSwzLDAsNCwwLDEsMCwxLDAsMCwwLDEsMCIsIngiOiIuLi4uLi4uLi4yLi4uLi4uMy4uLi4uLi4yIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 13
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 15
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 17
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 18
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 19
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
