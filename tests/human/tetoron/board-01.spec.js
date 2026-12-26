// Tetoron, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetoron', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidGV0b3JvbiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDMsMyw0LDQsMCw1LDAsMiwzLDAsMCwzLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "A2 has only these rooms left: A1 A2 A3 A4, or A1 A2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "A3 has only this room left: A1 A2 A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[20,2]] },
    // 8
    { hint: "A4 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3 B4 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B3 C3 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 12
    { hint: "D1 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[15,1]] },
    // 13
    { hint: "C1 has only this room left: B1 C1 D1 B2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 14
    { hint: "B1 has only these rooms left: B1 C1 D1 B2, or B1 B2 B3 C3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[13,2]] },
    // 15
    { hint: "D3 has only this room left: C2 D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 16
    { hint: "Every room that can hold B3 also holds C3: they share a room.",
      set: [[7,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "B1 has only this room left: B1 C1 D1 B2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2 D3 D4.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
