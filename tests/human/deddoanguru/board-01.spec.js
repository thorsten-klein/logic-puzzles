// Deddoanguru, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLDAsMiwwLDAsMCwzLDAsMywwLDAsMCwxLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "A4 has only these rooms left: A4, or A4 B4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[20,1]] },
    // 2
    { hint: "A1 has only these rooms left: A1 B1 C1 A2, or A1 B1 C1 B2, or A1 B1 B2 C2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 3
    { hint: "A2 has only this room left: A1 B1 C1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "C1 has only these rooms left: A1 B1 C1 A2, or A1 B1 C1 B2, or C1 D1 D2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "A2 has only this room left: A1 B1 C1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[16,1]] },
    // 6
    { hint: "A3 has only this room left: B2 A3 B3 B4.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[6,2]] },
    // 7
    { hint: "B3 has only this room left: B2 A3 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "D1 has only these rooms left: C1 D1 D2, or D1 C2 D2 D3.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[15,2]] },
    // 9
    { hint: "B3 has only this room left: B2 A3 B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[21,2]] },
    // 10
    { hint: "A4 has only this room left: A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[9,1]] },
    // 11
    { hint: "B4 has only this room left: B2 A3 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[10,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 A2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 13
    { hint: "D2 has only this room left: D1 C2 D2 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[19,2]] },
    // 14
    { hint: "D3 has only this room left: D1 C2 D2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[8,1]] },
    // 15
    { hint: "C2 has only these rooms left: A1 B1 B2 C2, or D1 C2 D2 D3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[18,1]] },
    // 16
    { hint: "D3 has only this room left: D1 C2 D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 17
    { hint: "C3 has only these rooms left: C3 C4, or C3 C4 D4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[22,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 A3 B3 B4.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[4,1]] },
    // 19
    { hint: "B1 has only these rooms left: A1 B1 C1 A2, or A1 B1 C1 B2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 20
    { hint: "C2 has only this room left: D1 C2 D2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[5,2]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 A2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
