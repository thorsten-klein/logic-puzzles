// Square Jam, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 4
    { hint: "No room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 5
    { hint: "Every room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 6
    { hint: "From the walls so far:\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nSuppose C1 and C2 share a room. Then:\nEvery room that can hold C1 also holds D1: they share a room.\nNow A1 has no room left that follows the rules.\nSo a wall goes between C1 and C2.",
      set: [[14,1]] },
    // 7
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 8
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 9
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 11
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 12
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
