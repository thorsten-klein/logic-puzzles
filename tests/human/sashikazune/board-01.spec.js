// Sashikazune, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMCwwLDAsMSwwLDMsMCwwLDAsMiwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "Every room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 4
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "Every room that can hold D3 also holds D4: they share a room.",
      set: [[23,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 C2 C3.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 7
    { hint: "D1 has only these rooms left: D1 D2 D3 C4 D4, or D1 D2 D3 B4 C4 D4, or D1 D2 D3 A4 B4 C4 D4.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[6,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 C2 C3.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "A1 has only these rooms left: A1 B1 C1 C2, or A1 B1 C1 C2 C3, or A1 B1 C1 C2 C3 C4.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 13
    { hint: "B2 has only these rooms left: A2 B2 B3, or A2 B2 B3 B4.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
    // 14
    { hint: "B1 has only these rooms left: A1 B1 C1 C2, or A1 B1 C1 C2 C3, or A1 B1 C1 C2 C3 C4.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 15
    { hint: "A4 has only these rooms left: A2 A3 A4 B4, or A3 A4 B4, or B3 A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[9,2]] },
    // 16
    { hint: "C1 has only these rooms left: A1 B1 C1 C2, or A1 B1 C1 C2 C3, or A1 B1 C1 C2 C3 C4.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[14,2]] },
    // 17
    { hint: "B2 has only this room left: A2 B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[17,2]] },
    // 18
    { hint: "B3 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 19
    { hint: "A3 has only these rooms left: A2 A3 A4 B4, or A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[20,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 21
    { hint: "A2 has only this room left: A2 B2 B3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[3,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: A1 B1 C1 C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
