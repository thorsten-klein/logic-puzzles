// Square Jam, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 2
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 4
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 5
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 7
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 8
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 9
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 10
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 11
    { hint: "From the walls so far:\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\n(10 more pairs that share a room)\nSuppose E3 and E4 share a room. Then:\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between E3 and E4.",
      set: [[34,1]] },
    // 12
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 13
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 14
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 16
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
