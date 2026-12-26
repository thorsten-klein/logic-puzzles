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
    { hint: "A4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 2
    { hint: "A4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 3
    { hint: "B4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 4
    { hint: "B4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[10,2]] },
    // 5
    { hint: "C4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "C4 has only this room left: A4 B4 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[11,2]] },
    // 7
    { hint: "D4 has only this room left: A4 B4 C4 D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 8
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 9
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 11
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[14,2]] },
    // 12
    { hint: "D1 has only this room left: D1 D2 C3 D3.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 13
    { hint: "D2 has only this room left: D1 D2 C3 D3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 14
    { hint: "D2 has only this room left: D1 D2 C3 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 16
    { hint: "A3 has only this room left: A1 B1 A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 17
    { hint: "A2 has only this room left: A1 B1 A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[16,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: C1 B2 C2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2 A3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "B2 has only these rooms left: C1 B2 C2 C3, or C1 B2 C2 B3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[4,2]] },
    // 21
    { hint: "A1 has only this room left: A1 B1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[12,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 B2 C2 B3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
