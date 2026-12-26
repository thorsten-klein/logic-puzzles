// Araf, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCw0LDYsMiwxLDAsMywwLDUsMCwwLDAsMCw1LDIifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[6,2]] },
    // 3
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 4
    { hint: "B2 has only these rooms left: B1 C1 B2, or C1 B2 C2, or B2 C2 C3 C4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 5
    { hint: "B1 has only these rooms left: A1 B1 C1 D1 C2, or B1 C1 B2, or B1 C1 D1 C2 C3.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 7
    { hint: "A1 has only this room left: A1 A2 A3 B3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 8
    { hint: "B3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 9
    { hint: "A3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 10
    { hint: "B3 has only this room left: A1 A2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "A4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 12
    { hint: "B4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 13
    { hint: "B2 has only this room left: B1 C1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 14
    { hint: "C4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 15
    { hint: "D4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 16
    { hint: "C4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[11,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 B2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 18
    { hint: "C1 has only this room left: B1 C1 B2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
