// Sashigane, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMCw0MSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 4
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[13,2]] },
    // 5
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 6
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 7
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 A4 B4 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1 D2 D3 D4.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 13
    { hint: "C1 has only these rooms left: C1 D1 D2, or C1 D1 D2 D3, or C1 D1 D2 D3 D4.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 14
    { hint: "D1 has only these rooms left: C1 D1 D2, or C1 D1 D2 D3, or C1 D1 D2 D3 D4.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 15
    { hint: "C3 has only these rooms left: C2 C3 A4 B4 C4, or C3 A4 B4 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[22,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "B2 has only this room left: B1 B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[4,2]] },
    // 18
    { hint: "C2 has only this room left: B1 B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 20
    { hint: "A3 has only this room left: A1 A2 A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[6,2]] },
    // 21
    { hint: "B3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
