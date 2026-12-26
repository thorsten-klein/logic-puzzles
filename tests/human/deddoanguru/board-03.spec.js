// Deddoanguru, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDIsMCwwLDAsMCwzLDIsMCwxLDAsMCwwLDAsMCwzLDAsMCwxLDMsMSwwLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "E4 has only these rooms left: D2 D3 E3 E4, or C3 D3 E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 2
    { hint: "B1 has only these rooms left: A1 B1 A2, or A1 B1 C1 A2, or B1 C1 D1 D2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 3
    { hint: "A5 has only these rooms left: A5, or A5 B5, or A5 B5 C5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 4
    { hint: "E4 has only these rooms left: D2 D3 E3 E4, or C3 D3 E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 5
    { hint: "A1 has only these rooms left: A1 B1 A2, or A1 B1 C1 A2, or A1 A2 B2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 6
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 7
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 8
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 9
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 10
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 D1 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 13
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 15
    { hint: "A2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "A1 has only this room left: A1 B1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 17
    { hint: "A3 has only these rooms left: B2 A3 B3 C3, or A3 B3 C3 A4.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 18
    { hint: "B3 has only these rooms left: B2 A3 B3 C3, or A3 B3 C3 A4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 19
    { hint: "B3 has only these rooms left: B2 A3 B3 C3, or A3 B3 C3 A4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 20
    { hint: "C3 has only these rooms left: B2 A3 B3 C3, or A3 B3 C3 A4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 21
    { hint: "C2 has only this room left: C1 D1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 22
    { hint: "C3 has only these rooms left: B2 A3 B3 C3, or A3 B3 C3 A4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 23
    { hint: "C1 has only this room left: C1 D1 C2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 24
    { hint: "D1 has only this room left: C1 D1 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 25
    { hint: "B2 has only this room left: B2 A3 B3 C3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 26
    { hint: "A3 has only this room left: B2 A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 27
    { hint: "A4 has only this room left: A4 B4 B5 C5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 28
    { hint: "B4 has only this room left: A4 B4 B5 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 29
    { hint: "C4 has only these rooms left: D2 D3 C4 D4, or D3 C4 D4, or C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 30
    { hint: "B4 has only this room left: A4 B4 B5 C5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[36,2]] },
    // 31
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 32
    { hint: "B5 has only this room left: A4 B4 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 33
    { hint: "C5 has only this room left: A4 B4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 E3 E4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 35
    { hint: "D2 has only these rooms left: D2 D3 C4 D4, or D2 D3 E3 E4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 37
    { hint: "E3 has only this room left: D2 D3 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 E3 E4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
