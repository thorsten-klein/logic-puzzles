// Knossos, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjQsMCwwLDEyLDAsMTQsNCwwLDAsMCwwLDAsMCwwLDAsOCJ9fQ',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 5
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 7
    { hint: "Every room that can hold A2 also holds B2: they share a room.",
      set: [[3,2]] },
    // 8
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 9
    { hint: "Every room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 10
    { hint: "D4 has only these rooms left: C3 C4 D4, or B4 C4 D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 A2 B2 A3 A4.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[13,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: B1 C1 A2 B2 A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 14
    { hint: "A3 has only these rooms left: B1 C1 A2 B2 A3 A4, or B1 A2 B2 A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[20,2]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: B1 C1 A2 B2 A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 C1 A2 B2 A3 A4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "B3 has only this room left: D1 D2 B3 C3 D3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 18
    { hint: "B1 has only this room left: B1 C1 A2 B2 A3 A4.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 19
    { hint: "B3 has only this room left: D1 D2 B3 C3 D3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[7,2]] },
    // 20
    { hint: "C3 has only this room left: D1 D2 B3 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
